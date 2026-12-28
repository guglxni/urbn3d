import { defineConfig } from 'vite';
import { dataVersion } from './tools/site/data.js';
import { offline } from './tools/site/offline.js';
import { pages } from './tools/site/pages.js';

const PORT = 5190,
  onlyCity = process.env.VITE_CITY,
  site = process.env.SITE?.replace(/\/$/, '');
process.env.VITE_DATA = dataVersion;

// a few files instead of many tiny ones. three.js stays the same from one version of the site to the next, so browsers keep it
const GROUPS = [
  { name: 'three', test: /node_modules\/three\// },
  {
    name: 'start',
    test: /vite\/(preload-helper|modulepreload-polyfill)|src\/(core\/(columns|device)|engine\/city\/walls|ui\/(offline|visits))\.js$/,
  },
  // nothing here may import src/core/city.js: that waits for the city, which would wait for this file
  { name: 'cities', test: /cities\/[^/]+\/city\.json$|src\/core\/south-asia\.js$/ },
];

export default defineConfig({
  base: './',
  server: { host: '127.0.0.1', port: PORT, strictPort: true },
  preview: { host: '127.0.0.1', port: PORT + 1, strictPort: true },
  build: {
    target: 'es2022',
    assetsInlineLimit: 0,
    chunkSizeWarningLimit: 900,
    rolldownOptions: {
      input: { home: 'index.html', city: 'city.html' },
      output: { codeSplitting: { groups: GROUPS } },
    },
  },
  plugins: [pages({ onlyCity, site }), offline()],
});
