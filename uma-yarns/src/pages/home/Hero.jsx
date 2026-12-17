import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import UmaRotatingLogo from '../../components/logo/UmaRotatingLogo';
import './Hero.css';

const HERO_IMAGE = '/hero-image.webp';

const ACTIVE_MATERIAL = {
  id: 'cotton-greige',
  name: '100% Cotton Greige',
  yarnCount: 'Ne 40/1 Combed',
  gsm: '145 GSM',
  density: '132 × 72 EPI/PPI',
  weave: 'plain',
  palette: {
    base: '#EFE6D8',
    warp: '#E6DAC6',
    weft: '#F7F1E6',
    shadow: '#CBBCA4',
    highlight: '#FFFBF3',
  },
};

/**
 * Fallback woven-fabric canvas rendered behind hero-image.png so the stage
 * never flashes blank while loading.
 */
function renderSunlitWeaveCanvas(canvas, material) {
  if (!canvas) return '';
  const width = 1600;
  const height = 1000;
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  const { base, warp, weft, shadow, highlight } = material.palette;

  const baseGrad = ctx.createLinearGradient(0, 0, width, height);
  baseGrad.addColorStop(0, highlight);
  baseGrad.addColorStop(0.45, base);
  baseGrad.addColorStop(1, warp);
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, width, height);

  for (let i = 0; i < 7; i++) {
    const cx = width * (0.32 + i * 0.12);
    const foldGrad = ctx.createLinearGradient(cx - 190, 0, cx + 190, height * 0.65);
    foldGrad.addColorStop(0, 'rgba(255, 252, 244, 0)');
    foldGrad.addColorStop(0.38, `${highlight}99`);
    foldGrad.addColorStop(0.64, `${shadow}55`);
    foldGrad.addColorStop(1, 'rgba(255, 252, 244, 0)');
    ctx.fillStyle = foldGrad;
    ctx.beginPath();
    ctx.moveTo(cx - 240, 0);
    ctx.bezierCurveTo(
      cx - 80,
      height * 0.35,
      cx + 140,
      height * 0.65,
      cx - 60,
      height
    );
    ctx.lineTo(cx + 260, height);
    ctx.bezierCurveTo(
      cx + 340,
      height * 0.6,
      cx + 120,
      height * 0.3,
      cx + 210,
      0
    );
    ctx.closePath();
    ctx.fill();
  }

  const step = 6;
  ctx.lineWidth = 1.25;

  for (let x = 0; x < width; x += step) {
    const waveOffset = Math.sin(x * 0.008) * 14;
    ctx.strokeStyle = x % (step * 2) === 0 ? `${warp}AA` : `${highlight}88`;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.quadraticCurveTo(x + waveOffset, height * 0.5, x - waveOffset * 0.6, height);
    ctx.stroke();
  }

  for (let y = 0; y < height; y += step) {
    const drift = Math.cos(y * 0.01) * 12;
    ctx.strokeStyle = y % (step * 3) === 0 ? `${shadow}38` : `${weft}99`;
    ctx.lineWidth = 1.1;

    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(
      width * 0.33,
      y + drift,
      width * 0.66,
      y - drift * 0.7,
      width,
      y + drift * 0.4
    );
    ctx.stroke();
  }

  const sunGlow = ctx.createRadialGradient(
    width * 0.72,
    height * 0.34,
    40,
    width * 0.72,
    height * 0.34,
    width * 0.52
  );
  sunGlow.addColorStop(0, 'rgba(255, 250, 236, 0.58)');
  sunGlow.addColorStop(0.55, 'rgba(250, 240, 220, 0.16)');
  sunGlow.addColorStop(1, 'rgba(246, 241, 231, 0)');
  ctx.fillStyle = sunGlow;
  ctx.fillRect(0, 0, width, height);

  return canvas.toDataURL('image/png');
}

const INITIAL_ENQUIRY = {
  contactName: '',
  company: '',
  email: '',
  phone: '',
  category: 'Yarns (Ring-Spun / Compact / Blended)',
  volume: '',
  destination: '',
  requirements: '',
};

export default function Hero({ onOpenProducts }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const sentTimerRef = useRef(null);
  const [justSent, setJustSent] = useState(false);
  const [photoVisible, setPhotoVisible] = useState(true);
  const [canvasFallbackSrc, setCanvasFallbackSrc] = useState('');

  // 2.5x Pick-Glass Thread Loupe
  const [loupeActive, setLoupeActive] = useState(false);
  const [loupePos, setLoupePos] = useState({
    clientX: 0,
    clientY: 0,
    bgX: 0,
    bgY: 0,
    bgWidth: 0,
    bgHeight: 0,
    visible: false,
  });

  // B2B Enquiry Slide-Over Drawer
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [submittedRef, setSubmittedRef] = useState('');
  const [formState, setFormState] = useState(INITIAL_ENQUIRY);

  const heroRef = useRef(null);
  const canvasRef = useRef(null);
  const turbulenceRef = useRef(null);

  // Continuous gentle SVG cloth billowing wave animation
  useEffect(() => {
    let frameId;
    let t = 0;

    const animateWave = () => {
      t += 0.008;
      if (turbulenceRef.current) {
        const freqX = (0.0065 + Math.sin(t) * 0.0014).toFixed(5);
        const freqY = (0.011 + Math.cos(t * 0.85) * 0.0018).toFixed(5);
        turbulenceRef.current.setAttribute('baseFrequency', `${freqX} ${freqY}`);
      }
      frameId = requestAnimationFrame(animateWave);
    };

    frameId = requestAnimationFrame(animateWave);
    return () => cancelAnimationFrame(frameId);
  }, []);

  // Render fallback canvas once on mount
  useEffect(() => {
    const dataUrl = renderSunlitWeaveCanvas(canvasRef.current, ACTIVE_MATERIAL);
    setCanvasFallbackSrc(dataUrl);
  }, []);

  // Keyboard shortcuts: "L" toggles 2.5x Thread Loupe, "Esc" closes drawer/loupe
  useEffect(() => {
    const onKeyDown = (e) => {
      const tag = e.target?.tagName?.toLowerCase();
      const isTyping = tag === 'input' || tag === 'textarea' || tag === 'select';

      if (e.key === 'Escape') {
        setMenuOpen(false);
        setEnquiryOpen(false);
        setLoupeActive(false);
        return;
      }

      if (!isTyping && (e.key === 'l' || e.key === 'L')) {
        e.preventDefault();
        setLoupeActive((prev) => !prev);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Allow any section (e.g. Footer or ProductShowcase) to open the enquiry drawer
  useEffect(() => {
    const onOpenEnquiry = () => {
      setSubmittedRef('');
      setEnquiryOpen(true);
    };

    const onPreselectEnquiry = (e) => {
      const product = e?.detail;
      if (product?.title) {
        setFormState((prev) => ({
          ...prev,
          category: 'Fabrics (Greige / Yarn-Dyed / Woven)',
          requirements: prev.requirements
            ? prev.requirements
            : `Enquiring about ${product.title}${product.spec ? ` (${product.spec})` : ''}.`,
        }));
      }
      setSubmittedRef('');
      setEnquiryOpen(true);
    };

    window.addEventListener('uma:open-enquiry', onOpenEnquiry);
    window.addEventListener('uma:preselect-enquiry', onPreselectEnquiry);
    return () => {
      window.removeEventListener('uma:open-enquiry', onOpenEnquiry);
      window.removeEventListener('uma:preselect-enquiry', onPreselectEnquiry);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onPointerDown = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [menuOpen]);

  // Pointer-reactive 3D tilt, golden sunlight sheen, and 2.5x loupe tracking
  const handlePointerMove = (e) => {
    const el = heroRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width;
    const relY = (e.clientY - rect.top) / rect.height;

    const tiltX = ((relX - 0.5) * 4.5).toFixed(2);
    const tiltY = ((0.5 - relY) * 3.5).toFixed(2);

    el.style.setProperty('--tilt-x', `${tiltX}deg`);
    el.style.setProperty('--tilt-y', `${tiltY}deg`);
    el.style.setProperty('--sheen-x', `${(relX * 100).toFixed(1)}%`);
    el.style.setProperty('--sheen-y', `${(relY * 100).toFixed(1)}%`);

    if (loupeActive) {
      const zoom = 2.5;
      const lensRadius = 105;
      const bgX = -((e.clientX - rect.left) * zoom - lensRadius);
      const bgY = -((e.clientY - rect.top) * zoom - lensRadius);
      setLoupePos({
        clientX: e.clientX - lensRadius,
        clientY: e.clientY - lensRadius,
        bgX,
        bgY,
        bgWidth: rect.width * zoom,
        bgHeight: rect.height * zoom,
        visible: true,
      });
    }
  };

  const handlePointerLeave = () => {
    const el = heroRef.current;
    if (el) {
      el.style.setProperty('--tilt-x', '0deg');
      el.style.setProperty('--tilt-y', '0deg');
    }
    setLoupePos((prev) => ({ ...prev, visible: false }));
  };

  useEffect(() => {
    return () => {
      if (sentTimerRef.current) clearTimeout(sentTimerRef.current);
    };
  }, []);

  const openEnquiryDrawer = () => {
    if (sentTimerRef.current) clearTimeout(sentTimerRef.current);
    setJustSent(false);
    setSubmittedRef('');
    setEnquiryOpen(true);
  };

  const handleEnquirySubmit = (e) => {
    e.preventDefault();
    if (justSent) return;
    setJustSent(true);
    const refId = `UYF-${Math.floor(100000 + Math.random() * 900000)}`;
    sentTimerRef.current = setTimeout(() => {
      setSubmittedRef(refId);
      setJustSent(false);
    }, 950);
  };

  const handleCloseDrawer = () => {
    if (sentTimerRef.current) clearTimeout(sentTimerRef.current);
    setJustSent(false);
    setEnquiryOpen(false);
    if (submittedRef) {
      setFormState(INITIAL_ENQUIRY);
      setSubmittedRef('');
    }
  };

  const activeLoupeImage = photoVisible ? HERO_IMAGE : canvasFallbackSrc;

  return (
    <section
      ref={heroRef}
      className={`hero-shell ${loupeActive ? 'loupe-cursor' : ''}`}
      onMouseMove={handlePointerMove}
      onMouseLeave={handlePointerLeave}
      aria-label="Uma Yarns and Fibres Hero"
    >
      {/* Hidden SVG Cloth Billowing Displacement Filter */}
      <svg className="hero-svg-defs" aria-hidden="true">
        <defs>
          <filter id="uma-cloth-billow" x="-5%" y="-5%" width="110%" height="110%">
            <feTurbulence
              ref={turbulenceRef}
              type="fractalNoise"
              baseFrequency="0.0065 0.011"
              numOctaves="2"
              seed="4"
              result="waveNoise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="waveNoise"
              scale="18"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      {/* Full-Bleed Tactile Fabric Background Stage */}
      <div className="hero-stage" aria-hidden="true">
        <div className="hero-cloth-plane">
          <canvas ref={canvasRef} className="hero-cloth-canvas" />
          <img
            src={HERO_IMAGE}
            alt={ACTIVE_MATERIAL.name}
            className={`hero-cloth-photo ${photoVisible ? 'is-visible' : ''}`}
            fetchPriority="high"
            decoding="async"
            onLoad={() => setPhotoVisible(true)}
            onError={() => setPhotoVisible(false)}
          />
        </div>
        <div className="hero-sunlight-sheen" />
        <div className="hero-warm-scrim" />
        <div className="hero-linen-grain" />
      </div>

      {/* Minimal Luxury Top Navbar */}
      <header className="hero-nav">
        <div className="hero-menu-wrap" ref={menuRef}>
          <button
            type="button"
            className="hero-menu-btn"
            aria-expanded={menuOpen}
            aria-haspopup="true"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <svg
              className="hero-menu-icon"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              aria-hidden="true"
            >
              {menuOpen ? (
                <>
                  <line x1="6" y1="6" x2="18" y2="18" />
                  <line x1="18" y1="6" x2="6" y2="18" />
                </>
              ) : (
                <>
                  <line x1="4" y1="7" x2="20" y2="7" />
                  <line x1="4" y1="12" x2="20" y2="12" />
                  <line x1="4" y1="17" x2="20" y2="17" />
                </>
              )}
            </svg>
            <span className="hero-menu-label">Menu</span>
          </button>

          {menuOpen && (
            <nav className="hero-menu-dropdown" aria-label="Primary Navigation">
              <ul className="hero-menu-list">
                <li>
                  <a href="#heritage" onClick={() => setMenuOpen(false)}>
                    Heritage
                  </a>
                </li>
                <li>
                  <a
                    href="#products"
                    onClick={(e) => {
                      setMenuOpen(false);
                      if (typeof onOpenProducts === 'function') {
                        e.preventDefault();
                        onOpenProducts();
                      }
                    }}
                  >
                    Products
                  </a>
                </li>
                <li>
                  <a href="#process" onClick={() => setMenuOpen(false)}>
                    Spinning Process
                  </a>
                </li>
                <li>
                  <a href="#exports" onClick={() => setMenuOpen(false)}>
                    Global Exports
                  </a>
                </li>
                <li>
                  <a href="#contact" onClick={() => setMenuOpen(false)}>
                    Contact
                  </a>
                </li>
              </ul>
            </nav>
          )}
        </div>

        <a href="#top" className="hero-brand" aria-label="UMA Yarns & Fibres home">
          <UmaRotatingLogo />
        </a>

        <div className="hero-nav-tools">
          <button
            type="button"
            className="hero-nav-cta"
            onClick={openEnquiryDrawer}
          >
            Enquire
          </button>
        </div>
      </header>

      {/* Editorial Left Column */}
      <div className="hero-body">
        <div className="hero-editorial">
          <h1 className="hero-headline">
            Living Fibres,
            <br />
            <em>Woven at Mill Scale.</em>
          </h1>

          <p className="hero-subcopy">
            <strong>
              Bulk Yarn, Recycled Fibre, Greige Fabric &amp; Garment Manufacturer in
              Coimbatore, Tamil Nadu.
            </strong>{' '}
          </p>

          <div className="hero-actions">
            <button
              type="button"
              className="hero-btn-primary"
              onClick={openEnquiryDrawer}
            >
              <span>Submit B2B Enquiry</span>
              <span aria-hidden="true">→</span>
            </button>

            <button
              type="button"
              className="hero-btn-secondary"
              onClick={() => setLoupeActive((prev) => !prev)}
            >
              {loupeActive ? 'Exit 2.5× Pick-Glass' : 'Inspect Weave (2.5× Loupe)'}
            </button>
          </div>

          <div className="hero-metrics">
            <div className="hero-metric">
              <span className="hero-metric-val">45+ Yrs</span>
              <span className="hero-metric-lbl">Mill Heritage</span>
            </div>
            <div className="hero-metric">
              <span className="hero-metric-val">Ne 1/6–120</span>
              <span className="hero-metric-lbl">Yarn Count Range</span>
            </div>
            <div className="hero-metric">
              <span className="hero-metric-val">50,000+ m</span>
              <span className="hero-metric-lbl">Monthly Loom Output</span>
            </div>
            <div className="hero-metric">
              <span className="hero-metric-val">80%</span>
              <span className="hero-metric-lbl">Global Export Share</span>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive 2.5x Brass & Ivory Pick-Glass Thread Loupe */}
      {loupeActive && loupePos.visible && (
        <div
          className="hero-loupe hero-loupe-crosshair"
          style={{
            transform: `translate3d(${loupePos.clientX}px, ${loupePos.clientY}px, 0)`,
            backgroundImage: activeLoupeImage ? `url(${activeLoupeImage})` : 'none',
            backgroundSize: `${loupePos.bgWidth}px ${loupePos.bgHeight}px`,
            backgroundPosition: `${loupePos.bgX}px ${loupePos.bgY}px`,
          }}
        >
          <span className="hero-loupe-readout">
            2.5× · {ACTIVE_MATERIAL.density} · {ACTIVE_MATERIAL.gsm}
          </span>
        </div>
      )}

      {/* B2B Trade Enquiry Slide-Over Drawer (portaled above all section stacking contexts) */}
      {enquiryOpen &&
        createPortal(
          <div
            className="drawer-backdrop"
            onClick={(e) => {
              if (e.target === e.currentTarget) handleCloseDrawer();
            }}
          >
            <aside
              className="drawer-panel"
              role="dialog"
              aria-modal="true"
              aria-label="B2B Trade Enquiry"
            >
              <div className="drawer-header">
                <div>
                  <div className="drawer-kicker">Mill Direct Trade Desk · Coimbatore</div>
                  <h2 className="drawer-title">B2B Product &amp; Bulk Enquiry</h2>
                </div>
                <button
                  type="button"
                  className="drawer-close"
                  aria-label="Close enquiry drawer"
                  onClick={handleCloseDrawer}
                >
                  ×
                </button>
              </div>

              {submittedRef ? (
                <div className="drawer-success">
                  <span className="drawer-ref">ENQUIRY REF: {submittedRef}</span>
                  <h3>Enquiry Submitted</h3>
                  <p>
                    Thank you, <strong>{formState.contactName}</strong>. Our Coimbatore
                    export and mill production desk has logged your enquiry for{' '}
                    <strong>{formState.category}</strong> and will reply to{' '}
                    <strong>{formState.email}</strong> with mill pricing, count availability,
                    and lead times within 1 business day.
                  </p>
                  <button
                    type="button"
                    className="drawer-submit"
                    onClick={handleCloseDrawer}
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form className="drawer-form" onSubmit={handleEnquirySubmit}>
                  <div className="drawer-row-2">
                    <div className="drawer-field">
                      <label htmlFor="uyf-name">Your Name</label>
                      <input
                        id="uyf-name"
                        type="text"
                        required
                        placeholder="Full name"
                        value={formState.contactName}
                        onChange={(e) =>
                          setFormState({ ...formState, contactName: e.target.value })
                        }
                      />
                    </div>

                    <div className="drawer-field">
                      <label htmlFor="uyf-company">Company / Mill Name</label>
                      <input
                        id="uyf-company"
                        type="text"
                        required
                        placeholder="e.g. Atelier Sourcing GmbH"
                        value={formState.company}
                        onChange={(e) =>
                          setFormState({ ...formState, company: e.target.value })
                        }
                      />
                    </div>
                  </div>

                  <div className="drawer-row-2">
                    <div className="drawer-field">
                      <label htmlFor="uyf-email">Business Email</label>
                      <input
                        id="uyf-email"
                        type="email"
                        required
                        placeholder="procurement@company.com"
                        value={formState.email}
                        onChange={(e) =>
                          setFormState({ ...formState, email: e.target.value })
                        }
                      />
                    </div>

                    <div className="drawer-field">
                      <label htmlFor="uyf-phone">Phone / WhatsApp</label>
                      <input
                        id="uyf-phone"
                        type="tel"
                        placeholder="+91 / International"
                        value={formState.phone}
                        onChange={(e) =>
                          setFormState({ ...formState, phone: e.target.value })
                        }
                      />
                    </div>
                  </div>

                  <div className="drawer-field">
                    <label htmlFor="uyf-category">Product Division</label>
                    <select
                      id="uyf-category"
                      value={formState.category}
                      onChange={(e) =>
                        setFormState({ ...formState, category: e.target.value })
                      }
                    >
                      <option value="Fibres (Cotton, Bamboo, Modal, Hemp & Blends)">
                        Fibres (Cotton, Bamboo, Modal, Hemp &amp; Blends)
                      </option>
                      <option value="Yarns (Ring-Spun / Compact / Blended)">
                        Yarns (Ring-Spun / Compact / Blended)
                      </option>
                      <option value="Fabrics (Greige / Yarn-Dyed / Woven)">
                        Fabrics (Greige / Yarn-Dyed / Woven)
                      </option>
                      <option value="Towels & Home Textiles">
                        Towels &amp; Home Textiles
                      </option>
                      <option value="Garments (OEM / Bulk Manufacturing)">
                        Garments (OEM / Bulk Manufacturing)
                      </option>
                      <option value="Custom Mill Specification">
                        Custom Mill Specification
                      </option>
                    </select>
                  </div>

                  <div className="drawer-row-2">
                    <div className="drawer-field">
                      <label htmlFor="uyf-volume">Estimated Quantity</label>
                      <input
                        id="uyf-volume"
                        type="text"
                        required
                        placeholder="e.g. 5,000 kg / 10,000 m"
                        value={formState.volume}
                        onChange={(e) =>
                          setFormState({ ...formState, volume: e.target.value })
                        }
                      />
                    </div>

                    <div className="drawer-field">
                      <label htmlFor="uyf-dest">Destination Port / Country</label>
                      <input
                        id="uyf-dest"
                        type="text"
                        required
                        placeholder="e.g. Rotterdam, EU / USA"
                        value={formState.destination}
                        onChange={(e) =>
                          setFormState({ ...formState, destination: e.target.value })
                        }
                      />
                    </div>
                  </div>

                  <div className="drawer-field">
                    <label htmlFor="uyf-requirements">
                      Technical Specifications &amp; Requirements
                    </label>
                    <textarea
                      id="uyf-requirements"
                      rows={4}
                      required
                      placeholder="Share yarn count (e.g. Ne 40/1), composition, GSM, fabric width, certifications (GOTS / GRS / BCI / OCS), and target delivery schedule."
                      value={formState.requirements}
                      onChange={(e) =>
                        setFormState({ ...formState, requirements: e.target.value })
                      }
                    />
                  </div>

                  <button
                    type="submit"
                    className={`drawer-submit ${justSent ? 'is-sent' : ''}`}
                    disabled={justSent}
                    aria-live="polite"
                  >
                    {justSent ? (
                      <span className="drawer-submit-sent">
                        <svg
                          className="drawer-sent-check"
                          width="17"
                          height="17"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                        <span>Sent</span>
                      </span>
                    ) : (
                      'Send B2B Enquiry →'
                    )}
                  </button>
                </form>
              )}
            </aside>
          </div>,
          document.body
        )}
    </section>
  );
}