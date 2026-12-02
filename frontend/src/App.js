import { useEffect, useMemo, useState } from "react";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import "@/App.css";
import "@/fx.css";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Approach } from "./components/Approach";
import { Stats } from "./components/Stats";
import { Services } from "./components/Services";
import { Templates } from "./components/Templates";
import { Process } from "./components/Process";
import { Pricing } from "./components/Pricing";
import { FAQ } from "./components/FAQ";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { GastroPreview } from "./components/previews/GastroPreview";
import { FitnessPreview } from "./components/previews/FitnessPreview";
import { LawPreview } from "./components/previews/LawPreview";
import { BarberPreview } from "./components/previews/BarberPreview";
import { WeddingPreview } from "./components/previews/WeddingPreview";
import { BeautyPreview } from "./components/previews/BeautyPreview";
import { content } from "./i18n/content";

const usePageTitle = (title) => {
  useEffect(() => {
    document.title = title;
  }, [title]);
};

// Scrolls to the #section in the URL, e.g. /#services linked from the FAQ page.
const useHashScroll = () => {
  const { hash, key } = useLocation();
  useEffect(() => {
    if (!hash) return undefined;
    const frame = requestAnimationFrame(() => {
      const el = document.getElementById(hash.slice(1));
      if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 24 });
    });
    return () => cancelAnimationFrame(frame);
  }, [hash, key]);
};

const HomePage = ({ copy, lang, setLang }) => {
  usePageTitle(copy.meta.title);
  useHashScroll();

  return (
    <div className="App bg-canvas min-h-screen">
      <Navbar lang={lang} setLang={setLang} content={copy.navbar} />
      <main>
        <div className="relative overflow-hidden noise-overlay">
          <div className="absolute inset-0 grid-bg opacity-45 pointer-events-none" />
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {[...Array(40)].map((_, i) => (
              <span
                key={i}
                className="particle"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDuration: `${4 + Math.random() * 4}s`,
                  animationDelay: `${Math.random() * 4}s`,
                  opacity: 0.35 + Math.random() * 0.4,
                }}
              />
            ))}
          </div>
          <Hero content={copy.hero} />
        </div>
        <Approach content={copy.approach} />
        <Stats content={copy.stats} />
        <Services content={copy.services} />
        <Templates content={copy.templates} />
        <Process content={copy.process} />
        <Pricing content={copy.pricing} />
        <Contact content={copy.contact} />
      </main>
      <Footer content={copy.footer} />
    </div>
  );
};

const FaqPage = ({ copy, lang, setLang }) => {
  usePageTitle(copy.faq.pageTitle);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="App bg-canvas min-h-screen">
      <Navbar lang={lang} setLang={setLang} content={copy.navbar} />
      <main>
        <FAQ content={copy.faq} asPage />
        <Contact content={copy.contact} />
      </main>
      <Footer content={copy.footer} />
    </div>
  );
};

function App() {
  const [lang, setLang] = useState("hu");
  const copy = useMemo(() => content[lang], [lang]);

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
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage copy={copy} lang={lang} setLang={setLang} />} />
        <Route path="/gyik" element={<FaqPage copy={copy} lang={lang} setLang={setLang} />} />
        <Route path="/faq" element={<Navigate to="/gyik" replace />} />
        <Route path="/preview/gastro" element={<GastroPreview />} />
        <Route path="/preview/fitness" element={<FitnessPreview />} />
        <Route path="/preview/law" element={<LawPreview />} />
        <Route path="/preview/barber" element={<BarberPreview />} />
        <Route path="/preview/wedding" element={<WeddingPreview />} />
        <Route path="/preview/beauty" element={<BeautyPreview />} />
      </Routes>
    </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
