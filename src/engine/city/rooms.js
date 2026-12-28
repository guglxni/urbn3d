/* Where a city has models of its own: the plain boxes and the trees of the map make room, and the shadows are those of boxes */

const WIDEST = 160, // metres. Longer boxes are made of several
  toByte = (share) => Math.min(255, share * 255);

/** Gives the function that says whether a point is in the room. Every house and tree of the city is asked for */
const testFor = (room) => {
  if (Array.isArray(room)) {
    const [west, east, north, south] = room;
    return (x, z) => x > west && x < east && z > north && z < south;
  }
  const [cosine, sine, reach] = [Math.cos(room.angle), Math.sin(room.angle), Math.hypot(room.width, room.depth) / 2];
  return (x, z) => {
    const dx = x - room.x,
      dz = z - room.z;
    if (Math.abs(dx) > reach || Math.abs(dz) > reach) return false;
    return Math.abs(dx * cosine + dz * sine) < room.width / 2 && Math.abs(dz * cosine - dx * sine) < room.depth / 2;
  };
};

/**
 * rooms: [west, east, north, south] or { x, z, width, depth, angle }, no houses there. clearings: [x, z, radius], no trees either. boxes: [x, z,
 * width, depth, direction, height], what throws a shadow there, and what the camera keeps out of. roofs: the same, but open below
 */
export const makePlaces = ({ rooms = [], clearings = [], boxes = [], roofs = [] }) => {
  const tests = rooms.map(testFor),
    isTaken = (x, z) => tests.some((isIn) => isIn(x, z)),
    isCleared = (x, z) => isTaken(x, z) || clearings.some(([cx, cz, radius]) => (x - cx) ** 2 + (z - cz) ** 2 < radius ** 2);
  const partsOf = (list) =>
    list.flatMap(([x, z, width, depth, angle, height]) => {
      const count = Math.ceil(width / WIDEST);
      return Array.from({ length: count }, (_, i) => {
        const along = ((i + 0.5) / count - 0.5) * width;
        return { x: x + along * Math.cos(angle), z: z + along * Math.sin(angle), width: width / count, depth, angle, height };
      });
    });
  // in the numbers the shader for buildings works with, see building-size.glsl
  const packed = (parts) => ({
    count: parts.length,
    places: Float32Array.from(parts.flatMap(({ x, z }) => [x, z])),
    sizes: Uint8Array.from(
      parts.flatMap(({ width, depth, angle, height }) => [
        toByte(Math.sqrt(width / 160)),
        toByte(Math.sqrt(depth / 160)),
        toByte((((angle % Math.PI) + Math.PI) % Math.PI) / 3.12932),
        toByte(Math.sqrt(height / 200)),
      ]),
    ),
  });
  return { isTaken, isCleared, shadows: packed(partsOf([...boxes, ...roofs])), solids: packed(partsOf(boxes)) };
};
