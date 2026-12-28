import { seededRandom } from '../math.js';
import { newCanvas } from './canvas.js';

export const CELL = 128, // a bay, and a storey. Pictures are painted as if they were 512 pixels wide, whatever their size is
  // what a pixel is, for the shader: the wall takes the paint of the building, plain things do not. Between SIGN and GLASS: half glass
  WALL = 255,
  PLAIN = 128,
  SIGN = 64,
  GLASS = 0;
const CLOTHES = ['#b8453a', '#d9b13b', '#3d6ea8', '#e8e4da', '#4d8a5a', '#8c4a83'];

/** Two empty pictures of this size, for one painter after the other */
export const makeSheet = (size) => [newCanvas(size, size), newCanvas(size, size)];

/** Paints a facade 4 bays wide and 4 storeys high (12.8 m). What it paints goes on two pictures: the colours, and what each pixel is */
export function makePainter(size, seed, sheet = makeSheet(size)) {
  const [colours, kinds] = sheet,
    random = seededRandom(seed);
  for (const context of sheet) {
    context.save();
    context.clearRect(0, 0, size, size);
    context.scale(size / 512, size / 512);
  }

  const box = (x, y, width, height, colour, kind = WALL) => {
    colours.fillStyle = colour;
    colours.fillRect(x, y, width, height);
    kinds.fillStyle = `rgb(${kind},${kind},${kind})`;
    kinds.fillRect(x, y, width, height);
  };
  // darkness from one strength to another, downwards or sideways
  const shade = (x, y, width, height, from, to, isSideways = false) => {
    const gradient = isSideways
      ? colours.createLinearGradient(x, 0, x + width, 0)
      : colours.createLinearGradient(0, y, 0, y + height);
    gradient.addColorStop(0, `rgba(8,8,14,${from})`);
    gradient.addColorStop(1, `rgba(8,8,14,${to})`);
    colours.fillStyle = gradient;
    colours.fillRect(x, y, width, height);
  };
  const patch = (x, y, radiusX, radiusY, angle, colour) => {
    colours.fillStyle = colour;
    colours.beginPath();
    colours.ellipse(x, y, radiusX, radiusY, angle, 0, 7);
    colours.fill();
  };
  /** Any form: draw makes the path. As a line it is on the colours and the kinds as well */
  const shape = (draw, colour, kind = WALL) => {
    for (const [context, style] of [
      [colours, colour],
      [kinds, `rgb(${kind},${kind},${kind})`],
    ]) {
      // prettier-ignore
      context.fillStyle = style;
      context.beginPath();
      draw(context);
      context.fill();
    }
  };
  const line = (draw, width, colour, kind = WALL) => {
    for (const [context, style] of [
      [colours, colour],
      [kinds, `rgb(${kind},${kind},${kind})`],
    ]) {
      // prettier-ignore
      Object.assign(context, { strokeStyle: style, lineWidth: width });
      context.beginPath();
      draw(context);
      context.stroke();
    }
  };
  // a lattice of stone
  const pattern = (x, y, width, height, step, colour) => {
    colours.fillStyle = colour;
    for (let at = x; at < x + width; at += step) colours.fillRect(at, y, 1.6, height);
    for (let at = y; at < y + height; at += step) colours.fillRect(x, at, width, 1.6);
  };
  const grit = (count, strength) => {
    for (let i = 0; i < count; i++) {
      const light = random() < 0.5 ? 0 : 255,
        width = 1 + random() * 7;
      colours.fillStyle = `rgba(${light},${light},${light},${random() * strength})`;
      colours.fillRect(random() * 512, random() * 512, width, 1 + random() * 7);
    }
  };
  const stains = (count, strength) => {
    for (let i = 0; i < count; i++) {
      const y = random() * 460,
        height = 20 + random() * 90;
      shade(random() * 512, y, 1 + random() * 5, height, strength * random(), 0);
    }
  };
  // curtains: how many of the panes have one
  const glass = (x, y, width, height, { frame = '#6a5d50', panes = 2, colour, curtains = 0.45, hasBars = false } = {}) => {
    const gap = 3,
      paneWidth = (width - gap) / panes;
    shade(x - 4, y - 4, width + 8, height + 8, 0.35, 0.15);
    box(x, y, width, height, frame, PLAIN);
    for (let i = 0; i < panes; i++) {
      const light = Math.floor(34 + random() * 26),
        left = x + gap + i * paneWidth;
      box(left, y + gap, paneWidth - gap, height - gap * 2, colour || `rgb(${light},${light + 8},${light + 12})`, GLASS);
      if (random() >= curtains) continue;
      const cloth = Math.floor(90 + random() * 90);
      colours.fillStyle = `rgba(${cloth},${Math.floor(cloth * 0.9)},${Math.floor(cloth * 0.74)},.55)`;
      colours.fillRect(left, y + gap, paneWidth - gap, (height - gap * 2) * (0.35 + random() * 0.65));
    }
    if (!hasBars) return;
    colours.fillStyle = '#1d1d1f88';
    for (let bar = x + 6; bar < x + width - 3; bar += 7) colours.fillRect(bar, y + 2, 1.4, height - 4);
    for (let bar = y + 10; bar < y + height; bar += 15) colours.fillRect(x, bar, width, 1.4);
  };
  const hood = (x, y, width) => {
    box(x - 9, y - 13, width + 18, 7, '#f3f1ea');
    shade(x - 7, y - 6, width + 14, 20, 0.5, 0);
  };
  const sill = (x, y, width) => {
    box(x - 4, y, width + 8, 4, '#dedad0');
    shade(x + random() * 6, y + 4, width * 0.8, 26, 0.16, 0);
  };
  const slab = (y, strength = 0.28) => {
    box(0, y, 512, 5, '#e4e0d7');
    shade(0, y + 5, 512, 9, strength, 0);
  };
  const airConditioner = (x, y) => {
    box(x, y, 24, 17, '#d5d6d3', PLAIN);
    colours.fillStyle = '#77797a';
    colours.beginPath();
    colours.arc(x + 9, y + 8.5, 6, 0, 7);
    colours.fill();
    shade(x, y + 17, 24, 8, 0.3, 0);
  };
  const laundry = (x, y, width) => {
    for (let at = x; at < x + width - 8; at += 9 + random() * 6)
      if (random() < 0.6) box(at, y, 7 + random() * 5, 13 + random() * 14, CLOTHES[Math.floor(random() * 6)], PLAIN);
  };
  const railing = (x, y, width, height) => {
    colours.fillStyle = '#26282aaa';
    for (let bar = x; bar < x + width; bar += 6) colours.fillRect(bar, y, 1.6, height);
    colours.fillRect(x, y, width, 3);
    colours.fillRect(x, y + height - 3, width, 3);
  };
  /** paint(x, y, column, row) for each bay on each storey */
  const eachCell = (paint) => {
    for (let row = 0; row < 4; row++) for (let column = 0; column < 4; column++) paint(column * CELL, row * CELL, column, row);
  };
  const eachStorey = (paint) => [0, 1, 2, 3].forEach((row) => paint(row * CELL));
  /** Puts the colours into target, with what each pixel is as the alpha channel. The lowest row comes first. The sheet is free after it */
  const pixels = (target = new Uint8Array(size * size * 4)) => {
    // a whole pixel at once: red is the lowest byte
    const [from, kind] = sheet.map((context) => new Uint32Array(context.getImageData(0, 0, size, size).data.buffer)),
      result = new Uint32Array(target.buffer, target.byteOffset, size * size);
    for (let y = 0; y < size; y++)
      for (let at = y * size, to = (size - 1 - y) * size, end = at + size; at < end; at++, to++)
        result[to] = (from[at] & 0xffffff) | (kind[at] << 24);
    for (const context of sheet) context.restore();
    return target;
  };
  return {
    ...{ context: colours, random, box, shade, patch, grit, stains, glass, hood, sill, slab },
    ...{ shape, line, pattern },
    ...{ airConditioner, laundry, railing, eachCell, eachStorey, pixels },
  };
}
