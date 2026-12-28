/* Writes sw.js with the lists of what the pages need to open without network */
import { readFileSync } from 'node:fs';
import { CITIES } from '../../src/home/pages.js';
import { dataVersion, shortHash } from './data.js';
import { cityParts, filesFor, partOf } from './parts.js';

const SHARED = ['main', 'world', 'home/scene', 'i18n/hi', 'i18n/kn', 'i18n/mr']; // loaded later, by the pages themselves

export const offline = () => ({
  name: 'offline',
  apply: 'build',
  enforce: 'post',
  generateBundle(_, bundle) {
    const listOf = ({ scripts, styles }) => [...scripts, ...styles],
      entries = Object.values(bundle).filter(({ isEntry }) => isEntry),
      shared = listOf(filesFor(bundle, [...entries, ...SHARED.map((path) => partOf(bundle, `/src/${path}.js`))])),
      // not index.html: some hosts redirect that, and a redirected page can't be kept
      files = ['./', ...shared, ...Object.keys(bundle).filter((name) => /anek-latin-latin-wght|still-/.test(name))],
      cities = Object.fromEntries(
        CITIES.map(({ id }) => [id, listOf(filesFor(bundle, cityParts(bundle, id))).filter((name) => !shared.includes(name))]),
      );
    const worker = readFileSync('src/sw.js', 'utf8'),
      sources = Object.keys(bundle)
        .filter((name) => name.endsWith('.html'))
        .map((name) => bundle[name].source);
    this.emitFile({
      type: 'asset',
      fileName: 'sw.js',
      source: worker
        .replace("['__FILES__']", () => JSON.stringify(files))
        .replace("{ __CITIES__: ['__FILES__'] }", () => JSON.stringify(cities))
        .replace('__VERSION__', shortHash([worker, ...sources, ...files, JSON.stringify(cities)]))
        .replace('__DATA__', dataVersion),
    });
  },
});
