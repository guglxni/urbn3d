/* index.html is the map, and city.html becomes a page for every city: mumbai.html, which most hosts show at /mumbai */
import { CITIES, cityPage, homePage, isCity, siteMap } from '../../src/home/pages.js';
import { dataFiles, dataVersion } from './data.js';
import { homeFonts } from './fonts.js';
import { cityParts, filesFor, partOf } from './parts.js';

const FIRST = ['net.json', 'buses.json', 'names.json'],
  NEXT = ['base.json', 'street.json', 'airport.json', 'hills.bin', 'map.bin', 'roads.bin', 'far.bin', 'paths.bin', 'train.bin'],
  INDIA = ['land.bin', 'landmarks.bin', 'land.webp'],
  LATER = 'fetchpriority="low"';

/**
 * What a page needs is asked for by the page itself, all at once, and not one after the other as each script runs. The addresses are those of
 * src/core/data.js
 */
const script = (name, how = '') => `<link rel="modulepreload" href="./${name}" ${how} crossorigin>`,
  // only loaded: the scripts put it to use, so it does not hold up the first picture
  style = (name) => `<link rel="preload" as="style" href="./${name}" crossorigin>`,
  font = (name) => `<link rel="preload" as="font" type="font/woff2" href="./${name}" crossorigin>`,
  data = (folder, names, how = '') =>
    names
      .filter((name) => dataFiles.includes(`${folder}/${name}`))
      .map((name) => `<link rel="preload" as="fetch" href="./data/${folder}/${name}?v=${dataVersion}" ${how} crossorigin>`);
const addToHead = (html, lines) => html.replace('</head>', () => `  ${lines.join('\n    ')}\n  </head>`);
/** Leaves out what the page asks for already */
const withLinks = (html, links) =>
  addToHead(
    html,
    links.filter((link) => !html.includes(link.match(/href="([^"]*)"/)[1])),
  );

const forCity = (bundle, id) => {
  const [city, scene] = cityParts(bundle, id),
    first = filesFor(bundle, [partOf(bundle, '/src/main.js'), city]),
    next = filesFor(bundle, [partOf(bundle, '/src/world.js'), scene]).scripts.filter((name) => !first.scripts.includes(name));
  return [
    ...first.styles.map(style),
    ...first.scripts.map((name) => script(name)),
    ...data(id, FIRST),
    ...next.map((name) => script(name, LATER)),
    ...data(id, NEXT, LATER),
  ];
};
const forHome = (bundle) => [
  ...filesFor(bundle, [partOf(bundle, '/src/home/scene.js')]).scripts.map((name) => script(name)),
  ...data('india', INDIA),
  ...data('india', ['maps-small.webp'], 'media="(pointer: coarse)"'),
  ...data('india', ['maps.webp'], 'media="not all and (pointer: coarse)"'), // the choice of src/core/device.js
];

/** onlyCity: this city is the first page, instead of the map. site: such as https://urbn3d.pages.dev, for search engines and shared links */
export const pages = ({ onlyCity, site }) => ({
  name: 'pages',
  enforce: 'post',
  configureServer({ middlewares }) {
    middlewares.use((request, _, next) => {
      const { pathname, search } = new URL(request.url, 'http://localhost');
      if (isCity(pathname.slice(1)) || (onlyCity && pathname == '/')) request.url = `/city.html${search}`;
      next();
    });
  },
  transformIndexHtml: {
    order: 'pre',
    handler(html, { path, originalUrl, server }) {
      if (path != '/city.html') return homePage(html, site);
      const asked = new URL(originalUrl ?? '/', 'http://localhost').pathname.slice(1);
      return server ? cityPage(html, isCity(asked) ? asked : (onlyCity ?? CITIES[0].id), site) : html;
    },
  },
  async generateBundle(_, bundle) {
    const { source } = bundle['city.html'],
      home = bundle['index.html'],
      add = (fileName, text) => this.emitFile({ type: 'asset', fileName, source: text }),
      pageOf = (id, isFirst) => withLinks(cityPage(source, id, site, isFirst), forCity(bundle, id));
    delete bundle['city.html'];
    if (onlyCity) home.source = pageOf(onlyCity, true);
    else {
      const links = forHome(bundle),
        rules = [];
      for (const { name, source: file, css, isFirst } of await homeFonts(home.source)) {
        const address = this.getFileName(this.emitFile({ type: 'asset', name, source: file }));
        rules.push(css(`./${address}`));
        if (isFirst) links.unshift(font(address));
      }
      home.source = addToHead(withLinks(home.source, links), [`<style>${rules.join('')}</style>`]);
    }
    for (const { id } of CITIES) add(`${id}.html`, pageOf(id));
    if (!site) return;
    add('sitemap.xml', siteMap(site));
    add('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${site}/sitemap.xml\n`);
  },
});
