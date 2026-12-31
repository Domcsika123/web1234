import { Suspense, lazy, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import "@/App.css";
import "@/fx.css";
import "@/blocks.css";
import { LangProvider } from "./i18n/LangContext";
import { SERVICE_SLUGS } from "./i18n/services";
import { HomePage } from "./pages/HomePage";
import { ServicePage } from "./pages/ServicePage";
import { ContactPage, FaqPage, NotFoundPage } from "./pages/OtherPages";
import { LegalPage } from "./pages/LegalPage";
import { ConsentBanner } from "./components/ConsentBanner";

// Template previews are large and rarely visited: load them on demand.
const preview = (name) =>
  lazy(() => import(`./components/previews/${name}`).then((m) => ({ default: m[name] })));
const PREVIEWS = {
  gastro: preview("GastroPreview"),
  fitness: preview("FitnessPreview"),
  law: preview("LawPreview"),
  barber: preview("BarberPreview"),
  wedding: preview("WeddingPreview"),
  beauty: preview("BeautyPreview"),
};

// New page: start at the top. With a #hash (e.g. /#templates from another page),
// scroll to that section once it has rendered.
const ScrollManager = () => {
  const { pathname, hash, key } = useLocation();
  useEffect(() => {
    if (!hash) {
      // 'instant': html has scroll-behavior:smooth, which would otherwise
      // animate the new page up from the old scroll position (a visible jump)
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      return undefined;
    }
    const frame = requestAnimationFrame(() => {
      const el = document.getElementById(hash.slice(1));
      if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 24 });
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname, hash, key]);
  return null;
};

function App() {
  useEffect(() => {
    const remove = () => {
      const badge = document.getElementById("emergent-badge");
      if (badge) badge.remove();
    };
    remove();
    const observer = new MutationObserver(remove);
    observer.observe(document.body, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, []);

  // Tell the inline preloader (public/index.html) the app is on screen.
  // Without the preloader script (e.g. blocked), start the hero entrance directly.
  useEffect(() => {
    if (typeof window.__acAppReady === "function") window.__acAppReady();
    else document.documentElement.setAttribute("data-hero", "go");
  }, []);

  return (
    // reducedMotion="user": with prefers-reduced-motion, Framer skips transform
    // animations and keeps opacity fades.
    <MotionConfig reducedMotion="user">
      <LangProvider>
        <BrowserRouter>
          <ScrollManager />
          {/* first in the DOM so keyboard users reach it early; it is fixed-positioned */}
          <ConsentBanner />
          <Suspense fallback={<div className="bg-canvas min-h-screen" />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              {/* the overview page was removed: the home page lists the services */}
              <Route path="/szolgaltatasok" element={<Navigate to="/#szolgaltatasaink" replace />} />
              {SERVICE_SLUGS.map((slug) => (
                <Route key={slug} path={`/${slug}`} element={<ServicePage slug={slug} />} />
              ))}
              <Route path="/kapcsolat" element={<ContactPage />} />
              <Route path="/gyik" element={<FaqPage />} />
              <Route path="/faq" element={<Navigate to="/gyik" replace />} />
              <Route path="/adatvedelem" element={<LegalPage kind="privacy" />} />
              <Route path="/aszf" element={<LegalPage kind="terms" />} />
              {Object.entries(PREVIEWS).map(([id, Preview]) => (
                <Route
                  key={id}
                  path={`/preview/${id}`}
                  element={
                    <>
                      {/* Demo sites of fictional businesses: keep them out of search */}
                      <title>AuraCode – sablon előnézet</title>
                      <meta name="robots" content="noindex" />
                      <Preview />
                    </>
                  }
                />
              ))}
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </LangProvider>
    </MotionConfig>
  );
}

export default App;
