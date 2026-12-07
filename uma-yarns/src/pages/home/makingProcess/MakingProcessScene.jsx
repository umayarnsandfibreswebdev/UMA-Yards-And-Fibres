import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const COL = {
  espresso: 0x241e18,
  taupe: 0x8a7d6d,
  terracotta: 0xa85d38,
  brass: 0xb88a52,
  sand: 0xdfccb0,
  linen: 0xefe4d2,
};

const MACHINE_X = 2.8;
const STATION_T = [0.125, 0.375, 0.625, 0.875];
const STATION_SIDE = [-1, 1, -1, 1];

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const damp = (c, t, rate, dt) => c + (t - c) * (1 - Math.exp(-rate * dt));
const smooth = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

const std = (color, opts = {}) =>
  new THREE.MeshStandardMaterial({ color, roughness: 0.78, metalness: 0.02, ...opts });
const brass = () =>
  new THREE.MeshStandardMaterial({ color: COL.brass, roughness: 0.3, metalness: 0.5 });

const dynamicLine = (count, color, opacity = 0.9) => {
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(count * 3), 3));
  const line = new THREE.Line(
    geo,
    new THREE.LineBasicMaterial({ color, transparent: true, opacity })
  );
  line.frustumCulled = false;
  return line;
};

/* The thread path: bends toward each machine at its station */
function buildThreadCurve() {
  const ys = [7.2, 5.4, 3.6, 1.8, 0, -1.8, -3.6, -5.4, -7.2];
  const xs = [0, -0.9, 0.2, 0.9, 0, -0.9, 0.2, 0.9, 0];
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

/* Fibre motes that stream from each machine into the thread */
function buildMotes(g, side) {
  const COUNT = 44;
  const pos = new Float32Array(COUNT * 3);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const pts = new THREE.Points(
    geo,
    new THREE.PointsMaterial({
      color: COL.taupe,
      size: 0.07,
      transparent: true,
      opacity: 0.75,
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
        pos[i * 3] = lerp(side * 3.5, side * 0.95, u);
        pos[i * 3 + 1] = Math.sin(s * 23) * 0.5 * (1 - u) + Math.sin(t * 1.2 + s * 9) * 0.05;
        pos[i * 3 + 2] = Math.sin(s * 31) * 0.2;
      }
      geo.attributes.position.needsUpdate = true;
    },
  };
}

/* ---- Machine 01: carding drum ---- */
function buildDrum(g, side) {
  const R = 0.95;
  const m = new THREE.Group();
  m.position.x = side * MACHINE_X;
  g.add(m);

  const spinner = new THREE.Group();
  m.add(spinner);

  const disc = new THREE.Mesh(new THREE.CylinderGeometry(R, R, 0.5, 72), std(COL.sand));
  disc.rotation.x = Math.PI / 2;
  spinner.add(disc);

  const toothGeo = new THREE.BoxGeometry(0.07, 0.2, 0.1);
  const toothMat = brass();
  for (let i = 0; i < 30; i++) {
    const a = (i / 30) * Math.PI * 2;
    const tooth = new THREE.Mesh(toothGeo, toothMat);
    tooth.position.set(Math.cos(a) * (R - 0.02), Math.sin(a) * (R - 0.02), 0.3);
    tooth.rotation.z = a - Math.PI / 2;
    spinner.add(tooth);
  }

  const rim = new THREE.Mesh(new THREE.TorusGeometry(R + 0.12, 0.03, 10, 96), brass());
  rim.position.z = 0.02;
  m.add(rim);

  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.12, 32), brass());
  hub.rotation.x = Math.PI / 2;
  hub.position.z = 0.33;
  m.add(hub);

  let ang = 0;
  return {
    update(t, dt, e) {
      ang += dt * (0.8 + 2.4 * e);
      spinner.rotation.z = ang;
    },
  };
}

/* ---- Machine 02: ring spindle, traveller and balloon ---- */
function buildSpindle(g, side) {
  const m = new THREE.Group();
  m.position.x = side * MACHINE_X;
  g.add(m);

  const spool = new THREE.Group();
  m.add(spool);

  const profile = [
    [0, -1.5],
    [0.6, -1.5],
    [0.62, -1.2],
    [0.45, 0.05],
    [0.2, 0.8],
    [0.1, 1.0],
    [0, 1.0],
  ].map(([x, y]) => new THREE.Vector2(x, y));

  spool.add(new THREE.Mesh(new THREE.LatheGeometry(profile, 56), std(COL.linen)));

  const radiusAt = (y) => {
    for (let i = 0; i < profile.length - 1; i++) {
      const a = profile[i];
      const b = profile[i + 1];
      if (b.y > a.y && y >= a.y && y <= b.y) return lerp(a.x, b.x, (y - a.y) / (b.y - a.y));
    }
    return 0;
  };

  const HELIX = 8;
  const HSEG = 60;
  for (let k = 0; k < HELIX; k++) {
    const pts = [];
    for (let i = 0; i <= HSEG; i++) {
      const u = i / HSEG;
      const y = lerp(-1.4, 0.92, u);
      const r = radiusAt(y) + 0.015;
      const a = u * Math.PI * 2 * 9 + k * ((Math.PI * 2) / HELIX);
      pts.push(new THREE.Vector3(Math.cos(a) * r, y, Math.sin(a) * r));
    }
    spool.add(
      new THREE.Line(
        new THREE.BufferGeometry().setFromPoints(pts),
        new THREE.LineBasicMaterial({ color: k % 2 ? COL.brass : COL.taupe, transparent: true, opacity: 0.5 })
      )
    );
  }

  const guide = new THREE.Mesh(new THREE.SphereGeometry(0.06, 16, 12), brass());
  guide.position.set(0, 1.7, 0);
  m.add(guide);

  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.024, 12, 120), brass());
  ring.rotation.x = Math.PI / 2;
  m.add(ring);

  const traveller = new THREE.Mesh(
    new THREE.SphereGeometry(0.06, 16, 12),
    std(COL.terracotta)
  );
  m.add(traveller);

  const BAL = 48;
  const balloon = dynamicLine(BAL, COL.terracotta, 0.85);
  m.add(balloon);

  let spin = 0;
  let trav = 0;
  return {
    update(t, dt, e) {
      spin += dt * (1.2 + 3 * e);
      spool.rotation.y = spin;
      trav += dt * (2.5 + 6 * e);

      const railY = 0.1 + Math.sin(t * 1.1) * 0.45;
      ring.position.y = railY;
      traveller.position.set(Math.cos(trav) * 0.95, railY, Math.sin(trav) * 0.95);

      const arr = balloon.geometry.attributes.position.array;
      for (let i = 0; i < BAL; i++) {
        const q = i / (BAL - 1);
        const r = 0.95 * (1 - q) + 0.3 * Math.sin(Math.PI * q);
        const a = trav - q * 1.6;
        arr[i * 3] = Math.cos(a) * r;
        arr[i * 3 + 1] = lerp(railY, 1.7, q);
        arr[i * 3 + 2] = Math.sin(a) * r;
      }
      balloon.geometry.attributes.position.needsUpdate = true;
    },
  };
}

/* ---- Machine 03: loom with shedding warp and shuttle ---- */
function buildLoom(g, side) {
  const m = new THREE.Group();
  m.position.x = side * MACHINE_X;
  g.add(m);

  const W = 3.0;
  const H = 2.4;
  const WARPS = 13;
  const WEFTS = 7;
  const L = W + 0.2;

  const frameMat = brass();
  [H / 2 + 0.12, -H / 2 - 0.12].forEach((y) => {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(L + 0.2, 0.08, 0.08), frameMat);
    rail.position.y = y;
    m.add(rail);
  });

  const warpGeo = new THREE.BoxGeometry(0.03, H, 0.03);
  const warpA = brass();
  const warpB = std(COL.taupe);
  const warps = [];
  for (let c = 0; c < WARPS; c++) {
    const w = new THREE.Mesh(warpGeo, c % 2 ? warpB : warpA);
    w.position.x = -W / 2 + c * (W / (WARPS - 1));
    m.add(w);
    warps.push(w);
  }

  const weftGeo = new THREE.BoxGeometry(L, 0.05, 0.05);
  const weftMat = std(COL.sand);
  const wefts = [];
  for (let r = 0; r < WEFTS; r++) {
    const f = new THREE.Mesh(weftGeo, weftMat);
    f.position.y = -H / 2 + r * (H / (WEFTS - 1));
    m.add(f);
    wefts.push(f);
  }

  const shuttle = new THREE.Mesh(
    new THREE.CylinderGeometry(0.045, 0.045, 0.6, 16),
    std(COL.terracotta)
  );
  shuttle.rotation.z = Math.PI / 2;
  m.add(shuttle);

  let wp = 0;
  return {
    update(t, dt, e) {
      wp += dt * (0.5 + 1.6 * e);
      const row = Math.floor(wp) % WEFTS;
      const prog = wp % 1;
      const shed = Math.sin(wp * Math.PI);

      warps.forEach((w, c) => {
        w.position.z = (c % 2 === 0 ? 1 : -1) * 0.13 * shed;
      });

      wefts.forEach((f, r) => {
        if (r === row) {
          f.scale.x = Math.max(prog, 0.001);
          f.position.x = -(L / 2) * (1 - prog);
          f.position.z = 0.16;
        } else {
          f.scale.x = 1;
          f.position.x = 0;
          f.position.z = 0;
        }
      });

      shuttle.position.set(lerp(-W / 2, W / 2, prog), -H / 2 + row * (H / (WEFTS - 1)), 0.2);
    },
  };
}

/* ---- Machine 04: backlit QA table with scan bar and checkpoints ---- */
function buildQa(g, side) {
  const m = new THREE.Group();
  m.position.x = side * MACHINE_X;
  g.add(m);

  const FW = 2.8;
  const FH = 2.2;

  const fabricGeo = new THREE.PlaneGeometry(FW, FH, 48, 36);
  const base = Float32Array.from(fabricGeo.attributes.position.array);
  m.add(new THREE.Mesh(fabricGeo, std(COL.linen, { side: THREE.DoubleSide, roughness: 0.92 })));

  const backlight = new THREE.Mesh(
    new THREE.PlaneGeometry(FW + 0.5, FH + 0.5),
    new THREE.MeshBasicMaterial({ color: 0xfff1d8, transparent: true, opacity: 0.55, depthWrite: false })
  );
  backlight.position.z = -0.3;
  m.add(backlight);

  const scanBar = new THREE.Mesh(
    new THREE.PlaneGeometry(FW + 0.3, 0.025),
    new THREE.MeshBasicMaterial({ color: COL.terracotta })
  );
  scanBar.position.z = 0.22;
  const scanGlow = new THREE.Mesh(
    new THREE.PlaneGeometry(FW + 0.3, 0.4),
    new THREE.MeshBasicMaterial({ color: COL.terracotta, transparent: true, opacity: 0.1, depthWrite: false })
  );
  scanGlow.position.z = 0.2;
  m.add(scanBar, scanGlow);

  const marks = [
    [-0.7, 0.5],
    [0.6, 0.05],
    [0.0, -0.6],
  ].map(([x, y]) => {
    const mat = new THREE.MeshBasicMaterial({ color: COL.brass, transparent: true, opacity: 0.95 });
    const mesh = new THREE.Mesh(new THREE.RingGeometry(0.08, 0.095, 40), mat);
    mesh.position.set(x, y, 0.16);
    m.add(mesh);
    return { mesh, mat, y };
  });

  let scan = 0;
  return {
    update(t, dt) {
      scan = damp(scan, Math.sin(t * 1.1) * FH * 0.42, 10, dt);
      scanBar.position.y = scan;
      scanGlow.position.y = scan;

      const arr = fabricGeo.attributes.position.array;
      for (let i = 0; i < arr.length; i += 3) {
        const x = base[i];
        const y = base[i + 1];
        arr[i + 2] = Math.sin(x * 1.5 + t * 0.9) * 0.07 + Math.cos(y * 2.0 - t * 0.6) * 0.05;
      }
      fabricGeo.attributes.position.needsUpdate = true;
      fabricGeo.computeVertexNormals();

      marks.forEach((mk) => {
        const near = Math.abs(mk.y - scan) < 0.16;
        mk.mesh.scale.setScalar(damp(mk.mesh.scale.x, near ? 1.5 : 1, 12, dt));
        mk.mat.color.set(near ? COL.terracotta : COL.brass);
      });
    },
  };
}

const MACHINES = [buildDrum, buildSpindle, buildLoom, buildQa];

export default function MakingProcessScene({ progressRef }) {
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
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 60);
    camera.position.set(0, 1, 9.5);

    scene.add(new THREE.HemisphereLight(0xfffaf0, 0xb9a88e, 1.7));
    const key = new THREE.DirectionalLight(0xfff4e6, 1.6);
    key.position.set(3, 5, 7);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0xe9c9a0, 0.6);
    rim.position.set(-4, 2, -3);
    scene.add(rim);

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
      const g = new THREE.Group();
      g.position.set(0, curve.getPoint(t).y, 0);
      scene.add(g);
      return {
        t,
        side,
        group: g,
        flow: buildMotes(g, side),
        machine: MACHINES[i](g, side),
        e: 0,
      };
    });

    /* Ambient dust for depth */
    const dustPos = new Float32Array(90 * 3);
    for (let i = 0; i < 90; i++) {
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
        opacity: 0.4,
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
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(canvas);

    const look = new THREE.Vector3(0, 0, 0);
    const camTarget = new THREE.Vector3(0, 0, 9.5);
    let clock = 0;
    let last = performance.now();
    let raf = null;

    const frame = (now) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (!visible) return;

      clock += dt * motion;
      const p = clamp(progressRef.current || 0, 0, 1);

      /* Unspool the thread with scroll */
      const count = Math.floor((threadIndexCount * p) / 6) * 6;
      thread.geometry.setDrawRange(0, count);
      const pt = curve.getPoint(p);
      head.visible = p > 0.001;
      head.position.copy(pt);
      head.scale.setScalar(1 + Math.sin(clock * 4) * 0.08);

      /* Station energy: machines and motes wake as the thread reaches them */
      let bestE = 0;
      let bestSide = 0;
      stations.forEach((st) => {
        st.e = smooth(0.2, 0, Math.abs(p - st.t));
        if (st.e > bestE) {
          bestE = st.e;
          bestSide = st.side;
        }
        st.flow.update(clock, 0.5 + st.e * 1.5);
        st.machine.update(clock, dt * motion, st.e);
      });

      /* Camera follows the thread and leans toward the nearest machine */
      const focusX = lerp(pt.x, bestSide * MACHINE_X * 0.85, bestE * 0.8);
      const idleX = Math.sin(clock * 0.3) * 0.12 * motion;
      camTarget.set(
        focusX + ptr.x * 0.3 + idleX,
        pt.y + 0.4 + ptr.y * 0.2,
        9.5
      );
      camera.position.x = damp(camera.position.x, camTarget.x, 4, dt);
      camera.position.y = damp(camera.position.y, camTarget.y, 4, dt);
      camera.position.z = camTarget.z;
      look.x = damp(look.x, focusX, 4, dt);
      look.y = damp(look.y, pt.y, 4, dt);
      camera.lookAt(look);

      /* Dust drifts slowly */
      dust.rotation.y = clock * 0.02 * motion;

      /* Twist: stripes slide along the yarn */
      threadMap.offset.x = -clock * 0.25 * motion;

      renderer.render(scene, camera);
    };

    raf = requestAnimationFrame(frame);

    return () => {
      if (raf !== null) cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      wrap.removeEventListener('pointermove', onMove);
      wrap.removeEventListener('pointerleave', onLeave);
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
  }, [progressRef]);

  return (
    <div ref={wrapRef} className="making-scene-canvas-wrap">
      <canvas
        ref={canvasRef}
        className="making-scene-canvas"
        role="img"
        aria-label="Three-dimensional view of the spinning thread passing through four production machines"
      />
    </div>
  );
}