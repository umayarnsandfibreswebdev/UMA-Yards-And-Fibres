import React, { useState } from 'react';
import { ArrowUp, MapPin, Ship, ShieldCheck, Layers } from 'lucide-react';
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
    const enquiryBtn = document.querySelector('.hero-nav-cta');
    if (enquiryBtn) {
      enquiryBtn.click();
    }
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
              <span className="uma-footer-monogram" aria-hidden="true">
                U
              </span>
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

          {/* Col 2: Mill & Export Logistics Desk */}
          <div className="uma-footer-col">
            <h3 className="uma-footer-col-heading">Mill &amp; Dispatch</h3>
            <dl className="uma-footer-desk-list">
              <div className="uma-footer-desk-item">
                <dt>
                  <MapPin size={14} aria-hidden="true" />
                  <span>Spinning &amp; Weaving Hub</span>
                </dt>
                <dd>Coimbatore, Tamil Nadu, India · 11.0168° N, 76.9558° E</dd>
              </div>

              <div className="uma-footer-desk-item">
                <dt>
                  <Ship size={14} aria-hidden="true" />
                  <span>Export Gateways</span>
                </dt>
                <dd>Tuticorin &amp; Chennai Sea Ports · Air Freight (FCL / LCL)</dd>
              </div>

              <div className="uma-footer-desk-item">
                <dt>
                  <Layers size={14} aria-hidden="true" />
                  <span>Monthly Capacity</span>
                </dt>
                <dd>50,000+ Metres Woven · 80% Export Share · ASTM 4-Point QA</dd>
              </div>
            </dl>

            <button
              type="button"
              className="uma-footer-swatch-cta"
              onClick={handleEnquireClick}
            >
              Request Swatch Book &amp; Mill Quote →
            </button>
          </div>
        </div>

        {/* Bottom Selvedge Bar */}
        <div className="uma-footer-bottom">
          <p className="uma-footer-copy">
            &copy; {CURRENT_YEAR} Uma Yarns &amp; Fibres. All rights reserved.
          </p>

          <div className="uma-footer-selvedge-mark" aria-hidden="true">
            <span className="uma-footer-diamond" />
            <span>Ne 1/6 – 1/120 · Loomstate &amp; Finished</span>
            <span className="uma-footer-diamond" />
          </div>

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
