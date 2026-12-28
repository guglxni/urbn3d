import * as THREE from 'three';
import { CITY_SCENE } from '../../core/city-scene.js';
import { OPENING, ORDER } from '../measures.js';
import { level } from './airport-parts.js';
import { makeBuilder, WALL_NUMBERS } from './landmark-builder.js';
import solidVertex from '../shaders/solid.vert.glsl?raw';
import solidFragment from '../shaders/solid.frag.glsl?raw';
import landmarkVertex from '../shaders/landmark.vert.glsl?raw';
import landmarkFragment from '../shaders/landmark.frag.glsl?raw';
import flatVertex from '../shaders/flat.vert.glsl?raw';
import emptyFragment from '../shaders/empty.frag.glsl?raw';

/** What lies below the ground. The ground is not drawn in its holes, as where a line of the metro goes down: see cuts.js */
const makePits = ({ makeMaterial, addMesh, throwShadow }, pits) => {
  const side = THREE.DoubleSide,
    opening = makeMaterial(flatVertex, emptyFragment, {
      colorWrite: false,
      depthWrite: false,
      side,
      stencilWrite: true,
      stencilRef: OPENING,
      stencilZPass: THREE.ReplaceStencilOp,
    }),
    inside = makeMaterial(landmarkVertex, landmarkFragment, {
      side,
      defines: WALL_NUMBERS,
      stencilWrite: true,
      stencilRef: OPENING,
      stencilFuncMask: OPENING,
      stencilFunc: THREE.EqualStencilFunc,
    });
  for (const { y, holes, make } of pits) {
    const b = makeBuilder();
    for (const hole of holes) level(b, hole, y, [0, 0, 0]);
    addMesh(b.finish(), opening, ORDER.OPENING).frustumCulled = true;
    throwShadow(addMesh(make(), inside, ORDER.IN_OPENING)).frustumCulled = true;
  }
};

/**
 * Buildings people know the city by. The city has a list of functions that make them, with makeBuilder or as merged solids. After each one the
 * page may do something else: pause()
 */
export async function makeLandmarks(world, pause) {
  const { makeMaterial, addMesh, throwShadow } = world,
    { buildings = [], solids = [], pits = [] } = CITY_SCENE.landmarks,
    side = THREE.DoubleSide,
    solid = makeMaterial(solidVertex, solidFragment, { side }),
    withWindows = makeMaterial(landmarkVertex, landmarkFragment, { side, defines: WALL_NUMBERS });
  for (const make of solids) for (const geometry of [make()].flat()) addMesh(geometry, solid, ORDER.BUILDINGS);
  for (const make of buildings) {
    throwShadow(addMesh(make(), withWindows, ORDER.BUILDINGS)).frustumCulled = true;
    await pause();
  }
  if (pits.length) makePits(world, pits);
}
