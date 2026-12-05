// Generated illustrations (Sume, openai/gpt-image-2.6), optimised to WebP by
// scripts/optimize-images.mjs. Raw sources live in assets-src/ (gitignored).
const img = (name, width, height) => ({
  src: `/images/${name}.webp`,
  srcSet: `/images/${name}-800.webp 800w, /images/${name}.webp ${width}w`,
  width,
  height,
});

const hero = (name) => img(name, 1600, 900); // 16:9, 2K source
const cell = (name) => img(name, 1024, 768); // 4:3, 1K source

export const SERVICE_IMAGES = {
  'weboldal-keszites': {
    hero: hero('weboldal-keszites-hero'),
    // Hero background video (1280×720, 6 s loop). poster = first frame (shown
    // while loading), still = a frame with the devices (reduced motion).
    heroVideo: {
      src: '/videos/aura-uj-hero-bg.mp4',
      poster: '/images/weboldal-keszites-hero-video-poster.webp',
      // phones: the same clip cropped to the devices (4:3, 720 px), backdrop
      // lifted to the hero teal so the soft mask leaves no colour step
      mobileSrc: '/videos/aura-uj-hero-mobile.mp4',
      mobilePoster: '/images/aura-uj-hero-mobile-poster.webp',
      still: img('weboldal-keszites-hero-video-still', 1280, 720),
    },
    audience: cell('kinek-weboldal'),
    // "Mit kapsz" bento: the two wide cells (first and last deliverable)
    deliverables: [cell('mitkapsz-weboldal-design'), cell('mitkapsz-weboldal-elesites')],
    og: '/images/og/weboldal-keszites.jpg',
  },
  hirdeteskezeles: {
    hero: hero('hirdeteskezeles-hero'),
    audience: cell('kinek-hirdetes'),
    deliverables: [cell('mitkapsz-hirdetes-strategia'), cell('mitkapsz-hirdetes-riport')],
    og: '/images/og/hirdeteskezeles.jpg',
  },
  automatizacio: {
    hero: hero('automatizacio-hero'),
    audience: cell('kinek-automatizacio'),
    deliverables: [cell('mitkapsz-automatizacio-folyamat'), cell('mitkapsz-automatizacio-betanitas')],
    og: '/images/og/automatizacio.jpg',
  },
  'egyedi-szoftver-crm': {
    hero: hero('egyedi-szoftver-crm-hero'),
    audience: cell('kinek-crm'),
    deliverables: [cell('mitkapsz-crm-rendszer'), cell('mitkapsz-crm-tamogatas')],
    og: '/images/og/egyedi-szoftver-crm.jpg',
  },
};

// Closing call-to-action panel background (shared by every service page)
export const CTA_IMAGE = hero('cta-hatter');

// Transparent 3D objects floating in the home hero (parallax layers)
export const HERO_LAYERS = {
  hexagons: img('reteg-hatszogek', 1024, 1024),
  orb: img('reteg-gomb', 1024, 1024),
};

// Website problem block, scene 1: generated screenshots of a made-up salon
// site, before (outdated) and after (modern), desktop 16:9 and phone 9:16.
/* Home "Szolgáltatásaink": transparent device mockups, one per service
   (16:9, 1600 + 800 px WebP with alpha). alt: what the mockup shows. */
export const SERVICE_SHOWCASE = {
  'weboldal-keszites': { ...img('services/weboldal-keszites', 1600, 900), alt: { hu: 'laptop és telefon mockup', en: 'laptop and phone mockup', de: 'Laptop- und Smartphone-Mockup' } },
  hirdeteskezeles: { ...img('services/hirdeteskezeles', 1600, 900), alt: { hu: 'telefon Instagram-hirdetéssel és statisztika-kártyákkal', en: 'phone with an Instagram ad and stats cards', de: 'Smartphone mit Instagram-Anzeige und Statistikkarten' } },
  automatizacio: { ...img('services/automatizacio', 1600, 900), alt: { hu: 'telefon zárolási képernyő automatikus értesítésekkel', en: 'phone lock screen with automated notifications', de: 'Smartphone-Sperrbildschirm mit automatischen Benachrichtigungen' } },
  'egyedi-szoftver-crm': { ...img('services/egyedi-szoftver-crm', 1600, 900), alt: { hu: 'laptop CRM kanban táblával', en: 'laptop with a CRM kanban board', de: 'Laptop mit CRM-Kanban-Board' } },
};

export const MACHINE_IMAGES = {
  desktop: { ugly: img('gep-csunya-desktop', 1044, 652), pretty: img('gep-szep-desktop', 1600, 900) },
  phone: { ugly: img('gep-csunya-mobil', 1152, 2048), pretty: img('gep-szep-mobil', 1152, 2048) },
};
