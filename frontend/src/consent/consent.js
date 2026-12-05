import { useEffect, useState } from 'react';

/* The visitor's cookie/analytics decision – the one place it is read and
   written. Stored in localStorage as { v, analytics, date }. A stored value
   with another version counts as "no decision", so the banner asks again
   once the categories change (bump CONSENT_VERSION then). */
export const CONSENT_KEY = 'auracode-consent';
export const CONSENT_VERSION = 1;

const changeListeners = new Set();
const openListeners = new Set();

export const getConsent = () => {
  try {
    const stored = JSON.parse(window.localStorage.getItem(CONSENT_KEY));
    return stored && stored.v === CONSENT_VERSION && typeof stored.analytics === 'boolean' ? stored : null;
  } catch {
    return null;
  }
};

export const setConsent = ({ analytics }) => {
  const consent = { v: CONSENT_VERSION, analytics: Boolean(analytics), date: new Date().toISOString() };
  try {
    window.localStorage.setItem(CONSENT_KEY, JSON.stringify(consent));
  } catch {
    /* private mode: the choice holds for this page view only */
  }
  changeListeners.forEach((fn) => fn(consent));
  return consent;
};

// fn(consent) runs after every setConsent; returns an unsubscribe function
export const onConsentChange = (fn) => {
  changeListeners.add(fn);
  return () => changeListeners.delete(fn);
};

// The footer's "Süti-beállítások" link reopens the banner's settings view
export const openConsentSettings = () => openListeners.forEach((fn) => fn());
export const onOpenConsentSettings = (fn) => {
  openListeners.add(fn);
  return () => openListeners.delete(fn);
};

export const useConsent = () => {
  const [consent, setState] = useState(getConsent);
  useEffect(() => onConsentChange(setState), []);
  return consent;
};
