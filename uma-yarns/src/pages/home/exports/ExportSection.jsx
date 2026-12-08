import React, { useState } from 'react';
import { EXPORT_MARKETS } from './exportsData';
import ExportGlobeCanvas from './ExportGlobeCanvas';
import './ExportSection.css';

export default function ExportSection() {
  const [selectedId, setSelectedId] = useState(null);

  const activeMarket = EXPORT_MARKETS.find((m) => m.id === selectedId);

  const handleToggleMarket = (id) => {
    setSelectedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="exports"
      className="exports-section"
      aria-label="Global Presence and Export Markets"
    >
      <div className="exports-inner">
        <header className="exports-header">
          <div>
            <div className="exports-kicker">
              <span>Global Presence</span>
              <span className="exports-kicker-line" aria-hidden="true" />
            </div>
            <h2 className="exports-headline">
              Where We <em>Supply &amp; Export.</em>
            </h2>
          </div>

        </header>

        <div className="exports-stage">
          <ExportGlobeCanvas
            selectedId={selectedId}
            onSelectMarket={handleToggleMarket}
          />

          <div className="exports-copy-col">
            <h3 className="exports-subhead">
              From Coimbatore to the <em>World</em>
            </h3>

            <div className="exports-divider" aria-hidden="true">
              <span className="exports-diamond" />
            </div>

            <p className="exports-body">
              With a strong global footprint, we supply premium quality yarns
              and fabrics to leading brands and manufacturers across continents.
            </p>

            <nav
              className="exports-markets-nav"
              aria-label="Select Export Market on Globe"
            >
              {EXPORT_MARKETS.map((market, index) => {
                const isActive = market.id === selectedId;
                return (
                  <span key={market.id} className="exports-market-item">
                    <button
                      type="button"
                      className={`exports-market-btn ${
                        isActive ? 'is-active' : ''
                      }`}
                      onClick={() => handleToggleMarket(market.id)}
                      aria-pressed={isActive}
                    >
                      {market.name}
                    </button>
                    {index < EXPORT_MARKETS.length - 1 && (
                      <span className="exports-pipe" aria-hidden="true">
                        |
                      </span>
                    )}
                  </span>
                );
              })}
            </nav>

            <div className="exports-route-note" aria-live="polite">
              {activeMarket ? (
                <>
                  <span className="exports-route-kicker">
                    Coimbatore → {activeMarket.name} · {activeMarket.sublabel}
                  </span>
                  <span className="exports-route-detail">
                    {activeMarket.focus}
                  </span>
                </>
              ) : (
                <>
                  <span className="exports-route-kicker">
                    Origin · Coimbatore, Tamil Nadu (11.02° N, 76.96° E)
                  </span>
                  <span className="exports-route-detail">
                    Click any market above to focus the trade route on the
                    globe, or drag to spin freely.
                  </span>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}