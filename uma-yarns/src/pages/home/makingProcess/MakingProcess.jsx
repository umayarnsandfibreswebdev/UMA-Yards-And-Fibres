import React, { useEffect, useRef, useState } from 'react';
import { PROCESS_STAGES as STAGES } from './makingProcessData';
import MakingProcessScene from './MakingProcessScene';
import './MakingProcess.css';

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

export default function MakingProcess() {
  const trackRef = useRef(null);
  const progressRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    let raf = null;

    const update = () => {
      raf = null;
      const el = trackRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const range = Math.max(el.offsetHeight - window.innerHeight, 1);
      const p = clamp(-rect.top / range, 0, 1);
      progressRef.current = p;

      const idx = clamp(Math.floor(p * STAGES.length), 0, STAGES.length - 1);
      setActiveIndex((prev) => (prev === idx ? prev : idx));
      const pct = Math.round(p * 100);
      setPercent((prev) => (prev === pct ? prev : pct));
    };

    const onScroll = () => {
      if (raf === null) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      if (raf !== null) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const jumpToStage = (i) => {
    const el = trackRef.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const range = Math.max(el.offsetHeight - window.innerHeight, 1);
    window.scrollTo({
      top: top + range * (i / STAGES.length) + 4,
      behavior: 'smooth',
    });
  };

  const stage = STAGES[activeIndex];

  return (
    <section id="process" className="making-section" aria-label="Manufacturing and Spinning Process">
      <div
        ref={trackRef}
        className="making-track"
        style={{ height: `${STAGES.length * 100}vh` }}
      >
        <div className="making-sticky">
          <div className="making-copy">

            <h2 className="making-headline">
              One Continuous Thread,
              <br />
              <em>From Raw Bale to Export Loom.</em>
            </h2>

            <div key={stage.id} className="making-stage-card" aria-live="polite">
              <div className="making-stage-meta">
                <span>
                  {stage.step} / {String(STAGES.length).padStart(2, '0')}
                </span>
              </div>
              <h3 className="making-stage-title">{stage.title}</h3>
              <p className="making-stage-subtitle">{stage.subtitle}</p>
              <p className="making-stage-desc">{stage.description}</p>

              <dl className="making-telemetry">
                {stage.telemetry.map((item) => (
                  <div key={item.label}>
                    <dt>{item.label}</dt>
                    <dd>{item.value}</dd>
                  </div>
                ))}
              </dl>

              <ul className="making-specs">
                {stage.specs.map((spec) => (
                  <li key={spec}>{spec}</li>
                ))}
              </ul>
            </div>

            <div className="making-progress" aria-hidden="true">
              <span style={{ transform: `scaleX(${percent / 100})` }} />
            </div>

            <nav className="making-stage-nav" aria-label="Jump to process stage">
              {STAGES.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  className={`making-stage-jump ${idx === activeIndex ? 'is-current' : ''}`}
                  aria-current={idx === activeIndex ? 'step' : undefined}
                  onClick={() => jumpToStage(idx)}
                >
                  {s.step} · {s.nav}
                </button>
              ))}
            </nav>
          </div>

          <div className="making-scene-wrap">
            <MakingProcessScene progressRef={progressRef} />
            <div className="making-scene-hud" aria-hidden="true">
              
              <span className="making-scene-hint">Scroll to unspool</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}