import React, { useEffect, useRef, useState } from 'react';
import { PROCESS_STAGES as STAGES } from './makingProcessData';
import MakingProcessScene from './MakingProcessScene';
import './MakingProcess.css';

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

// Mirrors STATION_SIDE in MakingProcessScene: odd index is on the right, even is on the left
const PHOTO_ON_RIGHT = [false, true, false, true];

export default function MakingProcess() {
  const trackRef = useRef(null);
  const progressRef = useRef(0);
  const captionRefs = useRef([]);
  const [activeIndex, setActiveIndex] = useState(0);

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

  const stage = STAGES[activeIndex];

  return (
    <section
      id="process"
      className="making-section"
      aria-label="Manufacturing and Spinning Process"
    >
      <div
        ref={trackRef}
        className="making-track"
        style={{ height: `${STAGES.length * 100}vh` }}
      >
        <div className="making-sticky">
          <header className="making-section-header">
            <div className="making-kicker">
              <span>Spinning &amp; Weaving Process</span>
              <span className="making-kicker-line" aria-hidden="true" />
            </div>
            <h2 className="making-headline">
              From Raw Bale <em>to Export Loom.</em>
            </h2>
          </header>

          <div className="making-scene-wrap">
            <MakingProcessScene
              progressRef={progressRef}
              captionRefs={captionRefs}
            />

            <div className="making-scene-hud" aria-hidden="true">
              <span className="making-scene-stage-tag">
                {stage.step} / {String(STAGES.length).padStart(2, '0')}
              </span>
              <span className="making-scene-hint">Scroll to unspool</span>
            </div>

            {STAGES.map((s, idx) => {
              const isCurrentMobile = idx === activeIndex;
              const sideClass = PHOTO_ON_RIGHT[idx]
                ? 'is-caption-left'
                : 'is-caption-right';

              return (
                <div
                  key={s.id}
                  ref={(el) => {
                    captionRefs.current[idx] = el;
                  }}
                  className={`making-stage-caption ${sideClass} ${
                    isCurrentMobile ? 'is-mobile-active' : ''
                  }`}
                >
                  <h3 className="making-caption-title">{s.title}</h3>
                  <p className="making-caption-sub">{s.subtitle}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
