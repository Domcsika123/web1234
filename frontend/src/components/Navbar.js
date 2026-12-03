import { useState, useEffect, useRef, useId } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight, ChevronDown, LayoutGrid, Mail, Phone } from 'lucide-react';
import { AuraCodeLockup } from './AuraCodeLogo';
import { Magnetic } from './fx';
import { useLang } from '../i18n/LangContext';
import { SERVICE_SLUGS } from '../i18n/services';
import { SERVICE_ICONS } from './service/serviceIcons';

const FlagHungary = () => (
  <svg viewBox="0 0 24 16" className="h-3.5 w-5 rounded-[2px]" aria-hidden="true">
    <rect width="24" height="16" fill="#ffffff" />
    <rect width="24" height="5.33" y="0" fill="#CE2939" />
    <rect width="24" height="5.33" y="10.67" fill="#477050" />
  </svg>
);

const FlagUK = () => (
  <svg viewBox="0 0 24 16" className="h-3.5 w-5 rounded-[2px]" aria-hidden="true">
    <rect width="24" height="16" fill="#012169" />
    <path d="M0 0l10 6.5M24 0l-10 6.5M0 16l10-6.5M24 16l-10-6.5" stroke="#ffffff" strokeWidth="3" />
    <path d="M0 0l10 6.5M24 0l-10 6.5M0 16l10-6.5M24 16l-10-6.5" stroke="#C8102E" strokeWidth="1.4" />
    <rect x="10" width="4" height="16" fill="#ffffff" />
    <rect y="6" width="24" height="4" fill="#ffffff" />
    <rect x="10.8" width="2.4" height="16" fill="#C8102E" />
    <rect y="6.8" width="24" height="2.4" fill="#C8102E" />
  </svg>
);

const FlagGermany = () => (
  <svg viewBox="0 0 24 16" className="h-3.5 w-5 rounded-[2px]" aria-hidden="true">
    <rect width="24" height="5.33" y="0" fill="#000000" />
    <rect width="24" height="5.34" y="5.33" fill="#DD0000" />
    <rect width="24" height="5.33" y="10.67" fill="#FFCE00" />
  </svg>
);

const LanguageSwitcher = ({ lang, setLang, content, compact = false }) => {
  const options = [
    { key: 'hu', label: 'HU', title: content.langHu, Flag: FlagHungary },
    { key: 'en', label: 'EN', title: content.langEn, Flag: FlagUK },
    { key: 'de', label: 'DE', title: content.langDe, Flag: FlagGermany },
  ];

  return (
    <div
      className="relative inline-flex items-center gap-1 rounded-full border border-line bg-canvas/40 p-1"
      aria-label={content.languageLabel}
      role="group"
    >
      {options.map((option) => {
        const isActive = lang === option.key;
        return (
          <button
            key={option.key}
            type="button"
            onClick={() => setLang(option.key)}
            className={`relative inline-flex items-center gap-2 rounded-full px-2 xl:px-2.5 py-1.5 text-xs font-semibold transition-colors ${isActive ? 'text-canvas' : 'text-fg-2 hover:text-fg'}`}
            title={option.title}
            aria-label={`${option.label} – ${option.title}`}
            aria-pressed={isActive}
            data-testid={`lang-switch-${option.key}`}
          >
            {isActive && (
              <motion.span
                layoutId={compact ? 'lang-pill-mobile' : 'lang-pill'}
                className="absolute inset-0 rounded-full bg-tone"
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              />
            )}
            <span className="relative"><option.Flag /></span>
            {/* Desktop: labels only from xl, so five menu items fit at lg */}
            {!compact && <span className="relative hidden xl:inline">{option.label}</span>}
          </button>
        );
      })}
    </div>
  );
};

const useActiveSection = (ids, enabled) => {
  const [active, setActive] = useState(null);
  useEffect(() => {
    if (!enabled) {
      setActive(null);
      return undefined;
    }
    const onScroll = () => {
      const probe = window.innerHeight * 0.35;
      let current = null;
      ids.forEach((id) => {
        const el = document.getElementById(id);
        if (!el) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probe && rect.bottom > probe) current = id;
      });
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [ids, enabled]);
  return active;
};

const SERVICE_PATHS = ['/szolgaltatasok', ...SERVICE_SLUGS.map((s) => `/${s}`)];

// "/" -> "home", "#process" -> "process", "/gyik" -> "gyik"
const linkId = (href) => (href === '/' ? 'home' : href.replace(/^[#/]/, ''));

/* Desktop "Szolgáltatások" disclosure menu.
   Opens on hover (fine pointers) or click; ArrowDown moves into the panel,
   Escape closes and returns focus to the trigger. */
const ServicesMenu = ({ label, isActive, onNavigate }) => {
  const { svc, copy } = useLang();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const wrapRef = useRef(null);
  const triggerRef = useRef(null);
  const closeTimer = useRef(null);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e) => {
      if (!wrapRef.current?.contains(e.target)) setOpen(false);
    };
    document.addEventListener('pointerdown', onDown);
    return () => document.removeEventListener('pointerdown', onDown);
  }, [open]);

  const focusItem = (index) => {
    const items = wrapRef.current?.querySelectorAll('[data-menu-item]');
    if (!items?.length) return;
    items[(index + items.length) % items.length].focus();
  };

  const onKeyDown = (e) => {
    const items = Array.from(wrapRef.current?.querySelectorAll('[data-menu-item]') || []);
    const index = items.indexOf(document.activeElement);
    if (e.key === 'Escape' && open) {
      setOpen(false);
      triggerRef.current?.focus();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (!open) {
        setOpen(true);
        requestAnimationFrame(() => focusItem(0));
      } else focusItem(index + 1);
    } else if (e.key === 'ArrowUp' && open) {
      e.preventDefault();
      focusItem(index <= 0 ? items.length - 1 : index - 1);
    }
  };

  const hoverOpen = () => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    clearTimeout(closeTimer.current);
    setOpen(true);
  };
  const hoverClose = () => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    closeTimer.current = setTimeout(() => setOpen(false), 140);
  };

  return (
    <div
      ref={wrapRef}
      className="relative"
      onMouseEnter={hoverOpen}
      onMouseLeave={hoverClose}
      onKeyDown={onKeyDown}
      onBlur={(e) => {
        if (!wrapRef.current?.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
        className={`relative flex items-center gap-1.5 rounded-full px-3 xl:px-4 py-2 text-sm font-medium transition-colors duration-200 hover:text-accent ${isActive ? 'text-accent' : open ? 'text-fg' : 'text-fg-2'}`}
        data-testid="nav-services-trigger"
      >
        {(open || isActive) && (
          <span className="absolute inset-0 rounded-full border border-tone/30 bg-tone/10" aria-hidden="true" />
        )}
        <span className="relative">{label}</span>
        <ChevronDown className={`relative h-3.5 w-3.5 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            id={panelId}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
            className="absolute left-1/2 top-full z-50 w-[600px] -translate-x-1/2 pt-3"
            data-testid="nav-services-panel"
          >
            <div className="rounded-2xl border border-line bg-primary-dark/95 p-3 shadow-lg shadow-primary-dark/30 backdrop-blur-xl">
              <ul className="grid grid-cols-2 gap-1">
                {SERVICE_SLUGS.map((slug) => {
                  const item = svc.items[slug];
                  const Icon = SERVICE_ICONS[slug];
                  const current = pathname === `/${slug}`;
                  return (
                    <li key={slug}>
                      <Link
                        to={`/${slug}`}
                        data-menu-item
                        aria-current={current ? 'page' : undefined}
                        onClick={onNavigate}
                        className={`group flex gap-3 rounded-xl p-3 transition-colors hover:bg-tone/10 focus-visible:bg-tone/10 focus-visible:outline-none ${current ? 'bg-tone/10' : ''}`}
                      >
                        <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-tone/10">
                          <Icon className="h-5 w-5 text-tone" strokeWidth={2} />
                        </span>
                        <span>
                          <span className={`block text-sm font-semibold ${current ? 'text-accent' : 'text-fg group-hover:text-accent'}`}>
                            {item.name}
                          </span>
                          <span className="mt-0.5 block text-xs leading-snug text-fg-3">{item.short}</span>
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <Link
                to="/szolgaltatasok"
                data-menu-item
                aria-current={pathname === '/szolgaltatasok' ? 'page' : undefined}
                onClick={onNavigate}
                className="mt-2 flex items-center justify-between gap-3 rounded-xl border-t border-line px-3 pb-2 pt-4 text-sm transition-colors hover:text-accent focus-visible:text-accent focus-visible:outline-none"
              >
                <span className="flex items-center gap-2 font-semibold text-fg">
                  <LayoutGrid className="h-4 w-4 text-tone" aria-hidden="true" />
                  {copy.navbar.servicesAll}
                </span>
                <span className="flex items-center gap-1.5 text-xs text-fg-3">
                  {copy.navbar.servicesAllDesc}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const Navbar = () => {
  const { lang, setLang, copy, svc } = useLang();
  const content = copy.navbar;
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [hovered, setHovered] = useState(null);
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  const mobileServicesId = useId();

  // Links are either #sections of the home page or separate pages (e.g. /gyik).
  const [sectionIds] = useState(() =>
    content.links.filter((l) => l.href.startsWith('#')).map((l) => l.href.slice(1))
  );
  const scrolledSection = useActiveSection(sectionIds, isHome);
  // On the home page "Főoldal" is current unless a menu section is in view
  const activeSection = isHome ? scrolledSection ?? 'home' : pathname.slice(1);
  const servicesActive = SERVICE_PATHS.includes(pathname);
  const homeLink = content.links.find((l) => l.href === '/');
  const otherLinks = content.links.filter((l) => l.href !== '/');
  const desktopOtherLinks = otherLinks;

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : '';
  }, [isMobileMenuOpen]);

  // Close the mobile menu after any navigation
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setMobileServicesOpen(false);
  }, [pathname]);

  const goTo = (href) => {
    const isMobile = window.innerWidth < 1024;
    setIsMobileMenuOpen(false);
    const delay = isMobile ? 350 : 0;
    if (href === '/' && isHome) {
      setTimeout(() => window.scrollTo({ top: 0, behavior: isMobile ? 'instant' : 'smooth' }), delay);
      return;
    }
    // Separate page, or a home section while on another page: route there
    // (the layout scrolls to the #hash after the home page renders).
    if (href.startsWith('/') || !isHome) {
      const to = href.startsWith('/') ? href : `/${href}`;
      if (to !== pathname) setTimeout(() => navigate(to), delay);
      return;
    }
    setTimeout(() => {
      const element = document.querySelector(href);
      if (element) {
        const top = element.getBoundingClientRect().top + window.scrollY - 24;
        window.scrollTo({ top, behavior: isMobile ? 'instant' : 'smooth' });
      }
    }, delay);
  };

  const highlight = hovered ?? activeSection;

  const renderMobileLink = (link, position) => {
    const id = linkId(link.href);
    const isCurrent = !link.href.startsWith('#') && activeSection === id;
    return (
      <motion.a
        key={link.key}
        href={link.href.startsWith('#') ? `/${link.href}` : link.href}
        onClick={(e) => {
          e.preventDefault();
          goTo(link.href);
        }}
        aria-current={isCurrent ? 'page' : undefined}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 + position * 0.07, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="group flex items-baseline gap-4 border-b border-line py-4 text-left"
        data-testid={`mobile-nav-link-${link.key}`}
      >
        <span className="font-mono text-xs text-tone/60">{String(position + 1).padStart(2, '0')}</span>
        <span
          className={`text-4xl font-bold transition-colors group-active:text-tone ${isCurrent ? 'text-accent' : 'text-fg'}`}
          style={{ fontFamily: 'Outfit, sans-serif' }}
        >
          {link.name}
        </span>
      </motion.a>
    );
  };

  const renderDesktopLink = (link) => {
    const id = linkId(link.href);
    const isHi = highlight === id;
    const isCurrent = activeSection === id;
    return (
      <a
        key={link.key}
        href={link.href.startsWith('#') ? `/${link.href}` : link.href}
        onClick={(e) => {
          e.preventDefault();
          goTo(link.href);
        }}
        onMouseEnter={() => setHovered(id)}
        aria-current={!link.href.startsWith('#') && isCurrent ? 'page' : undefined}
        className={`relative rounded-full px-3 xl:px-4 py-2 text-sm font-medium transition-colors duration-200 hover:text-accent ${isCurrent ? 'text-accent' : isHi ? 'text-fg' : 'text-fg-2'}`}
        data-testid={`nav-link-${link.key}`}
      >
        {isHi && (
          <motion.span
            layoutId="nav-pill"
            className="absolute inset-0 rounded-full border border-tone/30 bg-tone/10"
            transition={{ type: 'spring', stiffness: 380, damping: 32 }}
          />
        )}
        <span className="relative">{link.name}</span>
        <span
          aria-hidden="true"
          className={`absolute left-1/2 bottom-[3px] h-1 w-1 -translate-x-1/2 rounded-full bg-accent transition-[opacity,transform] duration-300 ${isCurrent ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`}
        />
      </a>
    );
  };

  return (
    <>
      {/* Enters with the hero choreography (CSS, see .hero-in--nav in fx.css) */}
      <nav
        className="hero-in hero-in--nav fixed top-0 left-0 right-0 z-50 px-4 pt-3 lg:pt-4"
        data-testid="navbar"
      >
        <div
          className={`mx-auto flex items-center justify-between rounded-2xl border transition-[max-width,height,padding,background-color,border-color,box-shadow] duration-500 ${
            isScrolled
              ? 'max-w-6xl h-16 px-4 lg:px-5 border-line bg-primary-dark/95 backdrop-blur-xl shadow-lg shadow-primary-dark/20'
              : 'max-w-7xl h-20 px-2 lg:px-4 xl:px-8 border-transparent bg-transparent'
          }`}
        >
          <Link
            to="/"
            onClick={(e) => {
              if (!isHome) return;
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex flex-shrink-0 items-center gap-2.5"
            aria-label="AuraCode"
            data-testid="navbar-logo"
          >
            {/* Shrinks with transform instead of animating height */}
            <AuraCodeLockup className={`h-11 w-auto origin-left transition-transform duration-500 ${isScrolled ? 'scale-[0.82]' : 'scale-100'}`} />
          </Link>

          <div
            className="hidden lg:flex items-center gap-1 rounded-full border border-line bg-fg/[0.03] p-1"
            onMouseLeave={() => setHovered(null)}
          >
            {homeLink && renderDesktopLink(homeLink)}
            <ServicesMenu label={content.servicesLabel} isActive={servicesActive} />
            {desktopOtherLinks.map(renderDesktopLink)}
          </div>

          <div className="hidden lg:flex items-center gap-2 xl:gap-3">
            <LanguageSwitcher lang={lang} setLang={setLang} content={content} />
            <Magnetic strength={0.2}>
              <Link
                to="/kapcsolat"
                className="btn-primary !py-2.5 !px-4 xl:!px-5 text-sm whitespace-nowrap flex items-center gap-2 group"
                data-testid="navbar-cta"
              >
                {content.cta}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </Magnetic>
          </div>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden relative z-[60] flex h-11 w-11 flex-col items-center justify-center gap-[5px] rounded-xl border border-line bg-primary-dark/90 text-fg backdrop-blur"
            aria-label={content.menuLabel}
            aria-expanded={isMobileMenuOpen}
            data-testid="mobile-menu-toggle"
          >
            <motion.span
              animate={isMobileMenuOpen ? { rotate: -45, y: 7 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="block w-5 h-[2px] bg-fg rounded-full origin-center"
            />
            <motion.span
              animate={isMobileMenuOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.2, ease: 'easeInOut' }}
              className="block w-5 h-[2px] bg-fg rounded-full"
            />
            <motion.span
              animate={isMobileMenuOpen ? { rotate: 45, y: -7 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="block w-5 h-[2px] bg-fg rounded-full origin-center"
            />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ clipPath: 'circle(0% at calc(100% - 44px) 44px)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 44px) 44px)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 44px) 44px)' }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            className="theme-dark fixed inset-0 z-40 flex flex-col overflow-y-auto bg-canvas px-6 pt-28 pb-10 lg:hidden"
            data-testid="mobile-menu"
          >
            <div className="absolute inset-0 grid-bg opacity-40" />
            <nav className="relative flex flex-col">
              {homeLink && renderMobileLink(homeLink, 0)}

              {/* Szolgáltatások accordion */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.32, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="border-b border-line"
              >
                <button
                  type="button"
                  onClick={() => setMobileServicesOpen((v) => !v)}
                  aria-expanded={mobileServicesOpen}
                  aria-controls={mobileServicesId}
                  className="group flex w-full items-baseline gap-4 py-4 text-left"
                  data-testid="mobile-nav-services"
                >
                  <span className="font-mono text-xs text-tone/60">{homeLink ? '02' : '01'}</span>
                  <span
                    className={`text-4xl font-bold transition-colors group-active:text-tone ${servicesActive ? 'text-accent' : 'text-fg'}`}
                    style={{ fontFamily: 'Outfit, sans-serif' }}
                  >
                    {content.servicesLabel}
                  </span>
                  <ChevronDown
                    className={`ml-auto h-6 w-6 self-center text-fg-2 transition-transform duration-300 ${mobileServicesOpen ? 'rotate-180' : ''}`}
                    aria-hidden="true"
                  />
                </button>
                <AnimatePresence initial={false}>
                  {mobileServicesOpen && (
                    <motion.ul
                      id={mobileServicesId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
                      className="overflow-hidden"
                    >
                      {[...SERVICE_SLUGS, 'szolgaltatasok'].map((slug) => {
                        const isAll = slug === 'szolgaltatasok';
                        const Icon = isAll ? LayoutGrid : SERVICE_ICONS[slug];
                        const current = pathname === `/${slug}`;
                        return (
                          <li key={slug}>
                            <Link
                              to={`/${slug}`}
                              aria-current={current ? 'page' : undefined}
                              className={`flex items-center gap-3 py-3 pl-8 text-lg font-medium ${current ? 'text-accent' : 'text-fg-2'}`}
                            >
                              <Icon className="h-5 w-5 text-tone" aria-hidden="true" />
                              {isAll ? content.servicesAll : svc.items[slug].name}
                            </Link>
                          </li>
                        );
                      })}
                    </motion.ul>
                  )}
                </AnimatePresence>
              </motion.div>

              {otherLinks.map((link, i) => renderMobileLink(link, i + (homeLink ? 2 : 1)))}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="relative mt-auto flex flex-col gap-5 pt-10"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-fg-2">{content.languageLabel}</span>
                <LanguageSwitcher lang={lang} setLang={setLang} content={content} compact />
              </div>
              <div className="flex flex-col gap-2 text-sm text-fg-2">
                <a href="mailto:info@auracode.hu" className="flex items-center gap-2"><Mail className="h-4 w-4 text-tone" />info@auracode.hu</a>
                <a href="tel:+36306489678" className="flex items-center gap-2"><Phone className="h-4 w-4 text-tone" />+36 30 648 9678</a>
              </div>
              <Link
                to="/kapcsolat"
                className="btn-primary text-lg w-full flex items-center justify-center gap-2"
                data-testid="mobile-cta"
              >
                {content.cta}
                <ArrowRight className="h-5 w-5" />
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
