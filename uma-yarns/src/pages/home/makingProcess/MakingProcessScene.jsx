import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { PROCESS_STAGES } from './makingProcessData';

const COL = {
  espresso: 0x241e18,
  taupe: 0x8a7d6d,
  terracotta: 0xa85d38,
  brass: 0xb88a52,
  ivory: 0xfaf7f1,
  linen: 0xefe4d2,
};

const STATION_VIDEOS = PROCESS_STAGES.map((s) => s.video);
const STATION_T = [0.1, 0.3, 0.5, 0.7, 0.9];
const STATION_SIDE = [-1, 1, -1, 1, -1];

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const damp = (c, t, rate, dt) => c + (t - c) * (1 - Math.exp(-rate * dt));
const smooth = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

/* The thread path: bends toward each video station along the scroll track */
function buildThreadCurve() {
  const ys = [9.0, 7.2, 5.4, 3.6, 1.8, 0, -1.8, -3.6, -5.4, -7.2, -9.0];
  const xs = [0, -0.85, 0, 0.85, 0, -0.85, 0, 0.85, 0, -0.85, 0];
  return new THREE.CatmullRomCurve3(
    ys.map((y, i) => new THREE.Vector3(xs[i], y, 0)),
    false,
    'centripetal'
  );
}

/* Diagonal twist stripes; scrolling the texture reads as the yarn spinning */
function makeTwistTexture() {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 256;
  const g = c.getContext('2d');
  g.fillStyle = '#E9DBC7';
  g.fillRect(0, 0, 64, 256);
  g.strokeStyle = '#A85D38';
  g.lineWidth = 20;
  for (let i = -2; i <= 3; i++) {
    g.beginPath();
    g.moveTo(i * 32, 256);
    g.lineTo(i * 32 + 160, 0);
    g.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/* Fibre motes that stream from each station into the thread */
function buildMotes(g, side) {
  const COUNT = 36;
  const pos = new Float32Array(COUNT * 3);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const pts = new THREE.Points(
    geo,
    new THREE.PointsMaterial({
      color: COL.taupe,
      size: 0.06,
      transparent: true,
      opacity: 0.65,
      depthWrite: false,
    })
  );
  pts.frustumCulled = false;
  g.add(pts);

  return {
    update(t, speed) {
      for (let i = 0; i < COUNT; i++) {
        const s = (i * 0.618034) % 1;
        const u = (t * 0.18 * speed + s) % 1;
        pos[i * 3] = lerp(side * 3.1, side * 0.9, u);
        pos[i * 3 + 1] =
          Math.sin(s * 23) * 0.45 * (1 - u) + Math.sin(t * 1.2 + s * 9) * 0.05;
        pos[i * 3 + 2] = Math.sin(s * 31) * 0.18;
      }
      geo.attributes.position.needsUpdate = true;
    },
  };
}

/* Apply object-fit: cover UV scaling so any video aspect fits the plaque cleanly */
function applyCoverUV(tex, planeAspect, mediaW, mediaH) {
  if (!mediaW || !mediaH) return;
  const imgAspect = mediaW / mediaH;
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  if (imgAspect > planeAspect) {
    const scaleX = planeAspect / imgAspect;
    tex.repeat.set(scaleX, 1);
    tex.offset.set((1 - scaleX) * 0.5, 0);
  } else {
    const scaleY = imgAspect / planeAspect;
    tex.repeat.set(1, scaleY);
    tex.offset.set(0, (1 - scaleY) * 0.5);
  }
  tex.needsUpdate = true;
}

/* ---- Framed 3D Process Video Station ---- */
function buildVideoStation(g, side, threadX, src, maxAnisotropy) {
  let W = 2.5;
  let H = 3.15;
  const PAD = 0.085;
  let desktopX = threadX + side * ((W * 0.5 + PAD) * 1.04);

  const holder = new THREE.Group();
  holder.position.set(desktopX, 0, 0.02);
  g.add(holder);

  // Subtle warm drop-shadow plane behind the plaque
  const shadowMat = new THREE.MeshBasicMaterial({
    color: COL.espresso,
    transparent: true,
    opacity: 0.12,
    depthWrite: false,
  });
  const shadowPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(W + PAD * 2.2, H + PAD * 2.2),
    shadowMat
  );
  shadowPlane.position.set(0.06, -0.07, -0.08);
  holder.add(shadowPlane);

  // Warm ivory gallery mat backing
  const matBoard = new THREE.Mesh(
    new THREE.BoxGeometry(W + PAD * 2, H + PAD * 2, 0.04),
    new THREE.MeshStandardMaterial({
      color: COL.ivory,
      roughness: 0.85,
      metalness: 0.02,
    })
  );
  matBoard.position.z = -0.02;
  holder.add(matBoard);

  // Thin brass inner trim frame
  const trimMat = new THREE.MeshStandardMaterial({
    color: COL.brass,
    roughness: 0.35,
    metalness: 0.45,
    transparent: true,
    opacity: 0.8,
  });
  const trim = new THREE.Mesh(new THREE.PlaneGeometry(W + 0.04, H + 0.04), trimMat);
  trim.position.z = 0.005;
  holder.add(trim);

  // Video element + WebGL VideoTexture
  const video = document.createElement('video');
  video.src = src;
  video.muted = true;
  video.defaultMuted = true;
  video.loop = true;
  video.playsInline = true;
  video.preload = 'auto';
  video.crossOrigin = 'anonymous';

  const tex = new THREE.VideoTexture(video);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.generateMipmaps = false;
  tex.anisotropy = maxAnisotropy;

  const photoMat = new THREE.MeshBasicMaterial({
    map: tex,
    color: 0xffffff,
    transparent: true,
    opacity: 0.96,
    toneMapped: false,
  });
  const photoPlane = new THREE.Mesh(new THREE.PlaneGeometry(W, H), photoMat);
  photoPlane.position.z = 0.012;
  holder.add(photoPlane);

  const onMeta = () => {
    const vw = video.videoWidth;
    const vh = video.videoHeight;
    if (!vw || !vh) return;
    const videoAspect = vw / vh;
    if (videoAspect >= 1.15) {
      W = 3.15;
      H = clamp(3.15 / videoAspect, 1.75, 2.65);
      shadowPlane.geometry.dispose();
      shadowPlane.geometry = new THREE.PlaneGeometry(W + PAD * 2.2, H + PAD * 2.2);
      matBoard.geometry.dispose();
      matBoard.geometry = new THREE.BoxGeometry(W + PAD * 2, H + PAD * 2, 0.04);
      trim.geometry.dispose();
      trim.geometry = new THREE.PlaneGeometry(W + 0.04, H + 0.04);
      photoPlane.geometry.dispose();
      photoPlane.geometry = new THREE.PlaneGeometry(W, H);
      desktopX = threadX + side * ((W * 0.5 + PAD) * 1.04);
      holder.position.x = desktopX;
    }
    applyCoverUV(tex, W / H, vw, vh);
  };
  video.addEventListener('loadedmetadata', onMeta);

  // Small terracotta anchor dot right on the thread path where it meets the plaque edge
  const pin = new THREE.Mesh(
    new THREE.SphereGeometry(0.06, 16, 12),
    new THREE.MeshBasicMaterial({ color: COL.terracotta })
  );
  pin.position.set(threadX, 0, 0.045);
  g.add(pin);

  let wantsPlay = false;

  return {
    setPlaying(shouldPlay) {
      if (shouldPlay === wantsPlay) return;
      wantsPlay = shouldPlay;
      if (shouldPlay) {
        const p = video.play();
        if (p && typeof p.catch === 'function') p.catch(() => {});
      } else {
        video.pause();
      }
    },
    dispose() {
      video.removeEventListener('loadedmetadata', onMeta);
      video.pause();
      video.removeAttribute('src');
      video.load();
    },
    update(t, dt, e, ptr, isNarrow) {
      const targetScale = lerp(0.92, 1.03, e);
      const nextScale = damp(holder.scale.x, targetScale, 7, dt);
      holder.scale.setScalar(nextScale);

      holder.position.x = isNarrow ? 0 : desktopX;
      holder.position.z = isNarrow ? 0.08 : 0.02;
      pin.visible = !isNarrow;

      // Gentle editorial float & subtle parallax tilt toward pointer
      const baseTiltY = isNarrow ? 0 : -side * 0.08;
      const targetRotY = baseTiltY + ptr.x * 0.07 * (0.4 + e * 0.6);
      const targetRotX = -ptr.y * 0.05 * (0.4 + e * 0.6);
      holder.rotation.y = damp(holder.rotation.y, targetRotY, 6, dt);
      holder.rotation.x = damp(holder.rotation.x, targetRotX, 6, dt);
      holder.position.y = Math.sin(t * 0.9 + side) * 0.05;
      pin.position.y = holder.position.y;

      photoMat.opacity = damp(photoMat.opacity, lerp(0.7, 1.0, e), 8, dt);
      trimMat.opacity = damp(trimMat.opacity, lerp(0.45, 0.95, e), 8, dt);
      shadowMat.opacity = damp(shadowMat.opacity, lerp(0.07, 0.16, e), 8, dt);
    },
  };
}

export default function MakingProcessScene({ progressRef, captionRefs }) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return undefined;

    const reduceMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const motion = reduceMotion ? 0 : 1;

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const maxAnisotropy = Math.min(renderer.capabilities.getMaxAnisotropy() || 1, 8);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 60);
    camera.position.set(0, 1, 9.5);

    scene.add(new THREE.HemisphereLight(0xfffaf0, 0xb9a88e, 1.6));
    const key = new THREE.DirectionalLight(0xfff4e6, 1.4);
    key.position.set(3, 5, 7);
    scene.add(key);

    const curve = buildThreadCurve();

    const threadMap = makeTwistTexture();
    threadMap.repeat.set(14, 1);
    const thread = new THREE.Mesh(
      new THREE.TubeGeometry(curve, 420, 0.045, 12, false),
      new THREE.MeshStandardMaterial({ map: threadMap, roughness: 0.55, metalness: 0.05 })
    );
    scene.add(thread);
    const threadIndexCount = thread.geometry.index.count;
    thread.geometry.setDrawRange(0, 0);

    const head = new THREE.Mesh(
      new THREE.SphereGeometry(0.11, 24, 16),
      new THREE.MeshBasicMaterial({ color: COL.terracotta })
    );
    scene.add(head);

    const stations = STATION_T.map((t, i) => {
      const side = STATION_SIDE[i];
      const stationPt = curve.getPoint(t);
      const g = new THREE.Group();
      g.position.set(0, stationPt.y, 0);
      scene.add(g);
      return {
        t,
        y: stationPt.y,
        side,
        group: g,
        flow: buildMotes(g, side),
        card: buildVideoStation(
          g,
          side,
          stationPt.x,
          STATION_VIDEOS[i],
          maxAnisotropy
        ),
        e: 0,
      };
    });

    /* Ambient dust for depth */
    const dustPos = new Float32Array(70 * 3);
    for (let i = 0; i < 70; i++) {
      dustPos[i * 3] = (Math.random() - 0.5) * 12;
      dustPos[i * 3 + 1] = (Math.random() - 0.5) * 16;
      dustPos[i * 3 + 2] = -3 + Math.random() * 4;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
    const dust = new THREE.Points(
      dustGeo,
      new THREE.PointsMaterial({
        color: COL.taupe,
        size: 0.04,
        transparent: true,
        opacity: 0.35,
        depthWrite: false,
      })
    );
    scene.add(dust);

    const resize = () => {
      const w = Math.max(wrap.clientWidth, 1);
      const h = Math.max(wrap.clientHeight, 1);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);

    const ptr = { x: 0, y: 0 };
    const onMove = (e) => {
      const r = wrap.getBoundingClientRect();
      ptr.x = ((e.clientX - r.left) / r.width) * 2 - 1;
      ptr.y = -(((e.clientY - r.top) / r.height) * 2 - 1);
    };
    const onLeave = () => {
      ptr.x = 0;
      ptr.y = 0;
    };
    wrap.addEventListener('pointermove', onMove);
    wrap.addEventListener('pointerleave', onLeave);

    let visible = true;
    let raf = null;
    const look = new THREE.Vector3(0, 0, 0);
    const camTarget = new THREE.Vector3(0, 0, 9.5);
    const projVec = new THREE.Vector3();
    let clock = 0;
    let last = performance.now();

    const frame = (now) => {
      if (!visible) {
        raf = null;
        return;
      }
      raf = requestAnimationFrame(frame);
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      clock += dt * motion;
      const p = clamp(progressRef.current || 0, 0, 1);

      /* Unspool the thread with scroll */
      const count = Math.floor((threadIndexCount * p) / 6) * 6;
      thread.geometry.setDrawRange(0, count);
      const pt = curve.getPoint(p);
      head.visible = p > 0.001;
      head.position.copy(pt);
      head.scale.setScalar(1 + Math.sin(clock * 4) * 0.08);

      /* Station focus: video cards and motes activate as the thread reaches them */
      const isNarrow = window.innerWidth <= 900 || wrap.clientWidth <= 900;
      let bestE = 0;
      let bestSide = 0;
      stations.forEach((st) => {
        st.e = smooth(0.22, 0, Math.abs(p - st.t));
        if (st.e > bestE) {
          bestE = st.e;
          bestSide = st.side;
        }
        st.flow.update(clock, 0.5 + st.e * 1.4);
        st.card.setPlaying(visible && st.e > 0.08);
        st.card.update(clock, dt * motion, st.e, ptr, isNarrow);
      });

      /* Desktop: offset toward thread/photo; Mobile: center plaque and fit inside safe area above caption */
      const idleX = Math.sin(clock * 0.3) * 0.06 * motion;
      if (isNarrow) {
        const tanHalfFov = Math.tan(THREE.MathUtils.degToRad(15));
        const fitWidthZ = (3.65 / Math.max(camera.aspect, 0.42)) / (2 * tanHalfFov);
        const fitHeightZ = (3.55 / 0.56) / (2 * tanHalfFov);
        const targetZ = clamp(Math.max(fitWidthZ, fitHeightZ), 11.2, 18.0);
        camTarget.set(
          ptr.x * 0.1 + idleX,
          pt.y - 0.85 + ptr.y * 0.06,
          targetZ
        );
        camera.position.x = damp(camera.position.x, camTarget.x, 6, dt);
        camera.position.y = damp(camera.position.y, camTarget.y, 6, dt);
        camera.position.z = damp(camera.position.z, camTarget.z, 6, dt);
        look.x = damp(look.x, 0, 6, dt);
        look.y = damp(look.y, pt.y - 0.72, 6, dt);
      } else {
        const focusX = lerp(pt.x, bestSide * 0.65, bestE * 0.5);
        camTarget.set(
          focusX + ptr.x * 0.2 + idleX,
          pt.y + 0.1 + ptr.y * 0.14,
          9.4
        );
        camera.position.x = damp(camera.position.x, camTarget.x, 4, dt);
        camera.position.y = damp(camera.position.y, camTarget.y, 4, dt);
        camera.position.z = camTarget.z;
        look.x = damp(look.x, focusX, 4, dt);
        look.y = damp(look.y, pt.y, 4, dt);
      }
      camera.lookAt(look);

      /* Dust drifts slowly */
      dust.rotation.y = clock * 0.02 * motion;

      /* Twist: stripes slide along the yarn */
      threadMap.offset.x = -clock * 0.25 * motion;

      renderer.render(scene, camera);

      /* Lock each stage caption to the exact midpoint (x, y) of its photo on the opposite side */
      const captions = captionRefs?.current;
      if (captions && captions.length) {
        const w = wrap.clientWidth;
        const h = wrap.clientHeight;
        const isDesktop = window.innerWidth > 900;
        stations.forEach((st, idx) => {
          const el = captions[idx];
          if (!el) return;
          if (!isDesktop) {
            el.style.transform = '';
            return;
          }
          const oppAnchorX = -st.side * 0.45;
          projVec.set(oppAnchorX, st.y, 0).project(camera);
          const xPx = (projVec.x + 1) * 0.5 * w;
          const yPx = (1 - projVec.y) * 0.5 * h;
          const anchorOffsetX = st.side < 0 ? '0%' : '-100%';
          el.style.transform = `translate3d(${xPx.toFixed(1)}px, ${yPx.toFixed(1)}px, 0) translate(${anchorOffsetX}, -50%)`;
        });
      }
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) {
          last = performance.now();
          if (raf === null) raf = requestAnimationFrame(frame);
        } else {
          if (raf !== null) {
            cancelAnimationFrame(raf);
            raf = null;
          }
          stations.forEach((st) => st.card.setPlaying(false));
        }
      },
      { rootMargin: '120px 0px' }
    );
    io.observe(canvas);

    raf = requestAnimationFrame(frame);

    return () => {
      if (raf !== null) cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      wrap.removeEventListener('pointermove', onMove);
      wrap.removeEventListener('pointerleave', onLeave);
      stations.forEach((st) => st.card.dispose());
      scene.traverse((obj) => {
        obj.geometry?.dispose();
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        mats.forEach((mt) => {
          if (!mt) return;
          mt.map?.dispose();
          mt.dispose();
        });
      });
      renderer.dispose();
    };
  }, [progressRef, captionRefs]);

  return (
    <div ref={wrapRef} className="making-scene-canvas-wrap">
      <canvas
        ref={canvasRef}
        className="making-scene-canvas"
        role="img"
        aria-label="Three-dimensional view of the spinning thread passing through five production stage videos"
      />
    </div>
  );
}
