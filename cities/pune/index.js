import { wordsForMadeTimes } from '../../src/i18n/city-words.js';
import measures from './city.json';
import { LOOK } from './look.js';
import { METRO } from './metro.js';
import { SIGHTS } from './sights.js';

/** Everything that is only so in Pune: see cities/README.md */
export default {
  ...measures,
  title: 'Pune in 3D',
  titleInScript: 'पुणे मेट्रो',
  languages: [
    ['en', 'English', 'A'],
    ['hi', 'हिन्दी', 'अ'],
  ],
  script: { family: 'Devanagari', letter: 'अ' },
  words: wordsForMadeTimes({
    city: { en: 'Pune', hi: 'पुणे' },
    operator: 'Maha-Metro, Pune IT City Metro Rail',
    busOperator: 'PMPML',
    own: {
      'Pune in 3D': 'पुणे 3D में',
      'Pune Junction to Shaniwar Wada, door to door': 'पुणे जंक्शन से शनिवार वाड़ा, घर से मंज़िल तक',
      Purple: 'पर्पल',
      Aqua: 'एक्वा',
      Pink: 'पिंक',
    },
  }),
  // places to search for, where neither the map nor the tour has their name
  places: {
    hi: {
      'Sinhagad Fort': 'सिंहगढ़ क़िला',
      'Dagdusheth Halwai Ganpati': 'दगडूशेठ हलवाई गणपति',
      'Vishrambaug Wada': 'विश्रामबाग वाड़ा',
      'Lal Mahal': 'लाल महल',
      'Raja Dinkar Kelkar Museum': 'राजा दिनकर केलकर संग्रहालय',
      'Pune Junction': 'पुणे जंक्शन',
      'Swargate Bus Station': 'स्वारगेट बस स्टेशन',
      Tulshibaug: 'तुलशीबाग',
      'Savitribai Phule Pune University': 'सावित्रीबाई फुले पुणे विश्वविद्यालय',
      'Fergusson College': 'फर्ग्युसन कॉलेज',
      'Film and Television Institute of India': 'भारतीय फ़िल्म और टेलीविज़न संस्थान',
      Sarasbaug: 'सारसबाग',
      'Empress Botanical Garden': 'एम्प्रेस बॉटैनिकल गार्डन',
      'Bund Garden': 'बंड गार्डन',
      'Rajiv Gandhi Zoological Park': 'राजीव गांधी प्राणी उद्यान',
      'Khadakwasla Dam': 'खडकवासला बांध',
      'Phoenix Marketcity Pune': 'फ़ीनिक्स मार्केटसिटी पुणे',
      'Seasons Mall': 'सीज़न्स मॉल',
      'Rajiv Gandhi Infotech Park': 'राजीव गांधी इन्फ़ोटेक पार्क',
    },
  },
  look: LOOK,
  metro: METRO,
  // of the first sight, for the opening
  opening: Object.fromEntries(
    ['day', 'dusk', 'night'].map((sky) => [sky, new URL(`./pictures/${sky}.webp`, import.meta.url).href]),
  ),
  busStop: { roof: '#1f5f3a', frame: '#9aa0a3', poster: '#e6e0cf' },
  shops: {
    font: '"Anek Latin Variable","Anek Devanagari Variable","Noto Sans Devanagari",sans-serif',
    words: [
      ['अमृततुल्य', 'AMRUTTULYA CHAHA'],
      ['मिसळ', 'MISAL HOUSE'],
      ['पुस्तके', 'BOOKS'],
      ['भेळ', 'BHEL'],
      ['मेडिकल', 'MEDICAL'],
      ['बेकरी', 'BAKERY'],
      ['साडी सेंटर', 'SAREES'],
      ['किराणा', 'KIRANA'],
      ['खानावळ', 'MESS'],
    ],
  },
  hasAirport: true,
  hasHills: true,
  sights: SIGHTS,
  credits: [
    'Metro lines, stations and exits: OpenStreetMap. Fares of the Purple and the Aqua Line: fare chart of Maha-Metro.',
    'Fares of the Pink Line and all times: press reports of 2026, approximate.',
    'Map data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), through Overture Maps Foundation,',
    'including Google Open Buildings (CC BY 4.0) and Microsoft building footprints, under ODbL.',
    'Building heights: World Settlement Footprint 3D by DLR (CC BY 4.0).',
    'Hills: [Terrain Tiles](https://registry.opendata.aws/terrain-tiles/) on AWS, from SRTM and other public data.',
    'Green areas from afar: [Sentinel-2 cloudless](https://s2maps.eu) by EOX IT Services GmbH',
    '(contains modified Copernicus Sentinel data), CC BY 4.0.',
    'Fonts: Anek by Ek Type. 3D: three.js.',
  ],
};
