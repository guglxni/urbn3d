import * as THREE from 'three';
import { readColumns } from '../core/columns.js';

const SCALE = 1 / 2000; // the places are kept in half millimetres

/** The cars made in Blender, see tools/blender/train.py: { middle, round, slanted }, and with ' far' the simple ones */
export const readCars = (bytes) => {
  const headLength = new DataView(bytes.buffer, bytes.byteOffset).getUint32(0, true),
    columns = readColumns(bytes, 4 + headLength),
    cars = {};
  for (const [name, points, corners] of JSON.parse(new TextDecoder().decode(bytes.subarray(4, 4 + headLength)))) {
    const geometry = new THREE.BufferGeometry(),
      set = (key, numbers, size, isShare) => geometry.setAttribute(key, new THREE.BufferAttribute(numbers, size, isShare));
    set(
      'position',
      Float32Array.from(columns.shorts(points, 3), (n) => n * SCALE),
      3,
      false,
    );
    // graphics chips want them in fours
    set('normal', columns.bytes(points, 3, new Int8Array(points * 4), 1), 4, true);
    set('uv', columns.shorts(points, 2, new Uint16Array(points * 2)), 2, true);
    set('aPart', columns.bytes(points, 2, new Uint8Array(points * 4), 2), 4, false); // which part it is, and how much light reaches it
    geometry.setIndex(new THREE.BufferAttribute(columns.corners(corners, new Uint16Array(corners)), 1));
    cars[name] = geometry;
  }
  return cars;
};
