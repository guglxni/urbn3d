/* Fonts for the first page with only the letters it shows. The whole files of six scripts are 900 KB, these are 65 KB. Only for the build: the local
   site takes the whole files, and so does a letter that is missing here */
import { readFileSync } from 'node:fs';
import subsetFont from 'subset-font';

const FOLDER = 'node_modules/@fontsource-variable',
  // letters → font, and the file in it
  SCRIPTS = [
    [/\p{Script=Devanagari}/u, 'devanagari', 'devanagari'],
    [/\p{Script=Kannada}/u, 'kannada', 'kannada'],
    [/\p{Script=Telugu}/u, 'telugu', 'telugu'],
    [/\p{Script=Bengali}/u, 'bangla', 'bengali'],
    [/\p{Script=Gujarati}/u, 'gujarati', 'gujarati'],
  ],
  ALWAYS = '0123456789:amp '; // the clock
export const OWN_NAMES = 'City Names'; // the family for names in the script of the city, see home.css

const lettersOf = (text) => [...new Set(text)].filter((letter) => letter >= ' ').sort();
const rangeOf = (letters) => letters.map((letter) => `U+${letter.codePointAt().toString(16)}`).join();
const cut = (font, file, letters, options) =>
  subsetFont(readFileSync(`${FOLDER}/anek-${font}/files/anek-${font}-${file}.woff2`), letters.join(''), {
    targetFormat: 'woff2',
    ...options,
  });

/** The words on a page, without its markup */
const wordsOf = (html) =>
  html
    .replace(/<(script|style)[^]*?<\/\1>|<!--[^]*?-->|<[^>]*>/g, ' ')
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(code))
    .replaceAll('&nbsp;', '\u00a0');

/** [{ name, source: the file, css(address): the rule for it, isFirst: needed at once }] */
export const homeFonts = async (html) => {
  const words = wordsOf(html),
    latin = lettersOf(ALWAYS + words).filter((letter) => /[ -~\u00a0-\u00ff\u2010-\u2026]/.test(letter)),
    rule = (family, letters, looks) => (address) =>
      `@font-face{font-family:'${family}';font-display:swap;${looks}src:url(${address}) format('woff2');unicode-range:${rangeOf(letters)}}`;
  // the same family as the whole file, which comes before it: so that is only loaded for other letters
  const fonts = [
    {
      name: 'latin.woff2',
      isFirst: true,
      source: await cut('latin', 'latin-wdth-normal', latin, {
        variationAxes: { wght: { min: 400, max: 760 }, wdth: { min: 78, max: 112 } },
        keepFeatures: ['kern', 'tnum'],
      }),
      css: rule('Anek Latin Variable', latin, 'font-weight:400 760;font-stretch:78% 112%;'),
    },
  ];
  // a family of its own: other Hindi words would not find all their joined letters in it
  for (const [script, font, file] of SCRIPTS) {
    const letters = lettersOf(words).filter((letter) => script.test(letter));
    if (!letters.length) continue;
    const source = await cut(font, `${file}-wght-normal`, letters, { variationAxes: { wght: 500 } });
    fonts.push({ name: `${font}.woff2`, source, css: rule(OWN_NAMES, letters, 'font-weight:100 800;') });
  }
  return fonts;
};
