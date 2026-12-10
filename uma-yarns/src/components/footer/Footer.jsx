import React, { useState } from 'react';
import { ArrowUp, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import './Footer.css';

const CERTIFICATIONS = [
  {
    code: 'GOTS',
    detail: 'Global Organic Textile Standard — TC lot traceable across spinning & weaving.',
  },
  {
    code: 'GRS',
    detail: 'Global Recycled Standard — Verified recycled cotton & polyester chain of custody.',
  },
  {
    code: 'BCI',
    detail: 'Better Cotton Initiative — Water-efficient sourcing from Indian farming clusters.',
  },
  {
    code: 'OCS',
    detail: 'Organic Content Standard — Third-party verified organic fibre percentage.',
  },
  {
    code: 'FAIR-TRADE',
    detail: 'Fairtrade Textile Compliance — Audited ethical labour & mill safety standards.',
  },
];

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer({ onOpenEnquiry }) {
  const [activeCert, setActiveCert] = useState(CERTIFICATIONS[0].code);

  const selectedCert =
    CERTIFICATIONS.find((c) => c.code === activeCert) || CERTIFICATIONS[0];

  const handleEnquireClick = () => {
    if (typeof onOpenEnquiry === 'function') {
      onOpenEnquiry();
      return;
    }
    window.dispatchEvent(new CustomEvent('uma:open-enquiry'));
  };

  const handleBackToTop = () => {
    const topEl = document.getElementById('top');
    if (topEl) {
      topEl.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer
      id="contact"
      className="uma-footer"
      aria-label="Uma Yarns and Fibres Footer and Trade Desk"
    >
      <div className="uma-footer-weave" aria-hidden="true" />

      <div className="uma-footer-inner">
        {/* Main Compact 2-Column Structural Grid */}
        <div className="uma-footer-grid">
          {/* Col 1: Brand Colophon & Certifications */}
          <div className="uma-footer-col uma-footer-brand-col">
            <div className="uma-footer-brand-lockup">
              <img
                src="/uma-logo.webp"
                alt="UMA Yarns & Fibres"
                className="uma-footer-logo"
              />
              <div>
                <div className="uma-footer-brand-name">UMA Yarns &amp; Fibres</div>
                <div className="uma-footer-brand-tag">
                  Rooted in the Thread of India
                </div>
              </div>
            </div>

            <p className="uma-footer-brand-desc">
              Over 45 years of textile manufacturing heritage across 5 integrated
              verticals—engineered under controlled 65% RH mill conditions and
              Uster laboratory testing.
            </p>

            <div className="uma-footer-certs">
              <div className="uma-footer-col-label">
                <ShieldCheck size={13} aria-hidden="true" />
                <span>Verified Compliance</span>
              </div>
              <div
                className="uma-footer-cert-pills"
                role="tablist"
                aria-label="Textile Certifications"
              >
                {CERTIFICATIONS.map((cert) => {
                  const isActive = cert.code === activeCert;
                  return (
                    <button
                      key={cert.code}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`uma-footer-cert-pill ${
                        isActive ? 'is-active' : ''
                      }`}
                      onClick={() => setActiveCert(cert.code)}
                    >
                      {cert.code}
                    </button>
                  );
                })}
              </div>
              <p className="uma-footer-cert-note" aria-live="polite">
                {selectedCert.detail}
              </p>
            </div>
          </div>

          {/* Col 2: Contact Details */}
          <div className="uma-footer-col">
            <h3 className="uma-footer-col-heading">Contact Us</h3>
            <dl className="uma-footer-desk-list">
              <div className="uma-footer-desk-item">
                <dt>
                  <Phone size={14} aria-hidden="true" />
                  <span>Phone</span>
                </dt>
                <dd>
                  <a href="tel:+919600718522" className="uma-footer-contact-link">
                    +91 96007 18522
                  </a>
                </dd>
              </div>

              <div className="uma-footer-desk-item">
                <dt>
                  <Mail size={14} aria-hidden="true" />
                  <span>Email</span>
                </dt>
                <dd className="uma-footer-mail-list">
                  <a
                    href="mailto:Gautham@umayarnsandfibres.com"
                    className="uma-footer-contact-link"
                  >
                    gautham@umayarnsandfibres.com
                  </a>
                  <a
                    href="mailto:Umayarnsandfibres@gmail.com"
                    className="uma-footer-contact-link"
                  >
                    umayarnsandfibres@gmail.com
                  </a>
                  <a
                    href="mailto:Umatextilesindia@gmail.com"
                    className="uma-footer-contact-link"
                  >
                    umatextilesindia@gmail.com
                  </a>
                </dd>
              </div>

              <div className="uma-footer-desk-item">
                
                <dd>
                  <div className="uma-footer-map-wrap">
                    <iframe
                      title="Uma Yarns and Fibres Unit Location"
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3915.4117359649063!2d76.93680177498204!3d11.082659953470731!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba8f7bcf7e529f9%3A0x378c886336e41f26!2sUma%20Yarns%20and%20Fibres!5e0!3m2!1sen!2sin!4v1796914957414!5m2!1sen!2sin"
                      className="uma-footer-map"
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="strict-origin-when-cross-origin"
                    />
                  </div>
                  <a
                    href="https://maps.app.goo.gl/tybVJ3AzRNeucAmh8"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="uma-footer-map-link"
                  >
                    Open in Google Maps →
                  </a>
                </dd>
              </div>
            </dl>

            <button
              type="button"
              className="uma-footer-swatch-cta"
              onClick={handleEnquireClick}
            >
              Enquire →
            </button>
          </div>
        </div>

        {/* Bottom Selvedge Bar */}
        <div className="uma-footer-bottom">
          <p className="uma-footer-copy">
            &copy; {CURRENT_YEAR} Uma Yarns &amp; Fibres. All rights reserved.
          </p>

          <button
            type="button"
            className="uma-footer-top-link"
            onClick={handleBackToTop}
            aria-label="Scroll back to top"
          >
            <span>Back to Top</span>
            <ArrowUp size={13} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
