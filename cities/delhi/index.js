import { wordsForMadeTimes } from '../../src/i18n/city-words.js';
import measures from './city.json';
import { LOOK } from './look.js';
import { METRO } from './metro.js';
import { SIGHTS } from './sights.js';

/** Everything that is only so in Delhi: see cities/README.md */
export default {
  ...measures,
  title: 'Delhi in 3D',
  titleInScript: 'दिल्ली मेट्रो',
  languages: [
    ['en', 'English', 'A'],
    ['hi', 'हिन्दी', 'अ'],
  ],
  script: { family: 'Devanagari', letter: 'अ' },
  words: wordsForMadeTimes({
    city: { en: 'Delhi', hi: 'दिल्ली' },
    operator: 'DMRC, NMRC, Rapid Metro',
    busOperator: 'DTC',
    own: {
      'Delhi in 3D': 'दिल्ली 3D में',
      'Red Fort to Qutub Minar, door to door': 'लाल क़िले से क़ुतुब मीनार, घर से मंज़िल तक',
      Red: 'रेड',
      Yellow: 'येलो',
      Blue: 'ब्लू',
      'Blue branch': 'ब्लू शाखा',
      Green: 'ग्रीन',
      'Green branch': 'ग्रीन शाखा',
      Violet: 'वायलेट',
      'Airport Express': 'एयरपोर्ट एक्सप्रेस',
      Pink: 'पिंक',
      Magenta: 'मजेंटा',
      'Magenta, north': 'मजेंटा, उत्तर',
      Grey: 'ग्रे',
      'Aqua (Noida)': 'एक्वा (नोएडा)',
      'Rapid Metro': 'रैपिड मेट्रो',
    },
  }),
  // places to search for, where neither the map nor the tour has their name
  places: {
    hi: {
      'Parliament House': 'संसद भवन',
      'Akshardham Temple': 'अक्षरधाम मंदिर',
      'Chandni Chowk Market': 'चाँदनी चौक बाज़ार',
      'Hauz Khas Village': 'हौज़ ख़ास विलेज',
      'Indira Gandhi International Airport': 'इंदिरा गांधी अंतरराष्ट्रीय हवाई अड्डा',
      'Sarojini Nagar Market': 'सरोजिनी नगर मार्केट',
      'Arun Jaitley Stadium': 'अरुण जेटली स्टेडियम',
      'Bharat Mandapam': 'भारत मंडपम',
    },
  },
  look: LOOK,
  metro: METRO,
  // of the first sight, for the opening
  opening: Object.fromEntries(
    ['day', 'dusk', 'night'].map((sky) => [sky, new URL(`./pictures/${sky}.webp`, import.meta.url).href]),
  ),
  // the lamps along Kartavya Path, from India Gate to Raisina Hill
  lamps: [
    { every: 34, colour: [0.8, 0.56, 0.24], points: [[1165, 2031], [-930, 1928]] }, // prettier-ignore
    { every: 34, colour: [0.8, 0.56, 0.24], points: [[1165, 2067], [-930, 1964]] }, // prettier-ignore
  ],
  busStop: { roof: '#6b7072', frame: '#b4b8ba', poster: '#dfe4e0' },
  shops: {
    font: '"Anek Latin Variable","Anek Devanagari Variable","Noto Sans Devanagari",sans-serif',
    words: [
      ['छोले भटूरे', 'CHOLE BHATURE'],
      ['मेडिकोज़', 'MEDICOS'],
      ['ज्वैलर्स', 'JEWELLERS'],
      ['पराँठे वाला', 'PARATHA'],
      ['स्वीट्स', 'SWEETS'],
      ['मोबाइल', 'MOBILES'],
      ['ढाबा', 'DHABA'],
      ['जनरल स्टोर', 'GENERAL STORE'],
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
