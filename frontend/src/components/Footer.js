import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AuraCodeLockup } from './AuraCodeLogo';
import { LegalModal } from './LegalModal';
import { openConsentSettings } from '../consent/consent';

export const Footer = ({ content }) => {
  const currentYear = new Date().getFullYear();
  const [modal, setModal] = useState(null);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="theme-dark bg-canvas text-fg border-t border-line py-16" data-testid="footer">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <button
              onClick={scrollToTop}
              className="flex items-center gap-3 mb-6"
              data-testid="footer-logo"
            >
              <AuraCodeLockup className="h-12 w-auto" />
            </button>

            <p className="text-fg-2 leading-relaxed max-w-md mb-6">
              {content.description}
            </p>

            <div className="flex gap-4">
              {content.tags.map((tag, index) => (
                <span
                  key={index}
                  className="text-xs text-fg-3 border border-line px-3 py-1 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          {content.columns.map((column, columnIndex) => (
            <div key={columnIndex}>
              <h2 className="font-bold text-fg mb-4">{column.title}</h2>
              <ul className="space-y-3">
                {column.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <Link
                      to={link.href}
                      className="text-fg-2 hover:text-link transition-colors text-sm"
                      data-testid={`footer-link-${columnIndex}-${linkIndex}`}
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-line flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-fg-3 text-sm">
            © {currentYear} AuraCode. {content.copyright}
          </p>

          <div className="flex gap-6 text-sm text-fg-3">
            <button onClick={() => setModal('privacy')} className="hover:text-link transition-colors">
              {content.privacy}
            </button>
            <button onClick={() => setModal('aszf')} className="hover:text-link transition-colors">
              {content.terms}
            </button>
            <button onClick={openConsentSettings} className="hover:text-link transition-colors" data-testid="footer-cookie-settings">
              {content.cookieSettings}
            </button>
          </div>
        </div>
      </div>

      {modal && <LegalModal type={modal} onClose={() => setModal(null)} />}
    </footer>
  );
};
