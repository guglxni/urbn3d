import '@fontsource-variable/anek-gujarati';
import { wordsForMadeTimes } from '../../src/i18n/city-words.js';
import measures from './city.json';
import { LOOK } from './look.js';
import { METRO } from './metro.js';
import { SIGHTS } from './sights.js';

/** Everything that is only so in Ahmedabad: see cities/README.md */
export default {
  ...measures,
  title: 'Ahmedabad in 3D',
  titleInScript: 'અમદાવાદ મેટ્રો',
  languages: [
    ['en', 'English', 'A'],
    ['hi', 'हिन्दी', 'अ'],
  ],
  script: { family: 'Gujarati', letter: 'અ' },
  words: wordsForMadeTimes({
    city: { en: 'Ahmedabad', hi: 'अहमदाबाद' },
    operator: 'Gujarat Metro Rail Corporation',
    busOperator: 'AMTS',
    own: {
      'Ahmedabad in 3D': 'अहमदाबाद 3D में',
      'Kalupur Station to Narendra Modi Stadium, door to door': 'कालूपुर स्टेशन से नरेंद्र मोदी स्टेडियम, घर से मंज़िल तक',
      Blue: 'ब्लू',
      Red: 'रेड',
      Yellow: 'येलो',
      Violet: 'वायलेट',
    },
  }),
  // places to search for, where neither the map nor the tour has their name
  places: {
    hi: {
      'Sabarmati Riverfront': 'साबरमती रिवरफ्रंट',
      'Ellis Bridge': 'एलिस ब्रिज',
      'Teen Darwaza': 'तीन दरवाज़ा',
      'Manek Chowk': 'माणेक चौक',
      'Hutheesing Jain Temple': 'हठीसिंह जैन मंदिर',
      'Swaminarayan Temple Kalupur': 'स्वामीनारायण मंदिर, कालूपुर',
      'Rani Sipri Mosque': 'रानी सिपरी मस्जिद',
      'Kalupur Railway Station': 'कालूपुर रेलवे स्टेशन',
      'Dada Hari Stepwell': 'दादा हरि की वाव',
      'Gujarat Science City': 'गुजरात साइंस सिटी',
      'ISKCON Temple': 'इस्कॉन मंदिर',
      'Amdavad ni Gufa': 'अमदावाद नी गुफा',
      'Sanskar Kendra': 'संस्कार केंद्र',
      'Calico Museum of Textiles': 'कैलिको वस्त्र संग्रहालय',
      'Lalbhai Dalpatbhai Museum': 'लालभाई दलपतभाई संग्रहालय',
      'Akshardham Temple': 'अक्षरधाम मंदिर',
      'Gandhinagar Capital': 'गांधीनगर कैपिटल स्टेशन',
    },
  },
  look: LOOK,
  metro: METRO,
  // of the first sight, for the opening
  opening: Object.fromEntries(
    ['day', 'dusk', 'night'].map((sky) => [sky, new URL(`./pictures/${sky}.webp`, import.meta.url).href]),
  ),
  // along the walks of the riverfront
  lamps: [
    { every: 30, colour: [0.78, 0.6, 0.32], points: [[93, -1285], [127, -949], [151, -831], [160, -758], [218, -426], [228, -376], [259, -160], [270, -46], [266, 23], [276, 24], [284, 88], [286, 139], [300, 316], [272, 370], [278, 564], [279, 648], [275, 647], [278, 741], [275, 840], [257, 970], [272, 1017], [225, 1189], [172, 1320], [167, 1344], [57, 1549]] }, // prettier-ignore
    { every: 30, colour: [0.78, 0.6, 0.32], points: [[382, -1148], [433, -770], [484, -479], [519, -256], [551, -6], [576, 345], [584, 512], [580, 739], [573, 912], [552, 1041], [530, 1138], [515, 1232], [474, 1348], [413, 1504]] }, // prettier-ignore
  ],
  busStop: { roof: '#c1392b', frame: '#c9ced1', poster: '#f0ece4' },
  shops: {
    font: '"Anek Latin Variable","Anek Gujarati Variable","Noto Sans Gujarati",sans-serif',
    words: [
      ['ફરસાણ', 'FARSAN'],
      ['મેડિકલ', 'MEDICALS'],
      ['બાંધણી', 'BANDHANI'],
      ['ખમણ ઢોકળા', 'KHAMAN'],
      ['પતંગ', 'KITES'],
      ['ચા', 'TEA'],
      ['સાડી', 'SAREES'],
      ['મોબાઇલ', 'MOBILES'],
    ],
  },
  hasAirport: true,
  sights: SIGHTS,
  credits: [
    'Metro lines, stations and exits: OpenStreetMap. Times: the operator’s timetable of 2026, as the press reports it. Fares: approximate.',
    'Map data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), through Overture Maps Foundation,',
    'including Google Open Buildings (CC BY 4.0) and Microsoft building footprints, under ODbL.',
    'Building heights: World Settlement Footprint 3D by DLR (CC BY 4.0).',
    'Green areas from afar: [Sentinel-2 cloudless](https://s2maps.eu) by EOX IT Services GmbH',
    '(contains modified Copernicus Sentinel data), CC BY 4.0.',
    'Fonts: Anek by Ek Type. 3D: three.js.',
  ],
};
