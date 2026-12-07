import { useEffect, useRef } from 'react';

const IMG_W = 1376;
const IMG_H = 768;

function sampleCatmullRom(points, segments) {
  const n = points.length;
  const out = new Array(segments);
  for (let s = 0; s < segments; s++) {
    const u = (s / (segments - 1)) * (n - 1);
    const i = Math.min(Math.floor(u), n - 2);
    const t = u - i;

    const p0 = points[Math.max(i - 1, 0)];
    const p1 = points[i];
    const p2 = points[Math.min(i + 1, n - 1)];
    const p3 = points[Math.min(i + 2, n - 1)];

    const t2 = t * t;
    const t3 = t2 * t;

    out[s] = {
      x:
        0.5 *
        (2 * p1.x +
          (-p0.x + p2.x) * t +
          (2 * p0.x - 5 * p1.x + 4 * p2.x - p3.x) * t2 +
          (-p0.x + 3 * p1.x - 3 * p2.x + p3.x) * t3),
      y:
        0.5 *
        (2 * p1.y +
          (-p0.y + p2.y) * t +
          (2 * p0.y - 5 * p1.y + 4 * p2.y - p3.y) * t2 +
          (-p0.y + 3 * p1.y - 3 * p2.y + p3.y) * t3),
      h:
        0.5 *
        (2 * p1.h +
          (-p0.h + p2.h) * t +
          (2 * p0.h - 5 * p1.h + 4 * p2.h - p3.h) * t2 +
          (-p0.h + 3 * p1.h - 3 * p2.h + p3.h) * t3),
      u: s / (segments - 1),
    };
  }
  return out;
}

export default function YarnOverlay({ objectPositionX = 0.62, objectPositionY = 0.5 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = null;

    const targetPointer = { x: -9999, y: -9999, active: false };
    const smoothPointer = { x: -9999, y: -9999, strength: 0 };

    function resize() {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
    }

    function onPointerMove(e) {
      const rect = canvas.getBoundingClientRect();
      const nx = e.clientX - rect.left;
      const ny = e.clientY - rect.top;
      const inside = nx >= 0 && nx <= rect.width && ny >= 0 && ny <= rect.height;
      if (inside) {
        if (!targetPointer.active) {
          smoothPointer.x = nx;
          smoothPointer.y = ny;
        }
        targetPointer.x = nx;
        targetPointer.y = ny;
      }
      targetPointer.active = inside;
    }

    function onPointerLeave() {
      targetPointer.active = false;
    }

    // Pre-sampled smooth curves in 1376x768 image coordinates
    const mainBaseSamples = sampleCatmullRom(
      [
        { x: 820, y: 416, h: 14 }, // Bore center (locked)
        { x: 778, y: 424, h: 14 },
        { x: 702, y: 468, h: 9 },
        { x: 645, y: 538, h: 4 },
        { x: 550, y: 618, h: 3 },
        { x: 405, y: 648, h: 2.5 },
        { x: 280, y: 622, h: 2 },
        { x: 262, y: 582, h: 3 },
        { x: 355, y: 562, h: 3.5 },
        { x: 472, y: 618, h: 2.5 },
        { x: 410, y: 678, h: 2 },
        { x: 245, y: 656, h: 2 },
        { x: 105, y: 614, h: 2.5 },
        { x: -30, y: 622, h: 2.5 },
      ],
      240
    );

    const upperBaseSamples = sampleCatmullRom(
      [
        { x: 874, y: 294, h: 12 }, // Wound cotton seam (locked)
        { x: 928, y: 210, h: 22 },
        { x: 1045, y: 174, h: 26 },
        { x: 1180, y: 222, h: 22 },
        { x: 1295, y: 248, h: 16 },
        { x: 1405, y: 236, h: 14 },
      ],
      130
    );

    const lowerBaseSamples = sampleCatmullRom(
      [
        { x: 942, y: 465, h: 8 },
        { x: 1018, y: 492, h: 5 },
        { x: 1110, y: 538, h: 3 },
        { x: 1185, y: 576, h: 2 },
      ],
      80
    );

    const mainWorking = mainBaseSamples.map((p) => ({ ...p }));
    const upperWorking = upperBaseSamples.map((p) => ({ ...p }));
    const lowerWorking = lowerBaseSamples.map((p) => ({ ...p }));

    function getCoverTransform() {
      const posX = width <= 720 ? 0.68 : objectPositionX;
      const posY = width <= 720 ? 0.56 : objectPositionY;
      const scale = Math.max(width / IMG_W, height / IMG_H);
      const drawW = IMG_W * scale;
      const drawH = IMG_H * scale;
      const offsetX = (width - drawW) * posX;
      const offsetY = (height - drawH) * posY;
      return { scale, offsetX, offsetY };
    }

    /**
     * Applies a smooth continuous traveling wave along the thread + a gentle,
     * lag-free Gaussian hover lift when the pointer touches the strand.
     */
    function applyWaveAndHover(baseSamples, outSamples, t, scale, offsetX, offsetY, cfg) {
      const len = baseSamples.length;
      const hoverSigmaSq = 2 * 64 * 64;

      for (let i = 0; i < len; i++) {
        const b = baseSamples[i];
        const out = outSamples[i];

        if (prefersReducedMotion) {
          out.x = offsetX + b.x * scale;
          out.y = offsetY + b.y * scale;
          out.h = b.h * scale;
          continue;
        }

        // Smooth taper to zero right where thread emerges from spool
        const anchorTaper = Math.min(1, b.u * 5.5);
        const smoothEnv = anchorTaper * anchorTaper * (3 - 2 * anchorTaper);

        // Continuous traveling wave along the length of the thread
        const primaryWave =
          Math.sin(b.u * cfg.waves * Math.PI * 2 - t * cfg.speed) * cfg.amp;
        const gentleSwell =
          Math.sin(b.u * cfg.waves * 0.65 * Math.PI * 2 - t * cfg.speed * 0.62 + 1.1) *
          (cfg.amp * 0.42);

        const waveOffsetY = (primaryWave + gentleSwell) * smoothEnv;
        const waveOffsetX =
          Math.cos(b.u * cfg.waves * Math.PI * 2 - t * cfg.speed) * (cfg.amp * 0.25) * smoothEnv;

        let sx = offsetX + (b.x + waveOffsetX) * scale;
        let sy = offsetY + (b.y + waveOffsetY) * scale;
        let sh = (b.h + primaryWave * 0.22) * scale;

        // Smooth Gaussian hover lift when cursor touches/brushes near the thread
        if (smoothPointer.strength > 0.002) {
          const dx = sx - smoothPointer.x;
          const dy = sy - smoothPointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < hoverSigmaSq * 4.5) {
            const influence =
              smoothPointer.strength * Math.exp(-distSq / hoverSigmaSq) * smoothEnv;
            // Gentle upward hover lift + soft localized ripple wave
            const lift = 11.5 * Math.min(1.25, Math.max(0.75, scale));
            const touchRipple = Math.sin(b.u * 26 - t * 4.2) * 2.8 * Math.max(0.7, scale);
            sy -= influence * lift - influence * touchRipple;
            sh += influence * 13 * Math.max(0.75, scale);
          }
        }

        out.x = sx;
        out.y = sy;
        out.h = sh;
      }
    }

    /**
     * Renders realistic multi-ply twisted spun yarn with soft cast shadow,
     * warm micro-fibre halo, and Z-twist helical ply ridges.
     */
    function drawSpunYarn(pts, scale, offsetY, baseThickness, opacity = 1) {
      const len = pts.length;
      const arcDist = new Float32Array(len);

      let totalDist = 0;
      for (let i = 1; i < len; i++) {
        totalDist += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
        arcDist[i] = totalDist;
      }

      const threadW = Math.max(1.4, baseThickness * scale);

      // 1. Soft sunlit cast shadow resting on the linen below
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      for (let i = 0; i < len; i++) {
        const p = pts[i];
        const sx = p.x + p.h * 0.42;
        const sy = p.y + p.h * 0.82 + 2.2 * scale;
        if (i === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      }
      ctx.strokeStyle = `rgba(88, 56, 26, ${0.21 * opacity})`;
      ctx.lineWidth = threadW * 1.4;
      ctx.filter = `blur(${Math.max(1.2, 2.3 * scale)}px)`;
      ctx.stroke();
      ctx.restore();

      // 2. Subtle warm micro-fuzz halo around the spun thread
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      for (let i = 0; i < len; i++) {
        if (i === 0) ctx.moveTo(pts[i].x, pts[i].y);
        else ctx.lineTo(pts[i].x, pts[i].y);
      }
      ctx.strokeStyle = `rgba(214, 174, 102, ${0.24 * opacity})`;
      ctx.lineWidth = threadW * 1.85;
      ctx.stroke();

      // 3. Rich bronze-gold spun core
      ctx.strokeStyle = `rgba(146, 104, 42, ${0.92 * opacity})`;
      ctx.lineWidth = threadW * 1.12;
      ctx.stroke();

      // 4. Midtone antique gold strand
      const bodyGrad = ctx.createLinearGradient(0, offsetY, width, offsetY + IMG_H * scale);
      bodyGrad.addColorStop(0, `rgba(196, 152, 74, ${0.94 * opacity})`);
      bodyGrad.addColorStop(0.5, `rgba(219, 178, 98, ${0.98 * opacity})`);
      bodyGrad.addColorStop(1, `rgba(176, 132, 56, ${0.92 * opacity})`);
      ctx.strokeStyle = bodyGrad;
      ctx.lineWidth = threadW * 0.85;
      ctx.stroke();
      ctx.restore();

      // 5. Z-twist 2-ply helical fibre notches & sunlit silk crests along arc length
      const twistPitch = Math.max(3.6, 5.2 * scale);
      let nextTwistAt = 0;

      ctx.save();
      ctx.lineCap = 'round';
      for (let i = 1; i < len - 1; i++) {
        if (arcDist[i] < nextTwistAt) continue;
        nextTwistAt = arcDist[i] + twistPitch * 0.5;

        const prev = pts[i - 1];
        const curr = pts[i];
        const next = pts[i + 1];

        const dx = next.x - prev.x;
        const dy = next.y - prev.y;
        const mag = Math.hypot(dx, dy) || 1;
        const tx = dx / mag;
        const ty = dy / mag;
        const nx = -ty;
        const ny = tx;

        const phase = (arcDist[i] / twistPitch) * Math.PI * 2;
        const isCrest = Math.sin(phase) >= 0;

        const halfW = threadW * 0.62;
        const slant = threadW * 0.48;
        const x1 = curr.x - nx * halfW - tx * slant;
        const y1 = curr.y - ny * halfW - ty * slant;
        const x2 = curr.x + nx * halfW + tx * slant;
        const y2 = curr.y + ny * halfW + ty * slant;

        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);

        if (isCrest) {
          ctx.strokeStyle = `rgba(255, 242, 198, ${0.62 * opacity})`;
          ctx.lineWidth = Math.max(0.75, threadW * 0.42);
        } else {
          ctx.strokeStyle = `rgba(104, 68, 22, ${0.42 * opacity})`;
          ctx.lineWidth = Math.max(0.65, threadW * 0.34);
        }
        ctx.stroke();
      }
      ctx.restore();
    }

    const startTime = performance.now();

    function render(now) {
      const t = prefersReducedMotion ? 0 : (now - startTime) * 0.001;
      const { scale, offsetX, offsetY } = getCoverTransform();

      // Smoothly damp pointer coordinates & hover activation strength (no sudden snaps)
      if (targetPointer.active) {
        smoothPointer.x += (targetPointer.x - smoothPointer.x) * 0.14;
        smoothPointer.y += (targetPointer.y - smoothPointer.y) * 0.14;
        smoothPointer.strength += (1 - smoothPointer.strength) * 0.1;
      } else {
        smoothPointer.strength += (0 - smoothPointer.strength) * 0.06;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      applyWaveAndHover(mainBaseSamples, mainWorking, t, scale, offsetX, offsetY, {
        waves: 2.8,
        speed: 1.45,
        amp: 4.2,
      });
      applyWaveAndHover(upperBaseSamples, upperWorking, t + 0.8, scale, offsetX, offsetY, {
        waves: 1.6,
        speed: 1.2,
        amp: 3.8,
      });
      applyWaveAndHover(lowerBaseSamples, lowerWorking, t + 1.5, scale, offsetX, offsetY, {
        waves: 1.2,
        speed: 1.25,
        amp: 2.4,
      });

      drawSpunYarn(upperWorking, scale, offsetY, 1.8, 0.9);
      drawSpunYarn(lowerWorking, scale, offsetY, 1.7, 0.85);
      drawSpunYarn(mainWorking, scale, offsetY, 2.25, 0.98);

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(render);
      }
    }

    resize();
    rafId = requestAnimationFrame(render);

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [objectPositionX, objectPositionY]);

  return <canvas ref={canvasRef} className="uma-yarn-canvas" aria-hidden="true" />;
}
