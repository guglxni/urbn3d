import { wordsForMadeTimes } from '../../src/i18n/city-words.js';
import measures from './city.json';
import { LOOK } from './look.js';
import { METRO } from './metro.js';
import { SIGHTS } from './sights.js';

/** Everything that is only so in Jaipur: see cities/README.md */
export default {
  ...measures,
  title: 'Jaipur in 3D',
  titleInScript: 'जयपुर मेट्रो',
  languages: [
    ['en', 'English', 'A'],
    ['hi', 'हिन्दी', 'अ'],
  ],
  script: { family: 'Devanagari', letter: 'अ' },
  words: wordsForMadeTimes({
    city: { en: 'Jaipur', hi: 'जयपुर' },
    operator: 'Jaipur Metro Rail Corporation',
    busOperator: 'JCTSL',
    own: {
      'Jaipur in 3D': 'जयपुर 3D में',
      'Jaipur Junction to Hawa Mahal, door to door': 'जयपुर जंक्शन से हवा महल, घर से मंज़िल तक',
      Pink: 'पिंक',
    },
  }),
  // places to search for, where neither the map nor the tour has their name
  places: {
    hi: {
      'Albert Hall Museum': 'अल्बर्ट हॉल संग्रहालय',
      'Govind Dev Ji Temple': 'गोविंद देव जी मंदिर',
      'Royal Gaitor': 'गैटोर की छतरियाँ',
      'Johari Bazaar': 'जौहरी बाज़ार',
      'Bapu Bazaar': 'बापू बाज़ार',
      'Gaurav Tower': 'गौरव टावर',
      'Raj Mandir Cinema': 'राज मंदिर सिनेमा',
      'Sawai Mansingh Stadium': 'सवाई मानसिंह स्टेडियम',
      'Rambagh Palace': 'रामबाग़ पैलेस',
      'Jawahar Kala Kendra': 'जवाहर कला केंद्र',
      'Sisodia Rani Garden': 'सिसोदिया रानी का बाग़',
      'Sindhi Camp Bus Stand': 'सिंधी कैंप बस स्टैंड',
      'Jaipur Junction': 'जयपुर जंक्शन',
      'University of Rajasthan': 'राजस्थान विश्वविद्यालय',
      MNIT: 'एमएनआईटी',
    },
  },
  look: LOOK,
  metro: METRO,
  // of the first sight, for the opening
  opening: Object.fromEntries(
    ['day', 'dusk', 'night'].map((sky) => [sky, new URL(`./pictures/${sky}.webp`, import.meta.url).href]),
  ),
  // along the shore of the Man Sagar, opposite the palace in the water
  lamps: [
    {
      every: 26,
      colour: [0.8, 0.54, 0.22],
      points: [[2258, -3957], [2307, -4147], [2329, -4230], [2340, -4271], [2355, -4328], [2375, -4396], [2422, -4538], [2445, -4598], [2522, -4769]], // prettier-ignore
    },
  ],
  busStop: { roof: '#a8483c', frame: '#b9aea2', poster: '#ead9c4' },
  shops: {
    font: '"Anek Latin Variable","Anek Devanagari Variable","Noto Sans Devanagari",sans-serif',
    words: [
      ['लहरिया साड़ी', 'LEHERIYA SAREES'],
      ['मेडिकल', 'MEDICALS'],
      ['प्याज़ कचौरी', 'PYAAZ KACHORI'],
      ['जौहरी', 'GEMS'],
      ['घेवर', 'GHEWAR'],
      ['मोबाइल', 'MOBILES'],
      ['जूती', 'MOJARI'],
      ['ब्लू पॉटरी', 'BLUE POTTERY'],
    ],
  },
  hasAirport: true,
  hasHills: true,
  sights: SIGHTS,
  credits: [
    'Metro lines, stations and exits: OpenStreetMap. Fares: the operator, Jaipur Metro Rail Corporation, 2025. Times: approximate.',
    'Map data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), through Overture Maps Foundation,',
    'including Google Open Buildings (CC BY 4.0) and Microsoft building footprints, under ODbL.',
    'Building heights: World Settlement Footprint 3D by DLR (CC BY 4.0).',
    'Hills: [Terrain Tiles](https://registry.opendata.aws/terrain-tiles/) on AWS, from SRTM and other public data.',
    'Green areas from afar: [Sentinel-2 cloudless](https://s2maps.eu) by EOX IT Services GmbH',
    '(contains modified Copernicus Sentinel data), CC BY 4.0.',
    'Fonts: Anek by Ek Type. 3D: three.js.',
  ],
};
