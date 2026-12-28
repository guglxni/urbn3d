import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { readColumns } from '../src/core/columns.js';
import { packBytes, packCorners, packShorts } from '../tools/columns.js';

const SHORTS = [0, -32768, 32767, 5, 5, -5, 32767, -32768, 0, 12, -1, 300],
  BYTES = [0, 255, 7, 255, 0, 7, 128, 127, 9, 1, 2, 3],
  CORNERS = [0, 1, 2, 0, 2, 3, 4, 70000, 5, 70001];

test('packed numbers come out as they went in, one list after the other', () => {
  const columns = readColumns(
    Buffer.concat([packShorts(SHORTS, 3), packBytes(BYTES, 3), packCorners(CORNERS), packShorts(SHORTS, 2)]),
  );
  assert.deepEqual([...columns.shorts(4, 3)], SHORTS);
  assert.deepEqual([...columns.bytes(4, 3)], BYTES);
  assert.deepEqual([...columns.corners(CORNERS.length)], CORNERS);
  assert.deepEqual([...columns.shorts(6, 2)], SHORTS);
});
test('a gap after each row stays empty, and signs are kept', () => {
  const normals = [127, -127, 0, -1, 1, -128];
  assert.deepEqual([...readColumns(packBytes(normals, 3)).bytes(2, 3, new Int8Array(8), 1)], [127, -127, 0, 0, -1, 1, -128, 0]);
});
test('the files of the first page are as long as they say', () => {
  const read = (name) => {
    const data = readFileSync(`public/data/india/${name}`),
      length = data.readUInt32LE(0);
    return { head: JSON.parse(data.toString('utf8', 4, 4 + length)), size: data.length - 4 - length };
  };
  const land = read('land.bin'),
    onSurface = land.head.points + land.head.rings.reduce((sum, count) => sum + count, 0);
  assert.equal(land.size, onSurface * 6 + land.head.corners * 3);
  const models = read('landmarks.bin');
  assert.equal(
    models.size,
    Object.values(models.head).reduce((sum, { count, corners }) => sum + count * 17 + corners * 3, 0),
  );
});
