import { getConsent, onConsentChange } from './consent';

/* PostHog, driven only by the consent module (src/consent/consent.js).

   Without a "yes" nothing is loaded: posthog-js is a separate chunk that is
   fetched and initialised only once analytics is allowed, so a visitor who
   hasn't decided (or said no) gets no PostHog request, cookie or storage key.
   The init options are still the safe defaults (opted out, memory only, no
   recording); consent then switches persistence, capturing and recording on.
   Revoking turns all three off and wipes PostHog's cookies and keys. */
const POSTHOG_KEY = 'phc_xAvL2Iq4tFmANRE7kzbKwaSqp1HJjN7x48s3vr0CMjs';
const POSTHOG_HOST = 'https://us.i.posthog.com';

let loading = null;
let posthog = null;
let active = false;

const load = () => {
  loading =
    loading ||
    import('posthog-js').then(({ default: ph }) => {
      ph.init(POSTHOG_KEY, {
        api_host: POSTHOG_HOST,
        person_profiles: 'identified_only',
        capture_pageview: 'history_change',
        opt_out_capturing_by_default: true,
        persistence: 'memory',
        disable_session_recording: true,
        session_recording: {
          maskAllInputs: true, // form field contents never end up in a recording
          recordCrossOriginIframes: true,
        },
      });
      posthog = ph;
      return ph;
    });
  return loading;
};

// PostHog's own cookies and keys: ph_<key>_posthog, __ph_opt_in_out_<key>, …
const isPosthogKey = (name) => /(^|__)ph_/.test(name);

const clearPosthogStorage = () => {
  const host = window.location.hostname;
  const parts = host.split('.');
  const domains = ['', host, `.${host}`];
  for (let i = 1; i < parts.length - 1; i += 1) domains.push(`.${parts.slice(i).join('.')}`);
  document.cookie
    .split(';')
    .map((c) => c.split('=')[0].trim())
    .filter(isPosthogKey)
    .forEach((name) => {
      domains.forEach((d) => {
        document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${d ? `; domain=${d}` : ''}`;
      });
    });
  [window.localStorage, window.sessionStorage].forEach((store) => {
    try {
      Object.keys(store).filter(isPosthogKey).forEach((k) => store.removeItem(k));
    } catch {
      /* storage blocked */
    }
  });
};

const grant = async () => {
  const ph = await load();
  if (!getConsent()?.analytics || active) return; // changed while loading
  ph.set_config({ persistence: 'localStorage+cookie' });
  ph.opt_in_capturing();
  ph.startSessionRecording();
  ph.capture('$pageview');
  active = true;
};

const revoke = () => {
  if (posthog && active) {
    posthog.opt_out_capturing();
    posthog.stopSessionRecording();
    posthog.reset();
    posthog.set_config({ persistence: 'memory' });
  }
  active = false;
  clearPosthogStorage();
};

const apply = (consent) => (consent?.analytics ? grant() : revoke());

// Called once at startup (src/index.js)
export const startAnalytics = () => {
  apply(getConsent());
  onConsentChange(apply);
};
