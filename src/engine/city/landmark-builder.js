import * as THREE from 'three';
import { PLAIN, BATTLEMENTS } from './walls.js';

export * from './walls.js';

const { toHalfFloat } = THREE.DataUtils,
  AUTO = 'auto',
  SMOOTH_FROM = 12, // sides
  CORNERS = [0, 1, 2, 0, 2, 3], // of the two triangles of a piece
  atLeastOne = (number) => Math.max(1, Math.round(number));

/**
 * Puts a building together from flat pieces. Places and sizes are in metres: x along the building, y up, z across.
 * plain: the kind of wall where no other is asked for.
 * windows: { wall, bay, storey }: the kind of wall, how wide a window is, and how high a storey.
 */
export function makeBuilder(plain = PLAIN) {
  // a whole city has two million corners. So they are written at once in the form in which the graphics chip wants them
  let count = 0,
    space = 1024,
    positions = new Float32Array(space * 3),
    normals = new Int8Array(space * 4),
    colours = new Uint16Array(space * 4), // numbers with 16 bits
    windowPlaces = new Float32Array(space * 2);
  const makeSpace = () => {
    space *= 2;
    const twice = (numbers) => {
      const larger = new numbers.constructor(numbers.length * 2);
      larger.set(numbers);
      return larger;
    };
    [positions, normals, colours, windowPlaces] = [positions, normals, colours, windowPlaces].map(twice);
  };
  let middle = { x: 0, z: 0, up: 0, cosine: 1, sine: 0 };

  /** Where the following pieces belong, how they are turned, and how high their floor is: on a hill */
  const moveTo = (x, z, angle = 0, up = 0) => (middle = { x, z, up, cosine: Math.cos(angle), sine: Math.sin(angle) });
  /** From here on, the kind of wall where no other is asked for */
  const wear = (wall) => (plain = wall);
  const placed = (point) => [
    middle.x + point[0] * middle.cosine - point[2] * middle.sine,
    middle.up + point[1],
    middle.z + point[0] * middle.sine + point[2] * middle.cosine,
  ];
  const between = (p, q, share) => p.map((value, i) => value + (q[i] - value) * share);
  // a low wall with a piece standing up from every bay
  const battlements = ([a, b, c, d], colour, bays) => {
    const [left, right] = [between(a, d, 0.45), between(b, c, 0.45)];
    quad([a, b, right, left], colour);
    for (let i = 0; i < bays; i++) {
      const [from, to] = [(i + 0.45) / bays, Math.min(1, (i + 1) / bays)];
      quad([between(left, right, from), between(left, right, to), between(d, c, to), between(d, c, from)], colour);
    }
  };
  /** corners: bottom left, bottom right, top right, top left; the last one may be the first again. across × up windows fit on it */
  const quad = (corners, colour, { wall = plain, across = 1, up = 1, from = 0, smooth, uvs } = {}) => {
    if (wall == BATTLEMENTS) return battlements(corners, colour, across);
    if (count + CORNERS.length > space) makeSpace();
    const places = corners.map(placed),
      [a, b, c, d] = places,
      above = corners[3] === corners[0] ? c : d,
      alongX = b[0] - a[0] || c[0] - d[0],
      alongY = b[1] - a[1] || c[1] - d[1],
      alongZ = b[2] - a[2] || c[2] - d[2],
      upX = above[0] - a[0],
      upY = above[1] - a[1],
      upZ = above[2] - a[2],
      outX = alongY * upZ - alongZ * upY,
      outY = alongZ * upX - alongX * upZ,
      outZ = alongX * upY - alongY * upX,
      share = 1 / (Math.sqrt(outX * outX + outY * outY + outZ * outZ) || 1),
      flat = [outX * share, outY * share, outZ * share],
      red = toHalfFloat(colour[0]),
      green = toHalfFloat(colour[1]),
      blue = toHalfFloat(colour[2]),
      kind = toHalfFloat(wall);
    for (let n = 0; n < CORNERS.length; n++) {
      const i = CORNERS[n],
        place = places[i],
        normal = smooth ? smooth[i] : flat;
      for (let k = 0; k < 3; k++) {
        positions[count * 3 + k] = place[k];
        normals[count * 4 + k] = Math.round(normal[k] * 127);
      }
      colours[count * 4] = red;
      colours[count * 4 + 1] = green;
      colours[count * 4 + 2] = blue;
      colours[count * 4 + 3] = kind;
      windowPlaces[count * 2] = uvs ? uvs[i][0] : i == 1 || i == 2 ? across : 0;
      windowPlaces[count * 2 + 1] = uvs ? uvs[i][1] : i > 1 ? from + up : from;
      count++;
    }
  };
  /** A block, or a step of a tower when the top is smaller than the foot */
  const tier = (foot, top, height, [x, y, z], colour, { wall, bay = 4, storey = 3.8 } = {}, roof = AUTO) => {
    const corner = ([width, depth], right, front, up) => [x + (right * width) / 2, y + up, z + (front * depth) / 2];
    for (const [from, to, length] of [
      [[-1, 1], [1, 1], foot[0]],
      [[1, 1], [1, -1], foot[1]],
      [[1, -1], [-1, -1], foot[0]],
      [[-1, -1], [-1, 1], foot[1]],
    ])
      quad([corner(foot, ...from, 0), corner(foot, ...to, 0), corner(top, ...to, height), corner(top, ...from, height)], colour, {
        wall,
        across: atLeastOne(length / bay),
        up: atLeastOne(height / storey),
      });
    if (!roof) return;
    const usual = colour[0] > 0.45 ? [0.27, 0.255, 0.225] : colour.map((value) => value * 0.9);
    quad(
      [corner(top, -1, 1, height), corner(top, 1, 1, height), corner(top, 1, -1, height), corner(top, -1, -1, height)],
      roof == AUTO ? usual : roof,
    );
  };
  const box = ([width, height, depth], ...rest) => tier([width, depth], [width, depth], height, ...rest);
  /** Walls on an outline of [x, z] */
  const walls = (outline, y, height, colour, { wall, bay = 4, storey = 3.8 } = {}, roof = AUTO) => {
    const next = (list, i) => list[(i + 1) % list.length],
      area = outline.reduce((sum, [x, z], i) => sum + x * next(outline, i)[1] - next(outline, i)[0] * z, 0),
      points = area > 0 ? [...outline].reverse() : outline;
    points.forEach(([x, z], i) => {
      const [toX, toZ] = next(points, i);
      quad(
        [
          [x, y, z],
          [toX, y, toZ],
          [toX, y + height, toZ],
          [x, y + height, z],
        ],
        colour,
        {
          wall,
          across: atLeastOne(Math.hypot(toX - x, toZ - z) / bay),
          up: atLeastOne(height / storey),
        },
      );
    });
    if (!roof) return;
    const vectors = points.map(([x, z]) => new THREE.Vector2(x, z));
    for (const triangle of THREE.ShapeUtils.triangulateShape(vectors, [])) {
      const [a, b, c] = triangle.map((i) => [points[i][0], y + height, points[i][1]]),
        looksUp = (b[2] - a[2]) * (c[0] - a[0]) > (b[0] - a[0]) * (c[2] - a[2]);
      quad([a, looksUp ? b : c, looksUp ? c : b, a], roof == AUTO ? [0.23, 0.215, 0.19] : roof);
    }
  };
  // so a round thing does not show its flat pieces
  const smoothNormals = (lower, upper, from, to) => {
    const [out, up] = [upper[1] - lower[1], lower[0] - upper[0]],
      length = Math.hypot(out, up) || 1;
    const at = (angle) => {
      const [x, z] = [(Math.cos(angle) * out) / length, (-Math.sin(angle) * out) / length];
      return [x * middle.cosine - z * middle.sine, up / length, x * middle.sine + z * middle.cosine];
    };
    return [at(from), at(to), at(to), at(from)];
  };
  /** Round things. profile: [radius, height] from the bottom to the top */
  const round = (profile, [x, y, z], colour, { sides = 14, wall, windows = sides, inMetres = false } = {}) => {
    const point = ([radius, height], angle) => [x + radius * Math.cos(angle), y + height, z - radius * Math.sin(angle)];
    for (let i = 0; i < sides; i++) {
      const [from, to] = [i, i + 1].map((n) => (n / sides) * 2 * Math.PI);
      profile.slice(1).forEach((upper, j) => {
        const lower = profile[j];
        quad([point(lower, from), point(lower, to), point(upper, to), point(upper, from)], colour, {
          wall,
          across: windows / sides,
          // canes run on around it, and up in metres
          uvs: inMetres && [
            [(i * windows) / sides, lower[1]],
            [((i + 1) * windows) / sides, lower[1]],
            [((i + 1) * windows) / sides, upper[1]],
            [(i * windows) / sides, upper[1]],
          ],
          smooth: sides >= SMOOTH_FROM && smoothNormals(lower, upper, from, to),
        });
      });
    }
  };
  /** An arched roof of 8 pieces, along x or along z */
  const vault = ([length, width, height], [x, y, z], colour, { wall, isAlongZ = false } = {}) => {
    const pieces = 8;
    const point = (end, i) => {
      const angle = (i / pieces) * Math.PI,
        [along, across] = [(end * length) / 2, (Math.cos(angle) * width) / 2],
        up = y + Math.sin(angle) * height;
      return isAlongZ ? [x - across, up, z + along] : [x + along, up, z + across];
    };
    const below = ([px, , pz]) => [px, y, pz];
    for (let i = 0; i < pieces; i++) {
      quad([point(-1, i), point(1, i), point(1, i + 1), point(-1, i + 1)], colour, {
        wall,
        across: Math.round(length / 2.2),
        from: i,
      });
      for (const end of [-1, 1])
        quad([point(end, i), point(end, i + 1), below(point(end, i + 1)), below(point(end, i))], colour, { wall });
    }
  };
  const finish = () => {
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions.slice(0, count * 3), 3));
    geometry.setAttribute('normal', new THREE.BufferAttribute(normals.slice(0, count * 4), 4, true));
    geometry.setAttribute('aColour', new THREE.Float16BufferAttribute(colours.slice(0, count * 4), 4));
    geometry.setAttribute('aWindows', new THREE.BufferAttribute(windowPlaces.slice(0, count * 2), 2));
    geometry.computeBoundingSphere();
    return geometry;
  };
  return { moveTo, wear, quad, tier, box, walls, round, vault, finish };
}

/** An outline made smaller or larger around a point */
export const scaled = (outline, by, x, z) => outline.map(([px, pz]) => [x + (px - x) * by, z + (pz - z) * by]);
