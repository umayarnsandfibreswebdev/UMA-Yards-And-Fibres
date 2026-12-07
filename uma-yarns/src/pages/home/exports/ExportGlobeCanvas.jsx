import React, { useEffect, useRef } from 'react';
import Globe from 'globe.gl';
import { EXPORT_MARKETS, MILL_ORIGIN } from './exportsData';
import './ExportGlobeCanvas.css';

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

export default function ExportGlobeCanvas({ selectedId }) {
  const mountRef = useRef(null);
  const globeRef = useRef(null);

  useEffect(() => {
    const el = mountRef.current;
    if (!el) return;

    const globe = new Globe(el)
      .backgroundColor('rgba(0,0,0,0)')
      // Dark espresso & gold continent aesthetic
      .globeImageUrl(
        'https://cdn.jsdelivr.net/npm/three-globe/example/img/earth-dark.jpg'
      )
      .bumpImageUrl(
        'https://cdn.jsdelivr.net/npm/three-globe/example/img/earth-topology.png'
      )
      .showAtmosphere(true)
      .atmosphereColor('#e6c999')
      .atmosphereAltitude(0.18)
      // Pulsing golden origin ring at Coimbatore
      .ringsData([MILL_ORIGIN])
      .ringLat('lat')
      .ringLng('lng')
      .ringColor(() => (t) => `rgba(244, 211, 152, ${Math.max(0, 1 - t)})`)
      .ringMaxRadius(5.5)
      .ringPropagationSpeed(1.5)
      .ringRepeatPeriod(1500)
      // Glowing location pins
      .pointsData(ALL_POINTS)
      .pointLat('lat')
      .pointLng('lng')
      .pointAltitude((d) => (d.isOrigin ? 0.025 : 0.015))
      .pointRadius((d) => (d.isOrigin ? 0.55 : 0.38))
      .pointColor((d) => (d.isOrigin ? '#fff3d6' : '#e6b873'))
      // Animated curved export lines from Coimbatore
      .arcsData(ALL_ARCS)
      .arcStartLat('startLat')
      .arcStartLng('startLng')
      .arcEndLat('endLat')
      .arcEndLng('endLng')
      .arcAltitudeAutoScale(0.38)
      .arcDashLength(0.45)
      .arcDashGap(0.22)
      .arcDashAnimateTime(2600)
      .arcCurveResolution(64)
      // Subtle city labels
      .labelsData(ALL_POINTS)
      .labelLat('lat')
      .labelLng('lng')
      .labelText('name')
      .labelSize((d) => (d.isOrigin ? 1.45 : 1.05))
      .labelDotRadius(0)
      .labelColor((d) =>
        d.isOrigin ? '#fff4dc' : 'rgba(248, 236, 214, 0.88)'
      )
      .labelAltitude(0.022)
      .labelResolution(2);

    // Tint the dark globe material to warm espresso-bronze
    const mat = globe.globeMaterial();
    if (mat && mat.color) {
      mat.color.set('#5a4634');
      mat.emissive?.set('#1f160f');
      mat.shininess = 18;
    }

    const controls = globe.controls();
    controls.enableZoom = false;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.45;

    // Start centered on Coimbatore & Indian Ocean trade routes
    globe.pointOfView({ lat: 10, lng: 80, altitude: 2.05 }, 0);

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

    globeRef.current = globe;

    return () => {
      ro.disconnect();
      el.removeEventListener('pointerdown', onPointerDown);
      if (typeof globe._destructor === 'function') {
        globe._destructor();
      }
      el.innerHTML = '';
      globeRef.current = null;
    };
  }, []);

  // Highlight selected market arc & smoothly rotate globe to show the route
  useEffect(() => {
    const globe = globeRef.current;
    if (!globe) return;

    globe
      .arcColor((d) =>
        !selectedId || d.marketId === selectedId
          ? ['#fff1cf', '#d49a56']
          : ['rgba(232, 193, 134, 0.25)', 'rgba(184, 138, 82, 0.16)']
      )
      .arcStroke((d) =>
        selectedId && d.marketId === selectedId ? 0.65 : 0.34
      );

    if (!selectedId) {
      globe.controls().autoRotate = true;
      globe.pointOfView({ lat: 10, lng: 80, altitude: 2.05 }, 900);
      return;
    }

    const market = EXPORT_MARKETS.find((m) => m.id === selectedId);
    if (market) {
      const midLat = (MILL_ORIGIN.lat + market.lat) * 0.5;
      let lngDiff = market.lng - MILL_ORIGIN.lng;
      if (lngDiff > 180) lngDiff -= 360;
      if (lngDiff < -180) lngDiff += 360;
      const midLng = MILL_ORIGIN.lng + lngDiff * 0.45;

      globe.controls().autoRotate = false;
      globe.pointOfView(
        { lat: midLat, lng: midLng, altitude: market.altitude || 1.95 },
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