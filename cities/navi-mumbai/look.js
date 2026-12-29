/**
 * A planned city: wide clean concrete, fresh paint, glass offices in Belapur and Seawoods, red-tile roofs in the gaothans (Kharghar,
 * Nerul, Vashi, Turbhe villages) that the sectors were built around. Greener and tidier than old Mumbai, and much of its edge is creek
 * and mangrove, not open sea. See src/engine/city/look.js
 */
export const LOOK = {
  walls: [
    [0.22, [0.9, 0.89, 0.86]],
    [0.44, [0.94, 0.93, 0.9]],
    [0.58, [0.81, 0.8, 0.77]],
    [0.68, [0.91, 0.85, 0.72]],
    [0.77, [0.86, 0.77, 0.66]],
    [0.85, [0.75, 0.81, 0.84]],
    [0.92, [0.79, 0.85, 0.77]],
    [1, [0.82, 0.66, 0.56]],
  ],
  roofs: [
    [0.3, [0.58, 0.57, 0.55]],
    [0.58, [0.68, 0.66, 0.63]],
    [0.78, [0.78, 0.77, 0.74]],
    [0.85, [0.44, 0.57, 0.68]],
    [0.92, [0.57, 0.43, 0.36]],
    [1, [0.91, 0.91, 0.9]],
  ],
  sheds: [
    [0.45, [0.74, 0.77, 0.79]],
    [0.68, [0.44, 0.58, 0.71]],
    [1, [0.6, 0.47, 0.4]],
  ],
  huts: [
    [0.24, [0.24, 0.43, 0.65]],
    [0.52, [0.62, 0.64, 0.64]],
    [0.78, [0.57, 0.42, 0.34]],
    [0.9, [0.35, 0.36, 0.37]],
    [1, [0.46, 0.65, 0.74]],
  ],
  tiled: [0.72, 0.83],
  large: [[0.24, 5], [0.42, 6], [0.54, 7], [0.86, 4], [1, 2]], // prettier-ignore
  middle: [[0.26, 2], [0.44, 3], [0.78, 4], [0.9, 5], [1, 6]], // prettier-ignore
  high: [[0.5, 6], [0.8, 5], [0.88, 8], [0.95, 9], [1, 6]], // prettier-ignore
  ground: [1.03, 0.99, 0.95],
  grass: [0.86, 1.04, 0.84],
  urban: 0.42,
  grassy: -0.12,
  leaves: [0.82, 1.05, 0.9],
  water: [1.68, 1.42, 1.08],
  weeds: 0.35,
  painted: [0.93, 0.99, 1.06],
  haze: { colour: '#ccd3d6', share: 0.42, thick: 1.2 },
};
