import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { useLang } from '../i18n/LangContext';

export const SiteLayout = ({ children }) => {
  const { copy } = useLang();
  return (
    <div className="App bg-canvas min-h-screen">
      <Navbar />
      <main className="relative">
        {children}
      </main>
      <Footer content={copy.footer} />
    </div>
  );
};

// "08 // KEZDJÜK EL" -> "03 // KEZDJÜK EL" (or no number at all)
export const renumberTag = (tag, number) => {
  const label = tag.replace(/^\s*\d+\s*\/\/\s*/, '');
  return number ? `${number} // ${label}` : label;
};
