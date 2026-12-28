import { wordsForMadeTimes } from '../../src/i18n/city-words.js';
import measures from './city.json';
import { LOOK } from './look.js';
import { METRO } from './metro.js';
import { SIGHTS } from './sights.js';

/** Everything that is only so in Mumbai: see cities/README.md */
export default {
  ...measures,
  title: 'Mumbai in 3D',
  titleInScript: 'मुंबई मेट्रो',
  languages: [
    ['en', 'English', 'A'],
    ['mr', 'मराठी', 'म'],
    ['hi', 'हिन्दी', 'अ'],
  ],
  script: { family: 'Devanagari', letter: 'अ' },
  words: wordsForMadeTimes({
    city: { en: 'Mumbai', hi: 'मुंबई', mr: 'मुंबई' },
    operator: 'MMRDA, MMRC, Mumbai Metro One',
    busOperator: 'BEST',
    own: {
      'Mumbai in 3D': 'मुंबई 3D में',
      'Gateway of India to Juhu Beach, door to door': 'गेटवे ऑफ इंडिया से जुहू बीच, घर से मंज़िल तक',
      'Line 1': 'लाइन 1',
      'Line 2A': 'लाइन 2A',
      'Line 2B': 'लाइन 2B',
      'Lines 7 and 9': 'लाइन 7 और 9',
      'Line 3': 'लाइन 3',
    },
    ownMarathi: {
      'Mumbai in 3D': 'मुंबई 3D मध्ये',
      'Gateway of India to Juhu Beach, door to door': 'गेटवे ऑफ इंडिया ते जुहू चौपाटी, घरापासून ठिकाणापर्यंत',
      'Line 1': 'मार्गिका 1',
      'Line 2A': 'मार्गिका 2अ',
      'Line 2B': 'मार्गिका 2ब',
      'Lines 7 and 9': 'मार्गिका 7 आणि 9',
      'Line 3': 'मार्गिका 3',
    },
  }),
  // places to search for, where neither the map nor the tour has their name
  places: {
    hi: {
      'Chhatrapati Shivaji Maharaj Terminus': 'छत्रपति शिवाजी महाराज टर्मिनस',
      'Juhu Beach': 'जुहू बीच',
      'Bandra Worli Sea Link': 'बांद्रा-वर्ली सी लिंक',
      'Chhatrapati Shivaji Maharaj International Airport': 'छत्रपति शिवाजी महाराज अंतरराष्ट्रीय हवाई अड्डा',
      'Mount Mary Basilica': 'माउंट मेरी बेसिलिका',
      'Colaba Causeway': 'कोलाबा कॉज़वे',
    },
    mr: {
      'Chhatrapati Shivaji Maharaj Terminus': 'छत्रपती शिवाजी महाराज टर्मिनस',
      'Juhu Beach': 'जुहू चौपाटी',
      'Bandra Worli Sea Link': 'वांद्रे-वरळी सागरी सेतू',
      'Chhatrapati Shivaji Maharaj International Airport': 'छत्रपती शिवाजी महाराज आंतरराष्ट्रीय विमानतळ',
      'Mount Mary Basilica': 'माउंट मेरी बॅसिलिका',
      'Colaba Causeway': 'कुलाबा कॉजवे',
      'Powai Lake': 'पवई तलाव',
      'Sanjay Gandhi National Park': 'संजय गांधी राष्ट्रीय उद्यान',
      'Nariman Point': 'नरिमन पॉइंट',
    },
  },
  // where the map has the name in Hindi, or an older one
  stations: {
    mr: {
      VERS: 'वर्सोवा',
      ANDH: 'अंधेरी (पश्चिम)',
      GUND: 'गुंदवली',
      OSHI: 'ओशिवरा',
      GORE: 'गोरेगाव (पश्चिम)',
      SHIM: 'शिंपोली',
      GORE2: 'गोरेगाव (पूर्व)',
      AARE: 'आरे',
      OVAR: 'ओवरीपाडा',
      AARE2: 'आरे जेव्हीएलआर',
      SEEP: 'सीप्झ',
      AIRP2: 'विमानतळ टर्मिनल 2',
      AIRP32: 'विमानतळ टर्मिनल 1',
      SANT: 'सांताक्रूझ',
      BAND: 'वांद्रे कॉलनी',
      BKC: 'वांद्रे कुर्ला संकुल',
      WORL: 'वरळी',
      SCIE: 'विज्ञान केंद्र',
      JSS: 'जगन्नाथ शंकर शेठ',
      GIRG: 'गिरगाव',
      KALB: 'काळबादेवी',
      CUFF: 'कफ परेड',
    },
  },
  look: LOOK,
  metro: METRO,
  // of the first sight, for the opening
  opening: Object.fromEntries(
    ['day', 'dusk', 'night'].map((sky) => [sky, new URL(`./pictures/${sky}.webp`, import.meta.url).href]),
  ),
  // the Queen's Necklace: the lamps of Marine Drive
  lamps: [
    {
      every: 27,
      colour: [0.8, 0.52, 0.2],
      // prettier-ignore
      points: [
        [-6040, 11556], [-5930, 11596], [-5776, 11724], [-5685, 11848], [-5336, 12250], [-5144, 12500], [-5058, 12648], [-4946, 12884],
        [-4918, 12994], [-4848, 13308], [-4836, 13442], [-4837, 13613], [-4858, 13808], [-4898, 13996], [-4974, 14225], [-5085, 14436],
      ],
    },
  ],
  busStop: { roof: '#8d1a16', frame: '#9aa0a3', poster: '#e8dcc0' },
  shops: {
    font: '"Anek Latin Variable","Anek Devanagari Variable","Noto Sans Devanagari",sans-serif',
    words: [
      ['बेकरी', 'BAKERY'],
      ['मेडिकल', 'MEDICAL'],
      ['उपाहारगृह', 'RESTAURANT'],
      ['साडी सेंटर', 'SAREES'],
      ['मोबाईल', 'MOBILES'],
      ['वडा पाव', 'VADA PAV'],
      ['किराणा', 'KIRANA'],
      ['कॅफे', 'IRANI CAFE'],
    ],
  },
  hasAirport: true,
  sights: SIGHTS,
  credits: [
    'Metro lines, stations and exits: OpenStreetMap. Times and fares: press reports of 2025 and 2026, approximate.',
    'Map data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), through Overture Maps Foundation,',
    'including Google Open Buildings (CC BY 4.0) and Microsoft building footprints, under ODbL.',
    'Building heights: World Settlement Footprint 3D by DLR (CC BY 4.0).',
    'Green areas from afar: [Sentinel-2 cloudless](https://s2maps.eu) by EOX IT Services GmbH',
    '(contains modified Copernicus Sentinel data), CC BY 4.0.',
    'Fonts: Anek by Ek Type. 3D: three.js.',
  ],
};
