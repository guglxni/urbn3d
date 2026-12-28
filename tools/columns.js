/* Packs numbers for src/core/columns.js, which says how. The same as columns.py */

const step = (value) => ((value << 1) ^ (value >> 31)) & 0xffff;
const join = (parts) => Buffer.concat(parts);

/** wide: numbers in a row */
export const packShorts = (numbers, wide) => {
  const count = numbers.length / wide;
  return join(
    Array.from({ length: wide }, (_, column) => {
      const [high, low] = [Buffer.alloc(count), Buffer.alloc(count)];
      for (let i = 0, before = 0; i < count; i++) {
        const value = numbers[i * wide + column],
          packed = step(((value - before) << 16) >> 16);
        high[i] = packed >> 8;
        low[i] = packed & 255;
        before = value;
      }
      return join([high, low]);
    }),
  );
};
export const packBytes = (numbers, wide) => {
  const count = numbers.length / wide;
  return join(
    Array.from({ length: wide }, (_, column) => {
      const steps = Buffer.alloc(count);
      for (let i = 0, before = 0; i < count; i++) {
        const value = numbers[i * wide + column];
        steps[i] = (value - before) & 255;
        before = value;
      }
      return steps;
    }),
  );
};
export const packCorners = (corners) => {
  const [highest, high, low] = [0, 1, 2].map(() => Buffer.alloc(corners.length));
  let next = 0;
  corners.forEach((corner, i) => {
    const behind = next - corner;
    highest[i] = behind >> 16;
    high[i] = (behind >> 8) & 255;
    low[i] = behind & 255;
    next = Math.max(next, corner + 1);
  });
  return join([highest, high, low]);
};
