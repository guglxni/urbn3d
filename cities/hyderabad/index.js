import '@fontsource-variable/anek-telugu';
import { wordsForMadeTimes } from '../../src/i18n/city-words.js';
import measures from './city.json';
import { LOOK } from './look.js';
import { METRO } from './metro.js';
import { SIGHTS } from './sights.js';

/** Everything that is only so in Hyderabad: see cities/README.md */
export default {
  ...measures,
  title: 'Hyderabad in 3D',
  titleInScript: 'హైదరాబాద్ మెట్రో',
  languages: [
    ['en', 'English', 'A'],
    ['hi', 'हिन्दी', 'अ'],
  ],
  script: { family: 'Telugu', letter: 'అ' },
  words: wordsForMadeTimes({
    city: { en: 'Hyderabad', hi: 'हैदराबाद' },
    operator: 'Hyderabad Metro Rail',
    busOperator: 'TGSRTC',
    own: {
      'Hyderabad in 3D': 'हैदराबाद 3D में',
      'Charminar to Cyber Towers, door to door': 'चारमीनार से साइबर टावर्स, घर से मंज़िल तक',
      Red: 'रेड',
      Blue: 'ब्लू',
      Green: 'ग्रीन',
    },
  }),
  // places to search for, where neither the map nor the tour has their name
  places: {
    hi: {
      'Durgam Cheruvu Cable Bridge': 'दुर्गम चेरुवु केबल ब्रिज',
      'Cyber Towers': 'साइबर टावर्स',
      'T-Hub': 'टी-हब',
      'Salar Jung Museum': 'सालार जंग संग्रहालय',
      'Chowmahalla Palace': 'चौमहल्ला पैलेस',
      'Telangana Secretariat': 'तेलंगाना सचिवालय',
      'Nehru Zoological Park': 'नेहरू चिड़ियाघर',
      'Ramoji Film City': 'रामोजी फ़िल्म सिटी',
      'Banjara Hills': 'बंजारा हिल्स',
      'Jubilee Hills': 'जुबली हिल्स',
      Gachibowli: 'गाचीबोवली',
    },
  },
  look: LOOK,
  metro: METRO,
  // of the first sight, for the opening
  opening: Object.fromEntries(
    ['day', 'dusk', 'night'].map((sky) => [sky, new URL(`./pictures/${sky}.webp`, import.meta.url).href]),
  ),
  // the string of lights along Tank Bund and Necklace Road, around the Hussain Sagar
  lamps: [
    {
      every: 30,
      colour: [0.75, 0.55, 0.26],
      // prettier-ignore
      points: [[1650, 1224], [1666, 1166], [1917, 781], [2046, 558], [2603, -152], [2727, -347], [2792, -605]],
    },
    {
      every: 30,
      colour: [0.75, 0.55, 0.26],
      // prettier-ignore
      points: [
        [650, 550], [663, 403], [646, 361], [561, 243], [554, 184], [577, 34], [546, -247], [521, -336], [472, -387], [355, -447], [312, -515],
        [233, -771], [223, -938], [263, -1056], [468, -1406], [669, -1755], [750, -1843], [823, -1883], [1073, -1945], [1188, -1958],
      ],
    },
  ],
  busStop: { roof: '#2f5f8a', frame: '#a3a7a8', poster: '#e6dfcf' },
  shops: {
    font: '"Anek Latin Variable","Anek Telugu Variable","Noto Sans Telugu",sans-serif',
    words: [
      ['బిర్యానీ', 'BIRYANI'],
      ['మెడికల్స్', 'MEDICALS'],
      ['ఇరానీ చాయ్', 'IRANI CHAI'],
      ['ముత్యాలు', 'PEARLS'],
      ['టిఫిన్స్', 'TIFFINS'],
      ['మొబైల్స్', 'MOBILES'],
      ['బేకరీ', 'BAKERY'],
      ['కిరాణా', 'KIRANA'],
    ],
  },
  hasAirport: true,
  sights: SIGHTS,
  credits: [
    'Metro lines, stations and exits: OpenStreetMap. First and last trains and fares: the operator, L&T Metro Rail. Time between trains: approximate.',
    'Map data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), through Overture Maps Foundation,',
    'including Google Open Buildings (CC BY 4.0) and Microsoft building footprints, under ODbL.',
    'Building heights: World Settlement Footprint 3D by DLR (CC BY 4.0).',
    'Green areas from afar: [Sentinel-2 cloudless](https://s2maps.eu) by EOX IT Services GmbH',
    '(contains modified Copernicus Sentinel data), CC BY 4.0.',
    'Fonts: Anek by Ek Type. 3D: three.js.',
  ],
};
