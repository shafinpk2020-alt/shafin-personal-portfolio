import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { C, FONT_DISPLAY, canvasTex, castAll, damp, fontsReady, glow, halo, keyLight, matte, metal, particles, roundedPoly, slabGeo } from '../kit';
import { buildLaptop, buildMonitor, buildShield } from '../models';
import { bluewatchScreen, editorPanel } from '../screens';

/** The desk in "About": four objects, each opening one chapter of the story. */
export default async function desk(ctx) {
  await fontsReady();
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 50);
  scene.add(new THREE.HemisphereLight('#d8ede5', '#122029', 0.7));
  scene.add(keyLight('#fff6e6', 2.7, [-3.5, 6.5, 4.5], 4.5, ctx.isMobile ? 512 : 1024));
  const rim = new THREE.PointLight(C.emerald, 30, 12);
  rim.position.set(2.6, 2.6, -2.2);
  scene.add(rim);

  const root = new THREE.Group();
  scene.add(root);

  const top = new THREE.Mesh(slabGeo(6.4, 2.9, 0.14, 0.22, 0.03, 8), metal('#1c4f3e', 0.46, { metalness: 0.55 }));
  top.rotation.x = -Math.PI / 2;
  top.position.y = -0.07;
  root.add(top);
  const mat = new THREE.Mesh(slabGeo(3.5, 1.5, 0.02, 0.1, 0.006, 5), matte('#132028', 0.85));
  mat.rotation.x = -Math.PI / 2;
  mat.position.set(-0.1, 0.01, 0.5);
  root.add(mat);
  const strip = new THREE.Mesh(new THREE.BoxGeometry(6, 0.02, 0.02), glow(C.emerald, 2.4));
  strip.position.set(0, -0.15, 1.42);
  root.add(strip);

  const items = {};
  const add = (id, g, focus) => {
    g.userData.pick = id;
    items[id] = { g, focus, k: 0, hover: 0, y: g.position.y };
    root.add(g);
    const aura = halo(C.cyan, 2, 0);
    aura.position.set(...focus);
    aura.position.z -= 0.35;
    root.add(aura);
    items[id].aura = aura;
  };

  // Journey: the workstation
  const work = new THREE.Group();
  const code = canvasTex(960, 600, editorPanel);
  const monitor = buildMonitor({ tex: code.tex, w: 2.5, h: 1.58 });
  monitor.position.z = -0.65;
  work.add(monitor);
  const kb = new THREE.Group();
  const kbBase = new THREE.Mesh(slabGeo(1.5, 0.52, 0.05, 0.06, 0.012), metal('#8da5ad', 0.35));
  kbBase.rotation.x = -Math.PI / 2;
  kb.add(kbBase);
  const keys = new THREE.InstancedMesh(new RoundedBoxGeometry(0.085, 0.03, 0.085, 1, 0.012), matte('#e3efeb', 0.5), 60);
  const m4 = new THREE.Matrix4();
  for (let i = 0; i < 60; i += 1) keys.setMatrixAt(i, m4.makeTranslation(-0.66 + (i % 15) * 0.0945, 0.036, -0.145 + Math.floor(i / 15) * 0.097));
  kb.add(keys);
  kb.position.set(-0.1, 0.05, 0.48);
  work.add(kb);
  const mouse = new THREE.Mesh(new THREE.SphereGeometry(0.13, 24, 16), metal('#8da5ad', 0.3));
  mouse.scale.set(0.72, 0.42, 1.1);
  mouse.position.set(0.98, 0.045, 0.5);
  work.add(mouse);
  add('journey', work, [0, 1.4, -0.6]);

  // Education: mortarboard on a stack of books
  const school = new THREE.Group();
  school.position.set(-2.25, 0, 0.1);
  [['#16c48a', 1.15, 0.8, 0.06], ['#22c58b', 1.05, 0.74, -0.14], ['#eff8f5', 0.98, 0.7, 0.1]].forEach(([col, w, d, r], i) => {
    const b = new THREE.Group();
    b.add(new THREE.Mesh(new RoundedBoxGeometry(w, 0.16, d, 2, 0.02), matte(col, 0.55)));
    const pages = new THREE.Mesh(new THREE.BoxGeometry(w - 0.03, 0.11, d - 0.02), matte('#f4ecdc', 0.9));
    pages.position.set(0.03, 0, 0.02);
    b.add(pages);
    b.position.y = 0.08 + i * 0.162;
    b.rotation.y = r;
    school.add(b);
  });
  const cap = new THREE.Group();
  const felt = matte('#1a2c37', 0.75);
  const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.3, 0.2, 32, 1), felt);
  crown.position.y = 0.1;
  const board = new THREE.Mesh(new RoundedBoxGeometry(0.92, 0.035, 0.92, 2, 0.012), felt);
  board.position.y = 0.215;
  board.rotation.y = Math.PI / 4;
  const gold = metal('#f3c667', 0.28);
  const button = new THREE.Mesh(new THREE.SphereGeometry(0.035, 12, 8), gold);
  button.position.y = 0.24;
  const cord = new THREE.Mesh(
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[0, 0.24, 0], [0.22, 0.245, 0.2], [0.43, 0.24, 0.4], [0.47, 0.08, 0.44]].map((p) => new THREE.Vector3(...p))), 24, 0.011, 6),
    gold
  );
  const tassel = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.2, 14), gold);
  tassel.position.set(0.47, 0, 0.44);
  cap.add(crown, board, button, cord, tassel);
  cap.position.y = 0.5;
  cap.rotation.set(0.08, 0.3, -0.06);
  school.add(cap);
  add('education', school, [-2.25, 0.65, 0.1]);

  // Cybersecurity: shield on a plinth
  const sec = new THREE.Group();
  sec.position.set(2.15, 0, -0.35);
  const plinth = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.48, 0.12, 48), metal('#1e4538', 0.32));
  plinth.position.y = 0.06;
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.43, 0.012, 8, 64), glow(C.cyan, 2));
  ring.rotation.x = Math.PI / 2;
  ring.position.y = 0.12;
  const shield = buildShield({ s: 0.5 });
  shield.position.y = 0.82;
  sec.add(plinth, ring, shield);
  add('security', sec, [2.15, 0.85, -0.35]);

  // Career: compass, lying open toward the viewer
  const career = new THREE.Group();
  career.position.set(2.0, 0.3, 0.85);
  career.rotation.x = -0.95;
  const brass = metal('#e3b961', 0.24);
  const shell = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.37, 0.12, 48), brass);
  shell.rotation.x = Math.PI / 2;
  const bezel = new THREE.Mesh(new THREE.TorusGeometry(0.385, 0.032, 12, 64), brass);
  bezel.position.z = 0.06;
  const { tex: dial } = canvasTex(256, 256, (g) => {
    g.fillStyle = '#1a2e3a';
    g.fillRect(0, 0, 256, 256);
    g.translate(128, 128);
    g.strokeStyle = '#e4f2ed';
    for (let a = 0; a < 24; a += 1) {
      g.save();
      g.rotate((a * Math.PI) / 12);
      g.lineWidth = a % 6 ? 2 : 5;
      g.beginPath();
      g.moveTo(0, -118);
      g.lineTo(0, a % 6 ? -106 : -96);
      g.stroke();
      g.restore();
    }
    g.fillStyle = '#fff';
    g.font = `800 30px ${FONT_DISPLAY}`;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    [['N', 0, -74], ['E', 74, 0], ['S', 0, 76], ['W', -74, 0]].forEach(([s, x, y]) => g.fillText(s, x, y));
    g.setTransform(1, 0, 0, 1, 0, 0);
  });
  const face = new THREE.Mesh(new THREE.CircleGeometry(0.36, 48), new THREE.MeshStandardMaterial({ map: dial, roughness: 0.4 }));
  face.position.z = 0.066;
  const needle = new THREE.Group();
  [[C.red, 1], ['#f5fbf9', -1]].forEach(([c, s]) => {
    const n = new THREE.Mesh(new THREE.ExtrudeGeometry(roundedPoly([[-0.045, 0], [0, 0.27 * s], [0.045, 0]]), { depth: 0.015, bevelEnabled: false }), matte(c, 0.35));
    needle.add(n);
  });
  needle.position.z = 0.085;
  const pivot = new THREE.Mesh(new THREE.SphereGeometry(0.028, 12, 8), brass);
  pivot.position.z = 0.1;
  career.add(shell, bezel, face, needle, pivot);
  add('career', career, [2.0, 0.35, 0.9]);

  // Set dressing
  const notebook = canvasTex(1024, 640, bluewatchScreen);
  const laptop = buildLaptop({ tex: notebook.tex });
  laptop.scale.setScalar(0.4);
  laptop.position.set(-1.45, 0.03, 0.88);
  laptop.rotation.y = 0.45;
  root.add(laptop);
  const mug = new THREE.Group();
  const ceramic = matte('#eff9f5', 0.35);
  const cup = new THREE.Mesh(new THREE.LatheGeometry([[0, 0], [0.13, 0], [0.145, 0.03], [0.15, 0.3], [0.135, 0.3], [0.13, 0.05], [0, 0.05]].map(([x, y]) => new THREE.Vector2(x, y)), 36), ceramic);
  const coffee = new THREE.Mesh(new THREE.CircleGeometry(0.134, 32), matte('#2a150b', 0.25));
  coffee.rotation.x = -Math.PI / 2;
  coffee.position.y = 0.25;
  const ear = new THREE.Mesh(new THREE.TorusGeometry(0.08, 0.02, 10, 24, Math.PI), ceramic);
  ear.rotation.z = -Math.PI / 2;
  ear.position.set(0.145, 0.16, 0);
  mug.add(cup, coffee, ear);
  mug.position.set(1.28, 0, 0.85);
  root.add(mug);

  castAll(root);
  root.traverse((o) => { if (o.isInstancedMesh) o.castShadow = false; });
  const dust = particles({ count: ctx.isMobile ? 70 : 150, box: [9, 5, 5], size: 3.4 });
  dust.position.y = 1.8;
  scene.add(dust);

  let hovered = null;
  const look = new THREE.Vector3(0, 0.8, 0);
  const aim = new THREE.Vector3();

  return {
    scene,
    camera,
    shift: 0.15,
    targets: () => Object.values(items).map((i) => i.g),
    hover: (id) => { hovered = id; },
    click: (id, c) => c.props.onSelect(id),
    update(t, dt, c) {
      const d = c.reduced ? 99 : dt;
      const active = c.props.active;
      Object.entries(items).forEach(([id, it]) => {
        it.k = damp(it.k, id === active ? 1 : 0, 5, d);
        it.hover = damp(it.hover, id === hovered ? 1 : 0, 8, d);
        it.aura.material.opacity = it.k * 0.34 + it.hover * 0.2;
        if (id !== 'journey') it.g.position.y = it.y + it.hover * 0.06 + it.k * 0.05;
      });
      cap.position.y = 0.5 + items.education.k * (0.16 + Math.sin(t * 1.6) * 0.04);
      cap.rotation.y = 0.3 + items.education.k * Math.sin(t * 0.8) * 0.5;
      shield.rotation.y = Math.sin(t * 0.8) * (0.25 + items.security.k * 0.4);
      needle.rotation.z = Math.sin(t * 1.1) * 0.5 * Math.cos(t * 0.37) - 0.35;

      const f = items[active]?.focus || [0, 0.8, 0];
      const narrow = c.width / c.height < 1.2;
      const pull = narrow ? 11.4 : 9.6;
      const zoom = active === 'journey' ? 0.94 : 0.84;
      aim.set(f[0] * 0.3, 0.72 + f[1] * 0.12, 0);
      look.lerp(aim, c.reduced ? 1 : 1 - Math.exp(-3 * dt));
      camera.position.x = damp(camera.position.x, f[0] * 0.5 + c.pointer.x * 0.9, 3, d);
      camera.position.y = damp(camera.position.y, 2.9 + c.pointer.y * 0.5 + (0.5 - c.enter) * 1.6, 3, d);
      camera.position.z = damp(camera.position.z, pull * zoom, 3, d);
      camera.lookAt(look);
      code.tick(t, 10);
      notebook.tick(t, 4);
      dust.userData.update(t, c);
    },
  };
}
