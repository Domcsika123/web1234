import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import { X } from 'lucide-react';
import { useLang } from '../i18n/LangContext';
import { getConsent, onOpenConsentSettings, setConsent } from '../consent/consent';
import { LegalModal } from './LegalModal';

const focusRing = 'focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent';

const Toggle = ({ id, checked, disabled, onChange, labelledBy, describedBy }) => (
  <button
    id={id}
    type="button"
    role="switch"
    aria-checked={checked}
    aria-disabled={disabled || undefined}
    aria-labelledby={labelledBy}
    aria-describedby={describedBy}
    onClick={disabled ? undefined : () => onChange(!checked)}
    className={`relative inline-flex h-6 w-11 flex-shrink-0 items-center rounded-full transition-colors duration-200 ${focusRing} ${
      checked ? 'bg-accent' : 'bg-fg/25'
    } ${disabled ? 'cursor-not-allowed opacity-60' : ''}`}
  >
    <span
      aria-hidden="true"
      className={`inline-block h-5 w-5 rounded-full bg-white shadow transition-transform duration-200 ${checked ? 'translate-x-[22px]' : 'translate-x-0.5'}`}
    />
  </button>
);

const Row = ({ id, title, text, children }) => (
  <div className="flex items-start gap-4 rounded-xl border border-line p-4">
    <div className="min-w-0 flex-1">
      <p id={`${id}-label`} className="font-semibold text-fg">{title}</p>
      <p id={`${id}-desc`} className="mt-1 text-sm leading-relaxed text-fg-2">{text}</p>
    </div>
    {children}
  </div>
);

/* Cookie / analytics consent card. Shows until the visitor decides; the
   footer's "Süti-beállítások" link reopens it on the settings view. Bottom
   left on wider screens, full width at the bottom on phones; no overlay, the
   page stays usable and focus is not moved when it first appears. Accept and
   Reject are the same size and equally prominent. */
export const ConsentBanner = () => {
  const { copy } = useLang();
  const t = copy.consent;
  const { pathname } = useLocation();
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(() => !getConsent());
  const [view, setView] = useState('main');
  const [analytics, setAnalytics] = useState(false);
  const [legal, setLegal] = useState(false);
  const [decided, setDecided] = useState(() => Boolean(getConsent()));
  const dialogRef = useRef(null);
  const focusOnOpen = useRef(false);

  // footer link: reopen on the settings view, showing the current choice
  useEffect(
    () =>
      onOpenConsentSettings(() => {
        setAnalytics(Boolean(getConsent()?.analytics));
        setView('settings');
        focusOnOpen.current = true;
        setOpen(true);
      }),
    []
  );

  // only when the visitor asked for it (footer link) does focus move in
  useEffect(() => {
    if (open && focusOnOpen.current && dialogRef.current) {
      focusOnOpen.current = false;
      dialogRef.current.focus();
    }
  }, [open, view]);

  const decide = (value) => {
    setConsent({ analytics: value });
    setDecided(true);
    setOpen(false);
    setView('main');
  };
  const close = () => {
    setOpen(false);
    setView('main');
  };
  const onKeyDown = (e) => {
    if (e.key === 'Escape' && decided) close();
  };

  // the template demos are fictional businesses' sites: no banner there
  if (pathname.startsWith('/preview/')) return null;

  return (
    <div className="theme-light" data-no-prerender="">
      <AnimatePresence>
        {open && !legal && (
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-labelledby="consent-title"
            aria-describedby={view === 'main' ? 'consent-text' : undefined}
            tabIndex={-1}
            onKeyDown={onKeyDown}
            initial={reduce ? false : { y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={reduce ? { opacity: 0, transition: { duration: 0 } } : { y: 24, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="fixed inset-x-0 bottom-0 z-[60] max-h-[85vh] overflow-y-auto rounded-t-2xl border border-line bg-surface p-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] text-fg shadow-[0_-12px_40px_-16px_rgb(var(--color-primary-rgb)/0.35)] outline-none sm:inset-x-auto sm:bottom-6 sm:left-6 sm:w-[420px] sm:rounded-2xl sm:p-6 sm:shadow-[0_24px_60px_-20px_rgb(var(--color-primary-rgb)/0.45)]"
            data-testid="consent-banner"
          >
            <div className="flex items-start justify-between gap-4">
              <h2 id="consent-title" className="text-lg font-bold text-fg">{t.title}</h2>
              {decided && (
                <button type="button" onClick={close} aria-label={t.back} className={`-mr-1 -mt-1 rounded p-1 text-fg-3 hover:text-fg ${focusRing}`}>
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              )}
            </div>

            {view === 'main' ? (
              <>
                <p id="consent-text" className="mt-2 text-sm leading-relaxed text-fg-2">
                  {t.text}{' '}
                  <button type="button" onClick={() => setLegal(true)} className={`rounded font-medium text-fg underline underline-offset-2 hover:text-hot ${focusRing}`}>
                    {t.privacy}
                  </button>
                </p>
                <div className="mt-5 grid grid-cols-2 gap-3">
                  <button type="button" onClick={() => decide(true)} className={`btn-primary w-full !px-4 ${focusRing}`} data-testid="consent-accept">
                    {t.accept}
                  </button>
                  <button type="button" onClick={() => decide(false)} className={`btn-dark w-full !px-4 ${focusRing}`} data-testid="consent-reject">
                    {t.reject}
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setAnalytics(Boolean(getConsent()?.analytics));
                    setView('settings');
                  }}
                  className={`mt-3 rounded text-sm font-medium text-fg-2 underline underline-offset-2 hover:text-fg ${focusRing}`}
                  data-testid="consent-settings"
                >
                  {t.settings}
                </button>
              </>
            ) : (
              <>
                <div className="mt-4 flex flex-col gap-3">
                  <Row id="consent-necessary" title={t.necessaryTitle} text={t.necessaryText}>
                    <span className="flex flex-col items-end gap-1.5">
                      <Toggle checked disabled labelledBy="consent-necessary-label" describedBy="consent-necessary-desc" />
                      <span className="text-xs text-fg-3">{t.alwaysOn}</span>
                    </span>
                  </Row>
                  <Row id="consent-analytics" title={t.analyticsTitle} text={t.analyticsText}>
                    <Toggle
                      id="consent-analytics-toggle"
                      checked={analytics}
                      onChange={setAnalytics}
                      labelledBy="consent-analytics-label"
                      describedBy="consent-analytics-desc"
                    />
                  </Row>
                </div>
                <div className="mt-5 flex items-center gap-4">
                  <button type="button" onClick={() => decide(analytics)} className={`btn-primary !px-8 ${focusRing}`} data-testid="consent-save">
                    {t.save}
                  </button>
                  {!decided && (
                    <button type="button" onClick={() => setView('main')} className={`rounded text-sm font-medium text-fg-2 underline underline-offset-2 hover:text-fg ${focusRing}`}>
                      {t.back}
                    </button>
                  )}
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
      {legal && <LegalModal type="privacy" onClose={() => setLegal(false)} />}
    </div>
  );
};
