/* Numbers packed so that they get small on the way: all first numbers of the rows, then all second ones, each as the step from the one before.
   tools/columns.js and tools/columns.py write them. Everything is read in the order in which it was written */

const signed = (value) => (value >>> 1) ^ -(value & 1);

/** Reads from the bytes one list after the other */
export const readColumns = (bytes, at = 0) => {
  const take = (length) => bytes.subarray(at, (at += length));
  return {
    /** rows of numbers with 16 bits: count * wide of them, put into target */
    shorts(count, wide, target = new Int16Array(count * wide)) {
      for (let column = 0; column < wide; column++) {
        const [high, low] = [take(count), take(count)];
        for (let i = 0, value = 0; i < count; i++) target[i * wide + column] = value += signed((high[i] << 8) | low[i]);
      }
      return target;
    },
    /** rows of numbers with 8 bits. gap: numbers in the target that are left out after each row */
    bytes(count, wide, target = new Uint8Array(count * wide), gap = 0) {
      for (let column = 0; column < wide; column++) {
        const steps = take(count);
        for (let i = 0, value = 0; i < count; i++) target[i * (wide + gap) + column] = value += steps[i];
      }
      return target;
    },
    /** corners of triangles, each as how far it is behind the first number that was not used yet */
    corners(count, target = new Uint32Array(count)) {
      const [highest, high, low] = [take(count), take(count), take(count)];
      for (let i = 0, next = 0; i < count; i++) {
        target[i] = next - (((highest[i] << 24) >> 8) | (high[i] << 8) | low[i]); // below 0 where it is ahead
        next = Math.max(next, target[i] + 1);
      }
      return target;
    },
  };
};
