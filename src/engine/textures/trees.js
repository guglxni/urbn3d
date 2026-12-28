import { IS_SMALL } from '../../core/device.js';
import treesUrl from '../../pictures/trees.webp';
import smallTreesUrl from '../../pictures/trees-small.webp';
import { loadPicture, startPicture } from './picture.js';

const picture = startPicture(IS_SMALL ? smallTreesUrl : treesUrl, { isPremultiplied: true }); // so the edges of leaves do not turn bright

/** Eight trees made in Blender, see tools/blender/trees.py */
export const loadTrees = () => {
  const texture = loadPicture(picture);
  texture.anisotropy = 2;
  return texture;
};
