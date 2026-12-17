import React, { useEffect, useRef, useState } from 'react';
import './MaintenanceBanner.css';

export default function MaintenanceBanner() {
  const [dismissed, setDismissed] = useState(false);
  const barRef = useRef(null);

  useEffect(() => {
    if (dismissed) {
      document.documentElement.style.setProperty('--banner-h', '0px');
      return undefined;
    }

    const el = barRef.current;
    if (!el) return undefined;

    const syncHeight = () => {
      document.documentElement.style.setProperty('--banner-h', `${el.offsetHeight}px`);
    };

    syncHeight();
    const ro = new ResizeObserver(syncHeight);
    ro.observe(el);

    return () => {
      ro.disconnect();
      document.documentElement.style.setProperty('--banner-h', '0px');
    };
  }, [dismissed]);

  if (dismissed) return null;

  return (
    <div
      ref={barRef}
      className="uma-maint-bar"
      role="status"
      aria-live="polite"
    >
      <div className="uma-maint-inner">
        <span className="uma-maint-dot" aria-hidden="true" />
        <p className="uma-maint-text">
          <strong>Under Maintenance:</strong> Catalogue updates in progress —{' '}
          <span className="uma-maint-extra">bulk enquiries &amp; WhatsApp (+91 96007 18522) remain open.</span>
          <span className="uma-maint-short">enquiries &amp; WhatsApp open.</span>
        </p>
      </div>

      <button
        type="button"
        className="uma-maint-close"
        aria-label="Dismiss maintenance notice"
        onClick={() => setDismissed(true)}
      >
        ×
      </button>
    </div>
  );
}
