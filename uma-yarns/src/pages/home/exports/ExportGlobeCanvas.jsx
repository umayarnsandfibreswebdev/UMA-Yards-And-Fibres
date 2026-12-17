import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import Globe from 'globe.gl';
import countriesData from './countries.json';
import { EXPORT_MARKETS, MILL_ORIGIN } from './exportsData';
import './ExportGlobeCanvas.css';

const ISO_TO_MARKET_ID = {
  IND: 'india',
  SGP: 'singapore',
  MYS: 'malaysia',
  LKA: 'sri-lanka',
  MEX: 'mexico',
  ZAF: 'south-africa',
};

const ALL_ARCS = EXPORT_MARKETS.flatMap((market) =>
  market.points.map((pt) => ({
    marketId: market.id,
    name: pt.name,
    startLat: MILL_ORIGIN.lat,
    startLng: MILL_ORIGIN.lng,
    endLat: pt.lat,
    endLng: pt.lng,
  }))
);

const ALL_POINTS = [
  {
    lat: MILL_ORIGIN.lat,
    lng: MILL_ORIGIN.lng,
    name: 'Coimbatore',
    isOrigin: true,
    marketId: 'origin',
  },
  ...EXPORT_MARKETS.flatMap((market) =>
    market.points.map((pt) => ({
      lat: pt.lat,
      lng: pt.lng,
      name: pt.name,
      isOrigin: false,
      marketId: market.id,
    }))
  ),
];

const COUNTRY_MARKERS = [
  {
    id: 'origin',
    label: 'Coimbatore (Mill)',
    lat: MILL_ORIGIN.lat,
    lng: MILL_ORIGIN.lng,
    isOrigin: true,
    dir: 'dir-w',
  },
  {
    id: 'india',
    label: 'India',
    lat: 21.0,
    lng: 72.8,
    isOrigin: false,
    dir: 'dir-nw',
  },
  {
    id: 'singapore',
    label: 'Singapore',
    lat: 1.3521,
    lng: 103.8198,
    isOrigin: false,
    dir: 'dir-sw',
  },
  {
    id: 'malaysia',
    label: 'Malaysia',
    lat: 4.8,
    lng: 103.4,
    isOrigin: false,
    dir: 'dir-ne',
  },
  {
    id: 'sri-lanka',
    label: 'Sri Lanka',
    lat: 7.4,
    lng: 81.4,
    isOrigin: false,
    dir: 'dir-se',
  },
  {
    id: 'mexico',
    label: 'Mexico',
    lat: 21.5,
    lng: -105.0,
    isOrigin: false,
    dir: 'dir-sw',
  },
  {
    id: 'south-africa',
    label: 'South Africa',
    lat: -31.5,
    lng: 24.5,
    isOrigin: false,
    dir: 'dir-s',
  },
];

export default function ExportGlobeCanvas({ selectedId, onSelectMarket }) {
  const mountRef = useRef(null);
  const globeRef = useRef(null);
  const onSelectRef = useRef(onSelectMarket);

  useEffect(() => {
    onSelectRef.current = onSelectMarket;
  }, [onSelectMarket]);

  useEffect(() => {
    const el = mountRef.current;
    if (!el) return;

    const globe = new Globe(el)
      .backgroundColor('rgba(0,0,0,0)')
      .showAtmosphere(true)
      .atmosphereColor('#d8b47c')
      .atmosphereAltitude(0.15)
      .showGraticules(true)
      // Vector country polygons: warm ivory continents on deep espresso ocean, export countries in terracotta
      .polygonsData(countriesData.features)
      .polygonGeoJsonGeometry((d) => d.geometry)
      .polygonAltitude((d) => {
        const mId = ISO_TO_MARKET_ID[d.properties.iso];
        return mId ? 0.015 : 0.007;
      })
      .polygonCapColor((d) => {
        const mId = ISO_TO_MARKET_ID[d.properties.iso];
        return mId ? '#b85d34' : '#e5d8c3';
      })
      .polygonSideColor((d) => {
        const mId = ISO_TO_MARKET_ID[d.properties.iso];
        return mId ? '#7c391c' : '#b7a68d';
      })
      .polygonStrokeColor((d) => {
        const mId = ISO_TO_MARKET_ID[d.properties.iso];
        return mId ? '#f7e6ca' : 'rgba(36, 30, 24, 0.45)';
      })
      .polygonLabel((d) => {
        const mId = ISO_TO_MARKET_ID[d.properties.iso];
        const tag = mId ? ' · Export Market' : '';
        return `<div class="globe-tooltip">${d.properties.name}${tag}</div>`;
      })
      .onPolygonClick((d) => {
        const mId = ISO_TO_MARKET_ID[d.properties.iso];
        if (mId && typeof onSelectRef.current === 'function') {
          onSelectRef.current(mId);
        }
      })
      // Pulsing golden origin ring at Coimbatore
      .ringsData([MILL_ORIGIN])
      .ringLat('lat')
      .ringLng('lng')
      .ringColor(() => (t) => `rgba(255, 241, 207, ${Math.max(0, 1 - t)})`)
      .ringMaxRadius(6)
      .ringPropagationSpeed(1.6)
      .ringRepeatPeriod(1500)
      // Elevated 3D location pins
      .pointsData(ALL_POINTS)
      .pointLat('lat')
      .pointLng('lng')
      .pointAltitude((d) => (d.isOrigin ? 0.045 : 0.028))
      .pointRadius((d) => (d.isOrigin ? 0.52 : 0.36))
      .pointColor((d) => (d.isOrigin ? '#fff5dc' : '#f2c177'))
      // Animated curved trade arcs from Coimbatore
      .arcsData(ALL_ARCS)
      .arcStartLat('startLat')
      .arcStartLng('startLng')
      .arcEndLat('endLat')
      .arcEndLng('endLng')
      .arcAltitudeAutoScale(0.36)
      .arcDashLength(0.48)
      .arcDashGap(0.1)
      .arcDashAnimateTime(1600)
      .arcCurveResolution(64)
      // Crisp interactive HTML country callouts placed in open ocean space beside each country
      .htmlElementsData(COUNTRY_MARKERS)
      .htmlLat('lat')
      .htmlLng('lng')
      .htmlAltitude((d) => (d.isOrigin ? 0.05 : 0.032))
      .htmlElement((d) => {
        const anchor = document.createElement('div');
        anchor.className = 'globe-pin-anchor';

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `globe-pin ${d.dir} ${d.isOrigin ? 'is-origin' : ''}`;
        btn.dataset.marketId = d.id;
        btn.innerHTML = `<span class="globe-pin-stem"></span><span class="globe-pin-label">${d.label}</span>`;
        if (!d.isOrigin) {
          btn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (typeof onSelectRef.current === 'function') {
              onSelectRef.current(d.id);
            }
          });
        }

        anchor.appendChild(btn);
        return anchor;
      });

    // Deep warm espresso-charcoal ocean sphere
    const mat = globe.globeMaterial();
    if (mat) {
      mat.color?.set('#25201c');
      mat.emissive?.set('#14100d');
      mat.roughness = 0.85;
      mat.metalness = 0.05;
    }

    // Even, warm studio lighting so continents & country borders stay bright and crisp
    const ambient = new THREE.AmbientLight(0xfff7ea, 1.55);
    const keyLight = new THREE.DirectionalLight(0xfff3de, 1.3);
    keyLight.position.set(1.5, 1.2, 2);
    const rimLight = new THREE.DirectionalLight(0xe5cfb0, 0.6);
    rimLight.position.set(-2, -1, 1);
    globe.lights([ambient, keyLight, rimLight]);

    const controls = globe.controls();
    controls.enableZoom = false;
    controls.autoRotate = false;
    controls.autoRotateSpeed = 0;

    if (typeof globe.renderer === 'function') {
      const r = globe.renderer();
      r?.setPixelRatio?.(Math.min(window.devicePixelRatio || 1, 1.5));
    }

    // Start centered on Coimbatore & Indian Ocean trade routes
    globe.pointOfView({ lat: 12, lng: 80, altitude: 1.9 }, 0);

    const onPointerDown = () => {
      controls.autoRotate = false;
    };
    el.addEventListener('pointerdown', onPointerDown);

    const resize = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        globe.width(rect.width).height(rect.height);
      }
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(el);

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          globe.resumeAnimation?.();
        } else {
          globe.pauseAnimation?.();
        }
      },
      { rootMargin: '80px 0px' }
    );
    io.observe(el);

    globeRef.current = globe;

    return () => {
      io.disconnect();
      ro.disconnect();
      el.removeEventListener('pointerdown', onPointerDown);
      if (typeof globe._destructor === 'function') {
        globe._destructor();
      }
      el.innerHTML = '';
      globeRef.current = null;
    };
  }, []);

  // Highlight selected market country, arcs, pins & focus camera
  useEffect(() => {
    const globe = globeRef.current;
    const mountEl = mountRef.current;
    if (!globe) return;

    globe
      .polygonAltitude((d) => {
        const mId = ISO_TO_MARKET_ID[d.properties.iso];
        if (!mId) return 0.007;
        return selectedId && mId === selectedId ? 0.028 : 0.015;
      })
      .polygonCapColor((d) => {
        const mId = ISO_TO_MARKET_ID[d.properties.iso];
        if (!mId) return '#e5d8c3';
        if (!selectedId) return '#b85d34';
        return mId === selectedId ? '#e07442' : 'rgba(184, 93, 52, 0.5)';
      })
      .polygonStrokeColor((d) => {
        const mId = ISO_TO_MARKET_ID[d.properties.iso];
        if (!mId) return 'rgba(36, 30, 24, 0.45)';
        return selectedId && mId === selectedId ? '#fff6e4' : '#f7e6ca';
      })
      .pointColor((d) => {
        if (d.isOrigin) return '#fff5dc';
        if (!selectedId || d.marketId === selectedId) return '#ffd793';
        return 'rgba(242, 193, 119, 0.35)';
      })
      .arcColor((d) =>
        !selectedId || d.marketId === selectedId
          ? ['#fff3d6', '#e0894f']
          : ['rgba(232, 193, 134, 0.2)', 'rgba(184, 138, 82, 0.14)']
      )
      .arcStroke((d) =>
        selectedId && d.marketId === selectedId ? 0.68 : 0.36
      );

    // Update pulsing rings (origin + active export market)
    const activeMarket = EXPORT_MARKETS.find((m) => m.id === selectedId);
    globe.ringsData(
      activeMarket
        ? [MILL_ORIGIN, { lat: activeMarket.lat, lng: activeMarket.lng }]
        : [MILL_ORIGIN]
    );

    // Toggle active class on HTML marker badges
    if (mountEl) {
      mountEl.querySelectorAll('.globe-pin').forEach((node) => {
        const id = node.dataset.marketId;
        node.classList.toggle('is-active', Boolean(selectedId && id === selectedId));
        node.classList.toggle(
          'is-dimmed',
          Boolean(selectedId && id !== selectedId && id !== 'origin')
        );
      });
    }

    if (!selectedId) {
      globe.controls().autoRotate = true;
      globe.pointOfView({ lat: 12, lng: 80, altitude: 1.9 }, 900);
      return;
    }

    if (activeMarket) {
      const midLat = (MILL_ORIGIN.lat + activeMarket.lat) * 0.5;
      let lngDiff = activeMarket.lng - MILL_ORIGIN.lng;
      if (lngDiff > 180) lngDiff -= 360;
      if (lngDiff < -180) lngDiff += 360;
      const midLng = MILL_ORIGIN.lng + lngDiff * 0.45;

      globe.controls().autoRotate = false;
      globe.pointOfView(
        { lat: midLat, lng: midLng, altitude: activeMarket.altitude || 1.85 },
        950
      );
    }
  }, [selectedId]);

  return (
    <div className="globe-stage">
      <div
        ref={mountRef}
        className="globe-webgl-mount"
        aria-label="Animated 3D globe showing export routes from Coimbatore"
      />
    </div>
  );
}
