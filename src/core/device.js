/* What this device is. The same in Node, where the tests run, as on a laptop */

const isTrue = (query) => Boolean(globalThis.matchMedia?.(query).matches);
/** A phone or a tablet: it gets smaller pictures, and less is drawn */
export const IS_SMALL =
  isTrue('(pointer:coarse)') || Math.min(globalThis.screen?.width ?? Infinity, globalThis.screen?.height ?? Infinity) < 700;
