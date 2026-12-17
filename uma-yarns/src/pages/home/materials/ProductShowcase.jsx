import React, { useEffect, useRef, useState } from 'react';
import './ProductShowcase.css';

const PRODUCTS = [
  {
    id: 'ivory-poplin',
    category: 'Fabrics',
    title: 'Combed Cotton Poplin',
    spec: 'Ne 60/1 · 125 GSM · 58" Width',
    badge: 'Loomstate & RFD',
    image: '/swatch-ivory-poplin.webp',
    tone: ['#F6F1E6', '#E5DAC6', '#C9B89C'],
    waveAmp: 4.5,
    waveSpeed: 0.75,
    description:
      'Crisp, smooth-hand poplin woven from long-staple combed cotton for shirting, resortwear, and structured apparel.',
  },
  {
    id: 'terracotta-check',
    category: 'Yarn-Dyed',
    title: 'Terracotta Yarn-Dyed Check',
    spec: 'Ne 40/1 × 40/1 · 140 GSM',
    badge: 'Custom Checks & Plaids',
    image: '/swatch-terracotta-check.webp',
    tone: ['#EFE4D6', '#C87D55', '#8C482C'],
    waveAmp: 5.2,
    waveSpeed: 0.8,
    description:
      'Rich earth-rust and natural ecru checks woven with vat-dyed yarns for colourfast shirting and loungewear.',
  },
  {
    id: 'raw-linen',
    category: 'Blends',
    title: 'Slub Linen & Cotton Blend',
    spec: '55% Linen / 45% Cotton · 165 GSM',
    badge: 'Breathable Drape',
    image: '/swatch-raw-linen.webp',
    tone: ['#EFE8DC', '#D4C5AE', '#A89479'],
    waveAmp: 4.2,
    waveSpeed: 0.68,
    description:
      'Textured slub weave combining natural flax character with soft cotton recovery for seasonal collections.',
  },
  {
    id: 'oat-stripe',
    category: 'Yarn-Dyed',
    title: 'Alabaster & Taupe Stripe',
    spec: 'Ne 50/1 Combed · 130 GSM',
    badge: 'Export Lot Ready',
    image: '/swatch-oat-stripe.webp',
    tone: ['#F5EFE4', '#DDD2C0', '#9E9386'],
    waveAmp: 4.8,
    waveSpeed: 0.72,
    description:
      'Fine woven stripes with subtle slate and warm sand accents engineered for clean drape and repeat bulk orders.',
  },
];

const CATEGORIES = ['All', 'Fabrics', 'Yarn-Dyed', 'Blends'];

function createFallbackSwatch(tones) {
  const off = document.createElement('canvas');
  off.width = 720;
  off.height = 960;
  const ctx = off.getContext('2d');
  if (!ctx) return off;

  const grad = ctx.createLinearGradient(0, 0, off.width, off.height);
  grad.addColorStop(0, tones[0]);
  grad.addColorStop(0.55, tones[1]);
  grad.addColorStop(1, tones[2]);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, off.width, off.height);

  ctx.strokeStyle = 'rgba(255, 250, 240, 0.35)';
  ctx.lineWidth = 1;
  for (let x = 0; x < off.width; x += 6) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, off.height);
    ctx.stroke();
  }
  return off;
}

function GentleClothCanvas({ item }) {
  const canvasRef = useRef(null);
  const imgRef = useRef(null);

  useEffect(() => {
    imgRef.current = createFallbackSwatch(item.tone);
    const img = new Image();
    img.src = item.image;
    img.onload = () => {
      imgRef.current = img;
    };
  }, [item]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let isVisible = true;
    let width = 300;
    let height = 400;
    let t = Math.random() * 10;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = Math.max(120, rect.width);
      height = Math.max(160, rect.height);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const draw = () => {
      t += 0.014 * item.waveSpeed;
      ctx.clearRect(0, 0, width, height);

      const src = imgRef.current;
      if (src) {
        const srcW = src.naturalWidth || src.width;
        const srcH = src.naturalHeight || src.height;
        const overscan = 1.06;
        const scale = Math.max(width / srcW, height / srcH) * overscan;
        const drawW = srcW * scale;
        const drawH = srcH * scale;
        const baseX = (width - drawW) * 0.5;
        const baseY = (height - drawH) * 0.5;

        const strips = 48;
        const sStep = srcH / strips;
        const dStep = drawH / strips;

        for (let i = 0; i < strips; i++) {
          const ny = i / strips;
          const dy = baseY + i * dStep;

          const wave =
            Math.sin(ny * 5.6 - t * 1.1) * item.waveAmp +
            Math.cos(ny * 10.5 + t * 0.75) * (item.waveAmp * 0.28);

          ctx.drawImage(
            src,
            0,
            i * sStep,
            srcW,
            sStep + 1,
            baseX + wave,
            dy,
            drawW,
            dStep + 2
          );

          const shade = Math.cos(ny * 5.6 - t * 1.1);
          if (shade > 0.3) {
            ctx.fillStyle = `rgba(255, 250, 238, ${(shade - 0.3) * 0.07})`;
            ctx.fillRect(0, dy, width, dStep + 1);
          } else if (shade < -0.4) {
            ctx.fillStyle = `rgba(36, 30, 24, ${Math.abs(shade + 0.4) * 0.06})`;
            ctx.fillRect(0, dy, width, dStep + 1);
          }
        }
      }

      const lx = width * (0.64 + Math.sin(t * 0.35) * 0.06);
      const ly = height * (0.3 + Math.cos(t * 0.3) * 0.05);
      const glow = ctx.createRadialGradient(lx, ly, 8, lx, ly, width * 0.55);
      glow.addColorStop(0, 'rgba(255, 248, 232, 0.18)');
      glow.addColorStop(1, 'rgba(255, 248, 232, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      if (isVisible) {
        rafId = requestAnimationFrame(draw);
      } else {
        rafId = 0;
      }
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && !rafId) {
          rafId = requestAnimationFrame(draw);
        } else if (!isVisible && rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { rootMargin: '120px 0px' }
    );
    io.observe(canvas);

    rafId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      ro.disconnect();
    };
  }, [item]);

  return (
    <div className="showcase-canvas-wrap">
      <canvas
        ref={canvasRef}
        className="showcase-canvas"
        aria-label={`${item.title} moving fabric swatch`}
      />
      <span className="showcase-badge">{item.badge}</span>
    </div>
  );
}

export default function ProductShowcase({ onEnquireProduct }) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const visibleProducts =
    selectedCategory === 'All'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === selectedCategory);

  const handleEnquire = (item) => {
    if (typeof onEnquireProduct === 'function') {
      onEnquireProduct(item);
    } else {
      const el = document.getElementById('contact') || document.getElementById('top');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="collection"
      className="showcase-section"
      aria-label="Textile Collection Showcase"
    >
      <div className="showcase-inner">
        <header className="showcase-header">
          <div>
            <h2 className="showcase-headline">
              Woven Swatches,
              <br />
              <em>Made to Move.</em>
            </h2>
          </div>

          <div className="showcase-right">
            <p className="showcase-intro">
              Explore our signature shirting, yarn-dyed check, and natural blend
              swatches in gentle studio motion, or filter by construction and enquire on
              bulk mill lots.
            </p>

            <div className="showcase-filters" role="tablist" aria-label="Filter Swatches">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === cat}
                  className={`showcase-filter-btn ${
                    selectedCategory === cat ? 'is-active' : ''
                  }`}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </header>

        <div className="showcase-grid">
          {visibleProducts.map((item) => (
            <article key={item.id} className="showcase-card">
              <GentleClothCanvas item={item} />

              <div className="showcase-meta">
                <span className="showcase-spec">{item.spec}</span>
                <h3 className="showcase-title">{item.title}</h3>
                <p className="showcase-desc">{item.description}</p>

                <button
                  type="button"
                  className="showcase-card-btn"
                  onClick={() => handleEnquire(item)}
                >
                  <span>Enquire Quality</span>
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}