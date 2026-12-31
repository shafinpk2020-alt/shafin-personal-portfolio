import * as THREE from 'three';
import { C, canvasTex, castAll, contactShadow, damp, flow, fontsReady, glow, halo, keyLight, matte, metal, particles, slabGeo, tube } from '../kit';
import { brandMesh } from '../logos';
import { buildWord } from '../lettering';
import { buildGlobe, buildLaptop, buildMonitor, buildPanel, buildRack, buildShield } from '../models';
import { BONES, JOINTS, bluewatchScreen, editorPanel, logPanel, placementScreen, poseAt, scraperScreen, yogaScreen } from '../screens';

/**
 * One device per project with props that explain what the build does.
 * Each builder adds to `root` and returns { update, screens, camera }.
 */
const BUILDERS = {
  'saas-placement'(root, project, shot) {
    const s = shot || canvasTex(1100, 690, placementScreen(project.modules));
    const lap = buildLaptop({ tex: s.tex, body: '#9eb4ac' });
    root.add(lap);
    // Five modules as connected tokens
    const tokens = project.modules.map((m, i) => {
      const a = Math.PI * (0.12 + (i / 4) * 0.76);
      const g = new THREE.Group();
      g.position.set(Math.cos(a) * -2.3, 0.75 + Math.sin(a) * 1.75, -0.9);
      const slab = new THREE.Mesh(slabGeo(0.5, 0.5, 0.12, 0.12, 0.025), metal(i % 2 ? C.green : C.emerald, 0.26));
      g.add(slab);
      // Person, building, calendar, document, key: simple relief symbols
      const ink = matte('#ffffff', 0.3);
      const put = (geo, x, y) => { const q = new THREE.Mesh(geo, ink); q.position.set(x, y, 0.08); g.add(q); };
      if (i === 0) { put(new THREE.SphereGeometry(0.075, 16, 12), 0, 0.08); put(slabGeo(0.22, 0.11, 0.06, 0.05), 0, -0.08); }
      if (i === 1) { put(slabGeo(0.2, 0.28, 0.06, 0.02), -0.02, 0); put(slabGeo(0.1, 0.16, 0.06, 0.01), 0.12, -0.06); }
      if (i === 2) { put(slabGeo(0.28, 0.22, 0.05, 0.03), 0, -0.02); put(slabGeo(0.04, 0.09, 0.07, 0.01), -0.07, 0.11); put(slabGeo(0.04, 0.09, 0.07, 0.01), 0.07, 0.11); }
      if (i === 3) [0.1, 0.03, -0.04, -0.11].forEach((y, k) => put(slabGeo(k === 3 ? 0.14 : 0.24, 0.035, 0.05, 0.01), k === 3 ? -0.05 : 0, y));
      if (i === 4) { put(new THREE.TorusGeometry(0.065, 0.022, 8, 24), -0.07, 0); put(slabGeo(0.18, 0.04, 0.05, 0.01), 0.07, 0); put(slabGeo(0.035, 0.08, 0.05, 0.01), 0.12, -0.04); }
      root.add(g);
      return g;
    });
    const curves = tokens.slice(1).map((k, i) => new THREE.QuadraticBezierCurve3(tokens[i].position, tokens[i].position.clone().add(k.position).multiplyScalar(0.5).add(new THREE.Vector3(0, 0.22, -0.2)), k.position));
    curves.forEach((c) => root.add(tube(c, C.cyan, 0.012, 0.6)));
    const f = flow(curves, { perCurve: 2, size: 0.035 });
    root.add(f);
    return {
      screens: [s],
      update(t) {
        const active = Math.floor(t / 2.6) % tokens.length;
        tokens.forEach((g, i) => {
          const k = i === active ? 1.28 : 1;
          g.scale.setScalar(damp(g.scale.x, k, 8, 0.016));
          g.rotation.y = Math.sin(t * 0.9 + i) * 0.3;
        });
        f.userData.update(t);
      },
    };
  },

  'soc-bluewatch'(root, project, shot) {
    const s = shot || canvasTex(1100, 690, bluewatchScreen);
    const mon = buildMonitor({ tex: s.tex, w: 3.1, h: 1.95 });
    mon.position.set(-0.35, 0, -0.2);
    mon.rotation.y = 0.12;
    root.add(mon);
    const log = canvasTex(640, 420, logPanel);
    const p = buildPanel({ tex: log.tex, w: 1.35, h: 0.88, color: C.cyan });
    p.position.set(1.85, 2.1, 0.15);
    p.rotation.y = -0.35;
    root.add(p);
    const shield = buildShield({ s: 0.62 });
    shield.position.set(1.8, 0.82, 0.7);
    root.add(shield);
    const aura = halo(C.emerald, 2.6, 0.4);
    aura.position.set(1.8, 0.85, 0.3);
    root.add(aura);
    const rack = buildRack({ accent: C.cyan, seed: 4 });
    rack.position.set(-2.55, 0, -0.5);
    rack.rotation.y = 0.5;
    rack.scale.setScalar(0.9);
    root.add(rack);
    return {
      screens: [s, log],
      update(t) {
        shield.rotation.y = Math.sin(t * 0.9) * 0.5;
        shield.position.y = 0.82 + Math.sin(t * 1.3) * 0.05;
        p.position.y = 2.1 + Math.sin(t * 0.9) * 0.05;
        rack.userData.update(t);
      },
    };
  },

  'portfolio-3d'(root, project, shot) {
    const s = shot || canvasTex(1100, 690, editorPanel);
    const lap = buildLaptop({ tex: s.tex, body: '#677d85' });
    root.add(lap);
    const word = buildWord('SHAFIN PK', { depth: 0.3 });
    const k = 2.9 / word.userData.width;
    word.scale.setScalar(k);
    word.position.set(-1.45, 2.28, -0.9);
    root.add(word);
    const globe = buildGlobe({ r: 0.5, dots: 2200, arcs: false });
    globe.position.set(2.15, 1.25, -0.2);
    root.add(globe);
    const react = brandMesh('react', { size: 0.62 });
    react.position.set(-2.1, 1.35, -0.1);
    root.add(react);
    const three = brandMesh('threejs', { size: 0.5 });
    three.position.set(-1.95, 0.5, 0.7);
    root.add(three);
    return {
      screens: shot ? [] : [s],
      update(t) {
        globe.rotation.y = t * 0.4;
        react.rotation.y = t * 0.7;
        three.rotation.y = Math.sin(t) * 0.5;
        react.position.y = 1.35 + Math.sin(t * 1.2) * 0.07;
        word.children.forEach((l, i) => { l.rotation.y = Math.sin(t * 0.9 - i * 0.35) * 0.18; });
      },
    };
  },

  'ai-yoga'(root, project, shot) {
    const s = shot || canvasTex(1100, 690, yogaScreen);
    const mon = buildMonitor({ tex: s.tex, w: 2.8, h: 1.76 });
    mon.position.set(-0.9, 0, -0.6);
    mon.rotation.y = 0.2;
    root.add(mon);
    // Mannequin mirrors the pose being detected on screen
    const fig = new THREE.Group();
    fig.position.set(1.55, 0.04, 0.75);
    fig.rotation.y = -0.25;
    root.add(fig);
    const yogaMat = new THREE.Mesh(slabGeo(2, 0.75, 0.04, 0.08, 0.01), matte('#1f8f7a', 0.8));
    yogaMat.rotation.x = -Math.PI / 2;
    yogaMat.position.set(0.08, -0.02, 0);
    fig.add(yogaMat);
    const skin = metal('#e7f3ef', 0.3);
    const bone = BONES.map(([a, b]) => {
      const torso = a === 'neck' && b === 'hip';
      const thick = torso ? 0.115 : a.includes('Hip') && !b.includes('Hip') ? 0.075 : b.includes('Ank') ? 0.058 : 0.05;
      const m = new THREE.Mesh(new THREE.CapsuleGeometry(thick, 1, 6, 14), skin);
      fig.add(m);
      return { m, a, b, thick };
    });
    const dots = JOINTS.map((j) => {
      const m = new THREE.Mesh(new THREE.SphereGeometry(j === 'head' ? 0.14 : 0.052, 20, 14), j === 'head' ? skin : glow(C.green, 1.7));
      fig.add(m);
      return { m, j };
    });
    const A = new THREE.Vector3();
    const B = new THREE.Vector3();
    const up = new THREE.Vector3(0, 1, 0);
    return {
      screens: [s],
      update(t) {
        const { j } = poseAt(t);
        bone.forEach(({ m, a, b, thick }) => {
          A.fromArray(j[a]);
          B.fromArray(j[b]);
          const len = A.distanceTo(B);
          m.position.copy(A).add(B).multiplyScalar(0.5);
          m.quaternion.setFromUnitVectors(up, B.sub(A).normalize());
          m.scale.y = Math.max(0.05, len / (1 + thick * 1.2));
        });
        dots.forEach(({ m, j: n }) => {
          m.position.fromArray(j[n]);
          if (n !== 'head') m.position.z += 0.07;
        });
        fig.rotation.y = -0.25 + Math.sin(t * 0.5) * 0.35;
      },
    };
  },

  'python-scraper'(root, project, shot) {
    const s = shot || canvasTex(1100, 690, scraperScreen);
    const lap = buildLaptop({ tex: s.tex, body: '#6d868f', keyGlow: C.green });
    lap.position.x = -0.55;
    lap.rotation.y = 0.16;
    root.add(lap);
    const py = brandMesh('python', { size: 0.85 });
    py.position.set(-2.35, 1.9, -0.5);
    root.add(py);
    // Page fragments fly out of the screen and settle into rows
    const N = 24;
    const rows = new THREE.InstancedMesh(slabGeo(0.26, 0.15, 0.08, 0.03, 0.012), metal('#ffffff', 0.28), N);
    rows.frustumCulled = false;
    const c = new THREE.Color();
    for (let i = 0; i < N; i += 1) rows.setColorAt(i, c.set(i % 3 ? (i % 3 === 1 ? C.emerald : C.green) : '#cfece1'));
    root.add(rows);
    const tray = new THREE.Mesh(slabGeo(1.08, 1.8, 0.05, 0.08, 0.012), metal('#314550', 0.35));
    tray.position.set(2.05, 1.05, -0.1);
    tray.rotation.y = -0.35;
    root.add(tray);
    const o = new THREE.Object3D();
    const from = new THREE.Vector3();
    const to = new THREE.Vector3();
    const mid = new THREE.Vector3();
    return {
      screens: [s],
      update(t) {
        const cyc = (t * 0.55) % 9;
        for (let i = 0; i < N; i += 1) {
          const u = THREE.MathUtils.smootherstep(cyc - (i / N) * 5.6, 0, 1.4);
          from.set(-0.4 + ((i * 37) % 10) * 0.05, 0.9 + ((i * 53) % 10) * 0.08, -0.75);
          to.set(((i % 3) - 1) * 0.32, 0.74 - Math.floor(i / 3) * 0.21, 0.09).applyEuler(tray.rotation).add(tray.position);
          mid.set(0.9, 2.3 + (i % 4) * 0.14, 0.6);
          const v = 1 - u;
          o.position.set(0, 0, 0).addScaledVector(from, v * v).addScaledVector(mid, 2 * v * u).addScaledVector(to, u * u);
          o.rotation.set(v * 5 * (u > 0 ? 1 : 0), tray.rotation.y * u + v * 4, 0);
          o.scale.setScalar(u <= 0 ? 0.0001 : Math.min(1, u * 5));
          o.updateMatrix();
          rows.setMatrixAt(i, o.matrix);
        }
        rows.instanceMatrix.needsUpdate = true;
        py.rotation.y = Math.sin(t * 0.8) * 0.6;
        py.position.y = 1.9 + Math.sin(t * 1.1) * 0.07;
      },
    };
  },
};

export default async function project(ctx) {
  await fontsReady();
  const { project: p } = ctx.props;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 40);
  scene.add(new THREE.HemisphereLight('#d8ede5', '#101c22', 0.7));
  scene.add(keyLight('#ffffff', 2.4, [-3, 7, 5], 3.8, ctx.isMobile ? 512 : 1024));
  const lamp = new THREE.PointLight('#afdfcd', 14, 8);
  scene.add(lamp);

  // A real screenshot, when the project has one, goes straight on the display.
  let shot = null;
  if (p.screenshot) {
    const tex = await new THREE.TextureLoader().loadAsync(p.screenshot).catch(() => null);
    if (tex) {
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 8;
      shot = { tex, tick() {} };
    }
  }

  const root = new THREE.Group();
  scene.add(root);
  const built = (BUILDERS[p.visualType] || BUILDERS['python-scraper'])(root, p, shot);
  castAll(root);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(14, 10), new THREE.ShadowMaterial({ opacity: 0.5 }));
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.07;
  ground.receiveShadow = true;
  const soft = contactShadow(6.4, 4.4, 0.6);
  soft.position.y = -0.068;
  scene.add(ground, soft);
  const dust = particles({ count: 90, box: [8, 4.5, 4], size: 3.2 });
  dust.position.y = 1.6;
  scene.add(dust);

  let yaw = 0;
  let yawTo = 0;
  return {
    scene,
    camera,
    drag: (dx) => { yawTo += dx * 0.007; },
    update(t, dt, c) {
      const d = c.reduced ? 99 : dt;
      if (!c.drag.active) yawTo = damp(yawTo, 0, 1.2, dt);
      yaw = damp(yaw, yawTo, 8, d);
      root.rotation.y = yaw + c.pointer.x * 0.26 + (0.5 - c.enter) * 0.7;
      root.rotation.x = -c.pointer.y * 0.06;
      built.update(t);
      built.screens.forEach((s) => s.tick(t, 7));
      lamp.position.set(c.pointer.x * 3, 2 + c.pointer.y * 1.5, 2.6);
      const aspect = c.width / c.height;
      const z = Math.max(7.6, 11.2 / aspect);
      camera.position.set(0, 2.5, z);
      camera.lookAt(0, 1.12, 0);
      dust.userData.update(t, c);
    },
  };
}
