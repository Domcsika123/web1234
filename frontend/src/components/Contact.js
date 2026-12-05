import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useSearchParams } from 'react-router-dom';
import { Send, CheckCircle, Check } from 'lucide-react';
import { LegalModal } from './LegalModal';
import { REVEAL_IN_VIEW, SectionTag, revealMotion, revealHeading } from './fx';
import { GlowField, Parallax } from './motion/scroll';

// ?szolgaltatas=hirdeteskezeles (or several, comma separated) pre-selects services
const servicesFromQuery = (params, options) => {
  const allowed = options.map((o) => o.value);
  return (params.get('szolgaltatas') || '')
    .split(',')
    .map((s) => s.trim())
    .filter((s) => allowed.includes(s));
};

export const Contact = ({ content }) => {
  const [ref, inView] = useInView(REVEAL_IN_VIEW);
  const [searchParams] = useSearchParams();
  const serviceOptions = content.form.servicesOptions;
  const queryServices = servicesFromQuery(searchParams, serviceOptions).join(',');

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    privacy: false,
  });
  const [services, setServices] = useState(() => (queryServices ? queryServices.split(',') : []));

  // Follow the query when another "Kérj ajánlatot" link is opened on this page
  useEffect(() => {
    if (queryServices) setServices(queryServices.split(','));
  }, [queryServices]);

  const toggleService = (value) =>
    setServices((prev) => (prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]));

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [modal, setModal] = useState(null);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    await fetch('https://formspree.io/f/xojednlb', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({
        ...formData,
        // Readable list for the notification email
        szolgaltatasok: serviceOptions
          .filter((o) => services.includes(o.value))
          .map((o) => o.label)
          .join(', '),
      }),
    });
    setIsLoading(false);
    setIsSubmitted(true);
    setFormData({ name: '', email: '', phone: '', message: '', privacy: false });
    setServices([]);
    setTimeout(() => setIsSubmitted(false), 4000);
  };

  const contactInfo = [
    {
      label: content.infoLabels[0],
      value: 'info@auracode.hu',
      href: 'mailto:info@auracode.hu',
    },
    {
      label: content.infoLabels[1],
      value: '+36 30 648 9678',
      href: 'tel:+36306489678',
    },
    {
      label: content.infoLabels[2],
      value: content.location,
      href: null,
    },
  ];

  return (
    <section
      id="contact"
      ref={ref}
      className="theme-light py-24 lg:py-32 relative bg-canvas text-fg"
      data-testid="contact-section"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 dot-bg fade-mask-y opacity-60" />
      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <motion.div
          {...revealHeading(inView)}
          className="text-center mb-16"
        >
          <SectionTag>{content.tag}</SectionTag>
          <h2 className="text-headline font-bold mt-4" data-testid="contact-headline">
            {content.headlineStart} <span className="gradient-text">{content.headlineAccent}</span>
          </h2>
          <p className="text-fg-2 mt-4 max-w-xl mx-auto">
            {content.subtitle}
          </p>
        </motion.div>

        <div className="grid items-start gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-8">
          {/* Contact Info: dark teal panel with a drifting glow */}
          {/* lg: the card stretches to the form's height, and the picture fills
              the free space between the contact rows and the badges (so the
              section doesn't grow); below lg it sits there at up to 320 px */}
          <motion.div {...revealMotion(inView, 0.08)} className="lg:sticky lg:top-28 lg:self-stretch">
           <Parallax distance={18} className="lg:h-full">
            <div className="island theme-dark p-7 text-fg sm:p-9 lg:flex lg:h-full lg:flex-col lg:p-10">
            <GlowField tone="coral" strength={0.9} />
            <div className="absolute inset-0 grid-bg opacity-25 pointer-events-none" />
            <div className="relative lg:flex lg:flex-1 lg:flex-col">
            <h3 className="text-2xl font-bold mb-8">{content.title}</h3>
            <p className="text-fg-2 mb-8 leading-relaxed">
              {content.lead}
            </p>

            <div className="divide-y divide-line mb-6">
              {contactInfo.map((info, index) => (
                <motion.div
                  key={index}
                  {...revealMotion(inView, 0.14 + index * 0.05)}
                  className="py-5"
                  data-testid={`contact-info-${index}`}
                >
                  <div>
                    <p className="font-mono text-xs text-fg-3 mb-1">{info.label}</p>
                    {info.href ? (
                      <a
                        href={info.href}
                        className="text-fg underline-offset-4 hover:text-link-hover hover:underline transition-colors"
                      >
                        {info.value}
                      </a>
                    ) : (
                      <p className="text-fg">{info.value}</p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="relative mb-6 flex justify-center lg:min-h-[180px] lg:flex-1">
              <img
                src="/images/kapcsolat-kep.webp"
                srcSet="/images/kapcsolat-kep-600.webp 600w, /images/kapcsolat-kep.webp 1200w"
                sizes="(max-width: 1024px) 80vw, 480px"
                width="1200"
                height="1096"
                alt={content.imageAlt}
                loading="lazy"
                decoding="async"
                className="block h-auto w-full max-w-[320px] lg:absolute lg:inset-0 lg:m-auto lg:h-full lg:max-w-[480px] lg:object-contain"
                data-testid="contact-image"
              />
            </div>

            {/* Trust indicators */}
            <div className="flex flex-wrap gap-3 text-sm text-fg-2">
              <div className="flex items-center gap-2 rounded-full border border-fg/10 bg-fg/[0.05] px-3.5 py-2">
                <CheckCircle className="w-4 h-4 text-hot" />
                <span>{content.trust[0]}</span>
              </div>
              <div className="flex items-center gap-2 rounded-full border border-fg/10 bg-fg/[0.05] px-3.5 py-2">
                <CheckCircle className="w-4 h-4 text-hot" />
                <span>{content.trust[1]}</span>
              </div>
            </div>
            </div>
            </div>
           </Parallax>
          </motion.div>

          {/* Contact Form */}
          <motion.div {...revealMotion(inView, 0.14)} className="lift relative rounded-[28px] p-6 ring-1 ring-line sm:p-8 lg:p-10">
            <span aria-hidden="true" className="pointer-events-none absolute inset-x-10 -top-px h-px bg-gradient-to-r from-transparent via-accent to-transparent" />
            <form onSubmit={handleSubmit} className="space-y-6" data-testid="contact-form">
              <div>
                <label className="block font-mono text-xs text-fg mb-2">
                  {content.form.name}
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="field w-full rounded-xl border border-line bg-canvas/60 px-4 py-3 text-fg placeholder:text-fg-3"
                  placeholder={content.form.namePlaceholder}
                  data-testid="contact-input-name"
                />
              </div>

              <div>
                <label className="block font-mono text-xs text-fg mb-2">
                  {content.form.email}
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="field w-full rounded-xl border border-line bg-canvas/60 px-4 py-3 text-fg placeholder:text-fg-3"
                  placeholder={content.form.emailPlaceholder}
                  data-testid="contact-input-email"
                />
              </div>

              <div>
                <label className="block font-mono text-xs text-fg mb-2">
                  {content.form.phone}
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="field w-full rounded-xl border border-line bg-canvas/60 px-4 py-3 text-fg placeholder:text-fg-3"
                  placeholder={content.form.phonePlaceholder}
                  data-testid="contact-input-phone"
                />
              </div>

              <fieldset data-testid="contact-services">
                <legend className="block font-mono text-xs text-fg mb-3">
                  {content.form.servicesLabel}
                </legend>
                <div className="flex flex-wrap gap-2">
                  {serviceOptions.map((option) => {
                    const checked = services.includes(option.value);
                    return (
                      <label key={option.value} className="relative cursor-pointer">
                        <input
                          type="checkbox"
                          name="szolgaltatasok"
                          value={option.value}
                          checked={checked}
                          onChange={() => toggleService(option.value)}
                          className="peer sr-only"
                          data-testid={`contact-service-${option.value}`}
                        />
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-canvas/60 px-3.5 py-2 text-sm text-fg-2 transition-colors hover:border-tone peer-checked:border-accent peer-checked:bg-accent/10 peer-checked:text-fg peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent">
                          {checked && <Check className="h-3.5 w-3.5 text-hot" strokeWidth={3} aria-hidden="true" />}
                          {option.label}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              <div>
                <label className="block font-mono text-xs text-fg mb-2">
                  {content.form.message}
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  className="field w-full rounded-xl border border-line bg-canvas/60 px-4 py-3 text-fg placeholder:text-fg-3 resize-none"
                  placeholder={content.form.messagePlaceholder}
                  data-testid="contact-input-message"
                />
              </div>

              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  name="privacy"
                  id="privacy"
                  checked={formData.privacy}
                  onChange={handleChange}
                  required
                  className="mt-1 w-4 h-4 rounded border-line bg-transparent checked:bg-tone checked:border-tone focus:ring-tone focus:ring-offset-0"
                  data-testid="contact-checkbox-privacy"
                />
                <label htmlFor="privacy" className="text-sm text-fg-2">
                  {content.form.privacyPrefix}{' '}
                  <button type="button" onClick={() => setModal('privacy')} className="link">{content.form.privacyLink}</button>
                  {' '}{content.form.privacyMiddle}{' '}
                  <button type="button" onClick={() => setModal('aszf')} className="link">{content.form.termsLink}</button>
                  {content.form.privacySuffix}
                </label>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="btn-primary w-full flex items-center justify-center gap-2 group disabled:opacity-60"
                data-testid="contact-submit-btn"
              >
                {isSubmitted ? (
                  <>
                    <CheckCircle className="w-5 h-5" />
                    {content.form.sent}
                  </>
                ) : isLoading ? (
                  content.form.sending
                ) : (
                  <>
                    {content.form.send}
                    <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>

      {modal && <LegalModal type={modal} onClose={() => setModal(null)} />}
    </section>
  );
};
