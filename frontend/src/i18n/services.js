import { servicesHu } from "./services.hu";
import { servicesEn } from "./services.en";
import { servicesDe } from "./services.de";

// URL slugs are Hungarian on purpose (SEO); they are the same in every language.
export const SERVICE_SLUGS = [
    "weboldal-keszites",
    "hirdeteskezeles",
    "automatizacio",
    "egyedi-szoftver-crm",
];

export const services = { hu: servicesHu, en: servicesEn, de: servicesDe };
