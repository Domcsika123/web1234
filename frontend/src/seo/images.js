// Site photos. Every slot below is empty (null) until real photos arrive;
// a component with an empty slot simply renders without the picture.
//
// To add a photo: put `<name>.webp` (full size) and `<name>-800.webp`
// (800 px wide) into frontend/public/images/, then fill the slot, e.g.
//   hirdeteskezeles: photo('kartya-hirdeteskezeles', 1200, 800),
const photo = (name, width, height) => ({
  src: `/images/${name}.webp`,
  srcSet: `/images/${name}-800.webp 800w, /images/${name}.webp ${width}w`,
  width,
  height,
});
export { photo };

// Service subpages: hero background (16:9), "kinek szól" (4:3) and the two
// wide "mit kapsz" cells (4:3). heroVideo: optional background video.
const emptyService = (slug) => ({
  hero: null,
  heroVideo: null,
  audience: null,
  deliverables: [],
  og: `/images/og/${slug}.jpg`,
});

export const SERVICE_IMAGES = {
  'weboldal-keszites': emptyService('weboldal-keszites'),
  hirdeteskezeles: emptyService('hirdeteskezeles'),
  automatizacio: emptyService('automatizacio'),
  'egyedi-szoftver-crm': emptyService('egyedi-szoftver-crm'),
};

// Top image of the service cards ("Szolgáltatásaink", 3:2)
export const SERVICE_CARD_IMAGES = {
  'weboldal-keszites': null,
  hirdeteskezeles: null,
  automatizacio: null,
  'egyedi-szoftver-crm': null,
};

// "Szemléletünk" goal panel, one picture per tab (4:3):
// [Több megkeresés, Hatékonyabb értékesítés, Kevesebb adminisztráció]
export const GOAL_IMAGES = [null, null, null];

// Closing call-to-action panel background (16:9)
export const CTA_IMAGE = null;
