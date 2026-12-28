import '@fontsource-variable/anek-bangla';
import { wordsForMadeTimes } from '../../src/i18n/city-words.js';
import measures from './city.json';
import { LOOK } from './look.js';
import { METRO } from './metro.js';
import { SIGHTS } from './sights.js';

/** Everything that is only so in Kolkata: see cities/README.md */
export default {
  ...measures,
  title: 'Kolkata in 3D',
  titleInScript: 'কলকাতা মেট্রো',
  languages: [
    ['en', 'English', 'A'],
    ['hi', 'हिन्दी', 'अ'],
  ],
  script: { family: 'Bangla', letter: 'অ' },
  words: wordsForMadeTimes({
    city: { en: 'Kolkata', hi: 'कोलकाता' },
    operator: 'Metro Railway, Kolkata',
    busOperator: 'WBTC',
    own: {
      'Kolkata in 3D': 'कोलकाता 3D में',
      'Howrah Station to Victoria Memorial, door to door': 'हावड़ा स्टेशन से विक्टोरिया मेमोरियल, घर से मंज़िल तक',
      Blue: 'ब्लू',
      Green: 'ग्रीन',
      Purple: 'पर्पल',
      Orange: 'ऑरेंज',
      Yellow: 'येलो',
    },
  }),
  // places to search for, where neither the map nor the tour has their name
  places: {
    hi: {
      'Sealdah Station': 'सियालदह स्टेशन',
      'Dakshineswar Kali Temple': 'दक्षिणेश्वर काली मंदिर',
      "Writers' Building": 'राइटर्स बिल्डिंग',
      'General Post Office': 'जनरल पोस्ट ऑफ़िस',
      "St Paul's Cathedral": 'सेंट पॉल कैथेड्रल',
      'Birla Planetarium': 'बिड़ला तारामंडल',
      'Marble Palace': 'मार्बल पैलेस',
      'Jorasanko Thakur Bari': 'जोड़ासाँको ठाकुरबाड़ी',
      'Pareshnath Jain Temple': 'पारसनाथ जैन मंदिर',
      'Birla Mandir': 'बिड़ला मंदिर',
      'Shaheed Minar': 'शहीद मीनार',
      'Prinsep Ghat': 'प्रिंसेप घाट',
      'The 42': 'द 42',
      'Great Banyan Tree': 'विशाल बरगद',
      'Netaji Bhavan Museum': 'नेताजी भवन संग्रहालय',
      'Birla Industrial & Technological Museum': 'बिड़ला औद्योगिक एवं प्रौद्योगिकी संग्रहालय',
      "St John's Church": 'सेंट जॉन चर्च',
    },
  },
  look: LOOK,
  metro: METRO,
  // of the first sight, for the opening
  opening: Object.fromEntries(
    ['day', 'dusk', 'night'].map((sky) => [sky, new URL(`./pictures/${sky}.webp`, import.meta.url).href]),
  ),
  // along Strand Road, beside the river
  lamps: [
    {
      every: 28,
      colour: [0.8, 0.58, 0.28],
      points: [
        [-1468, -1114],
        [-1474, -1059],
        [-1494, -1003],
        [-1511, -954],
        [-1604, -757],
        [-1624, -699],
        [-1761, -333],
        [-1801, -260],
        [-1885, -118],
        [-1986, 45],
        [-2027, 107],
        [-2127, 258],
        [-2217, 367],
        [-2267, 437],
        [-2320, 532],
        [-2433, 748],
        [-2460, 799],
      ],
    },
  ],
  busStop: { roof: '#1f5fa8', frame: '#c9ced1', poster: '#e8ecec' },
  shops: {
    font: '"Anek Latin Variable","Anek Bangla Variable","Noto Sans Bengali",sans-serif',
    words: [
      ['মিষ্টান্ন ভাণ্ডার', 'SWEETS'],
      ['ঔষধালয়', 'MEDICINES'],
      ['শাড়ি ঘর', 'SAREES'],
      ['কাঠি রোল', 'KATHI ROLLS'],
      ['বই', 'BOOKS'],
      ['চায়ের দোকান', 'TEA'],
      ['মাছ বাজার', 'FISH'],
      ['মোবাইল', 'MOBILES'],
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
