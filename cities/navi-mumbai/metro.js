/* What the trip planner and the drawing of the line need to know about the metro of Navi Mumbai, besides public/data/navi-mumbai/net.json */

// as reported on 1 December 2026: CIDCO's budget speech of 2026-27 confirms the NMIA extension and Line 2
const NEWS = {
  line1a:
    'CIDCO has approved the extension of Line 1 from Pendhar to the international airport at Ulwe. The first stage, Pendhar to Taloja MIDC, is about three kilometres.',
  line2: 'Line 2 is to run from Khandeshwar to Taloja MIDC, joining the airport line at its southern end.',
};
const CIDCO = ['CIDCO budget 2026-27', 'https://cidco.maharashtra.gov.in/'];
const SOURCES = {
  line1a: [CIDCO, ['Navi Mumbai Metro', 'https://en.wikipedia.org/wiki/Navi_Mumbai_Metro']],
  line2: [CIDCO],
};

export const METRO = {
  lineNames: { N1: 'Line 1', N1A: 'Line 1A', N2: 'Line 2' },
  lineLetters: { N1: '1', N1A: '1A', N2: '2' },
  trackLetters: {},
  fronts: { N1: ['round', 0] },
  quickPicks: ['CBDB', 'PEND', 'CENT'],
  wellKnown: ['CBDB', 'PEND', 'CENT', 'UTSA', 'PETH', 'BELP', 'KHAR', 'RBIC'],
  popular: ['CBDB', 'PEND', 'CENT', 'UTSA', 'PETH', 'BELP'],
  sample: { from: 'CBD Belapur', to: 'Pendhar', text: 'CBD Belapur to Pendhar, door to door' },
  middle: { x: 4700, z: -1600 },
  named: ['CBDB', 'PEND', 'CENT', 'UTSA', 'PETH', 'BELP', 'KHAR', 'KEND'],
  namedWhenLarge: ['CBDB', 'PEND', 'CENT', 'UTSA', 'PETH', 'BELP', 'KHAR', 'KEND', 'RBIC'],
  cardDiscount: { busy: 0, quiet: 0 },
  openNote: '{n} stations are open.',
  future: { years: [0, 2029, 2031], news: NEWS, sources: SOURCES },
};
