import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { PROCESS_STAGES as STAGES } from './makingProcessData';
import './MakingProcess.css';

const MakingProcessScene = lazy(() => import('./MakingProcessScene'));

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

// Mirrors STATION_T / STATION_SIDE in MakingProcessScene
const STATION_T = [0.1, 0.3, 0.5, 0.7, 0.9];
const PHOTO_ON_RIGHT = [false, true, false, true, false];

function getReachedStageIndex(p) {
  for (let i = STATION_T.length - 1; i >= 0; i--) {
    if (p >= STATION_T[i] - 0.005) return i;
  }
  return -1;
}

export default function MakingProcess() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const progressRef = useRef(0);
  const captionRefs = useRef([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [reachedIndex, setReachedIndex] = useState(-1);
  const [sceneReady, setSceneReady] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || sceneReady) return undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSceneReady(true);
          io.disconnect();
        }
      },
      { rootMargin: '450px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [sceneReady]);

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

      const reached = getReachedStageIndex(p);
      setReachedIndex((prev) => (prev === reached ? prev : reached));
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
      ref={sectionRef}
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
              </div>
            <h2 className="making-headline">
              From Raw Bale <em>to Dyed Finish.</em>
            </h2>
          </header>

          <div className="making-scene-wrap">
            {sceneReady && (
              <Suspense fallback={null}>
                <MakingProcessScene
                  progressRef={progressRef}
                  captionRefs={captionRefs}
                />
              </Suspense>
            )}

            <div className="making-scene-hud" aria-hidden="true">
              <span className="making-scene-stage-tag">
                {stage.step} / {String(STAGES.length).padStart(2, '0')}
              </span>
              <span className="making-scene-hint">Scroll to unspool</span>
            </div>

            {STAGES.map((s, idx) => {
              const isReached = idx <= reachedIndex;
              const isCurrentMobile = idx === activeIndex && isReached;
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
                    isReached ? 'is-reached' : ''
                  } ${isCurrentMobile ? 'is-mobile-active' : ''}`}
                  aria-hidden={!isReached}
                >
                  <div className="making-caption-progress" aria-hidden="true">
                    <span
                      className="making-caption-progress-fill"
                      style={{ width: `${((idx + 1) / STAGES.length) * 100}%` }}
                    />
                  </div>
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
