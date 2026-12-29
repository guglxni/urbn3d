import { wordsForMadeTimes } from '../../src/i18n/city-words.js';
import { plainCity } from '../../src/plain/city.js';
import measures from './city.json';
import { LOOK } from './look.js';
import { METRO } from './metro.js';
import { SIGHTS } from './sights.js';

const words = wordsForMadeTimes({
  city: { en: 'Navi Mumbai', hi: 'नवी मुंबई', mr: 'नवी मुंबई' },
  operator: 'CIDCO and Maha Metro',
  busOperator: 'NMMT',
  own: {
    'Navi Mumbai in 3D': 'नवी मुंबई 3D में',
    'CBD Belapur to Pendhar, door to door': 'सी.बी.डी. बेलापुर से पेंढार, घर से मंज़िल तक',
    'Line 1': 'लाइन 1',
    'Line 1A': 'लाइन 1A',
    'Line 2': 'लाइन 2',
    'CIDCO has approved the extension of Line 1 from Pendhar to the international airport at Ulwe. The first stage, Pendhar to Taloja MIDC, is about three kilometres.':
      'सिडको ने लाइन 1 को पेंढार से उल्वे के अंतरराष्ट्रीय हवाई अड्डे तक बढ़ाने को मंजूरी दी है। पहला चरण, पेंढार से तलोजा एम.आई.डी.सी., लगभग तीन किलोमीटर।',
    'Line 2 is to run from Khandeshwar to Taloja MIDC, joining the airport line at its southern end.':
      'लाइन 2 खांदेश्वर से तलोजा एम.आई.डी.सी. तक चलेगी, जहाँ वह हवाई अड्डा लाइन से मिलती है।',
  },
  ownMarathi: {
    'Navi Mumbai in 3D': 'नवी मुंबई 3D मध्ये',
    'CBD Belapur to Pendhar, door to door': 'सी.बी.डी. बेलापूर ते पेंढार, घरापासून ठिकाणापर्यंत',
    'Line 1': 'मार्गिका 1',
    'Line 1A': 'मार्गिका १अ',
    'Line 2': 'मार्गिका २',
    'CIDCO has approved the extension of Line 1 from Pendhar to the international airport at Ulwe. The first stage, Pendhar to Taloja MIDC, is about three kilometres.':
      'सिडकोने मार्गिका १ पेंढारहून उल्वे येथील आंतरराष्ट्रीय विमानतळापर्यंत वाढवण्यास मान्यता दिली आहे. पहिला टप्पा, पेंढार ते तळोजा एम.आय.डी.सी., सुमारे तीन किलोमीटर.',
    'Line 2 is to run from Khandeshwar to Taloja MIDC, joining the airport line at its southern end.':
      'मार्गिका २ खांदेश्वरहून तळोजा एम.आय.डी.सी.पर्यंत धावणार आहे, जिथे ती विमानतळ मार्गिकेला मिळते.',
  },
});

/** Everything that is only so in Navi Mumbai: see cities/README.md */
export default {
  ...plainCity({ ...measures, look: LOOK, metro: METRO, sights: SIGHTS, hasAirport: true }),
  title: 'Navi Mumbai in 3D',
  titleInScript: 'नवी मुंबई मेट्रो',
  languages: [
    ['en', 'English', 'A'],
    ['mr', 'मराठी', 'म'],
    ['hi', 'हिन्दी', 'अ'],
  ],
  script: { family: 'Devanagari', letter: 'अ' },
  words,
  // places to search for, where neither the map nor the tour has their name in that language
  places: {
    hi: {
      'CBD Belapur': 'सी.बी.डी. बेलापुर',
      Vashi: 'वाशी',
      Nerul: 'नेरुल',
      Kharghar: 'खारघर',
      Seawoods: 'सीवुड्स',
      Airoli: 'ऐरोली',
      Ghansoli: 'घनसोली',
      Turbhe: 'तुर्भे',
      Sanpada: 'सानपाडा',
      Ulwe: 'उल्वे',
      Kamothe: 'कामोठे',
      Panvel: 'पनवेल',
      'Kopar Khairane': 'कोपर खैरणे',
      'Central Park, Kharghar': 'सेंट्रल पार्क, खारघर',
      'Wonders Park': 'वंडर्स पार्क',
      'Rock Garden': 'रॉक गार्डन',
      'Jewel of Navi Mumbai': 'ज्वेल ऑफ नवी मुंबई',
      'Sagar Vihar Garden': 'सागर विहार उद्यान',
      'Dr. DY Patil Sports Stadium': 'डॉ. डी. वाय. पाटील स्पोर्ट्स स्टेडियम',
      'Belapur Fort': 'बेलापुर किला',
      'ISKCON Temple Kharghar': 'इस्कॉन मंदिर खारघर',
      'Balaji Temple Nerul': 'बालाजी मंदिर नेरुल',
      'Pandavkada Falls': 'पांडवकड़ा जलप्रपात',
      'Navi Mumbai International Airport': 'नवी मुंबई अंतर्राष्ट्रीय हवाई अड्डा',
      'Thane Creek Flamingo Sanctuary': 'ठाणे क्रीक फ्लेमिंगो अभयारण्य',
      'Parsik Hill': 'पारसिक हिल',
    },
    mr: {
      'CBD Belapur': 'सी.बी.डी. बेलापूर',
      Vashi: 'वाशी',
      Nerul: 'नेरूळ',
      Kharghar: 'खारघर',
      Seawoods: 'सीवूड्स',
      Airoli: 'ऐरोली',
      Ghansoli: 'घणसोली',
      Turbhe: 'तुर्भे',
      Sanpada: 'सानपाडा',
      Ulwe: 'उल्वे',
      Kamothe: 'कामोठे',
      Panvel: 'पनवेल',
      'Kopar Khairane': 'कोपर खैरणे',
      'Central Park, Kharghar': 'सेंट्रल पार्क, खारघर',
      'Wonders Park': 'वंडर्स पार्क',
      'Rock Garden': 'रॉक गार्डन',
      'Jewel of Navi Mumbai': 'ज्वेल ऑफ नवी मुंबई',
      'Sagar Vihar Garden': 'सागर विहार उद्यान',
      'Dr. DY Patil Sports Stadium': 'डॉ. डी. वाय. पाटील स्पोर्ट्स स्टेडियम',
      'Belapur Fort': 'बेलापूर किल्ला',
      'ISKCON Temple Kharghar': 'इस्कॉन मंदिर खारघर',
      'Balaji Temple Nerul': 'बालाजी मंदिर नेरूळ',
      'Pandavkada Falls': 'पांडवकडा धबधबा',
      'Navi Mumbai International Airport': 'नवी मुंबई आंतरराष्ट्रीय विमानतळ',
      'Thane Creek Flamingo Sanctuary': 'ठाणे खाडी फ्लेमिंगो अभयारण्य',
      'Parsik Hill': 'पारसिक टेकडी',
      'Nerul Lake': 'नेरूळ तलाव',
    },
  },
  // where the map has another name for a station (open and future)
  stations: {
    mr: {
      PEND: 'पेंढार',
      PETH: 'पेठपाडा',
      CENT: 'सेंट्रल पार्क',
      KHAR: 'खारघर गाव',
      KEND: 'केंद्रीय विहार',
      UTSA: 'उत्सव चौक',
      BELP: 'बेलपाडा',
      RBIC: 'आर.बी.आय. कॉलनी',
      CBDB: 'सी.बी.डी. बेलापूर',
      Panchanand: 'पंचानंद',
      'Sector 34': 'सेक्टर ३४',
      'Taloja MIDC': 'तळोजा एम.आय.डी.सी.',
      Khandeshwar: 'खांदेश्वर',
      'Navi Mumbai International Airport': 'नवी मुंबई आंतरराष्ट्रीय विमानतळ',
    },
    hi: {
      Panchanand: 'पंचानंद',
      'Sector 34': 'सेक्टर ३४',
      'Taloja MIDC': 'तलोजा एम.आई.डी.सी.',
      Khandeshwar: 'खांदेश्वर',
      'Navi Mumbai International Airport': 'नवी मुंबई अंतरराष्ट्रीय हवाई अड्डा',
    },
  },
  look: LOOK,
  metro: METRO,
  sights: SIGHTS,
  busStop: { roof: '#1c4f9c', frame: '#a3a7a8', poster: '#e8dcbf' },
  hasAirport: true,
  credits: [
    'Metro line, stations and exits: OpenStreetMap. Line 1 of the Navi Mumbai Metro opened on 17 November 2023, 11 stations, CIDCO and Maha Metro.',
    'Fares ₹10 to ₹30 and the times are the published ones; the rest of the day is approximate.',
    'Map data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), through Overture Maps Foundation,',
    'including Google Open Buildings (CC BY 4.0) and Microsoft building footprints, under ODbL.',
    'Building heights: World Settlement Footprint 3D by DLR (CC BY 4.0).',
    'Green areas from afar: [Sentinel-2 cloudless](https://s2maps.eu) by EOX IT Services GmbH',
    '(contains modified Copernicus Sentinel data), CC BY 4.0.',
    'Fonts: Anek by Ek Type. 3D: three.js.',
  ],
};
