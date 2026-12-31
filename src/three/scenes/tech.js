import * as THREE from 'three';
import { C, canvasTex, castAll, clamp, damp, flow, fontsReady, glow, halo, keyLight, metal, particles, slabGeo, tube } from '../kit';
import { techMark } from '../logos';
import { buildPanel, buildRack, buildRadar } from '../models';
import { editorPanel, trafficPanel } from '../screens';

const TINT = { all: C.emerald, frontend: '#18d596', backend: C.green, databases: C.cyan, cybersecurity: '#16c48a', tools: '#aedecc' };

/* Each skill environment has its own set piece behind the logo cards. */
function buildSets() {
  const sets = {};
  const tick = [];

  const front = new THREE.Group();
  [[-3.5, 1.9, -1.8, 0.4, editorPanel, [640, 480]], [3.5, 1.9, -1.8, -0.4, trafficPanel, [640, 480]]].forEach(([x, y, z, ry, draw, size], i) => {
    const c = canvasTex(size[0], size[1], draw);
    const p = buildPanel({ tex: c.tex, w: 2.5, h: 1.87, color: i ? C.cyan : C.emerald });
    p.position.set(x, y, z);
    p.rotation.y = ry;
    front.add(p);
    tick.push(['frontend', (t) => { c.tick(t, 10); p.position.y = y + Math.sin(t * 0.8 + i * 2) * 0.07; }]);
  });
  sets.frontend = front;

  const back = new THREE.Group();
  [-4, -2.8, 2.8, 4].forEach((x, i) => {
    const r = buildRack({ seed: i, accent: C.green });
    r.position.set(x, 0, -2 + Math.abs(x) * 0.25);
    r.rotation.y = -x * 0.12;
    back.add(r);
    tick.push(['backend', r.userData.update]);
  });
  sets.backend = back;

  const db = new THREE.Group();
  const spin = [];
  [[-3.1, -1.5], [3.1, -1.5]].forEach(([x, z], k) => {
    for (let i = 0; i < 4; i += 1) {
      const d = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.95, 0.42, 56, 1), metal(k ? '#22a277' : '#2aa6c9', 0.24));
      d.position.set(x, 0.35 + i * 0.56, z);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.955, 0.016, 8, 72), glow(i % 2 ? C.green : C.cyan, 1.8));
      ring.rotation.x = Math.PI / 2;
      ring.position.copy(d.position);
      db.add(d, ring);
      spin.push([d, ring, d.position.y, i + k * 4]);
    }
  });
  const a = new THREE.Vector3(-2.2, 1.2, -1.4);
  const b = new THREE.Vector3(2.2, 1.2, -1.4);
  const lanes = [0.6, 1.5, 2.4].map((y) => new THREE.QuadraticBezierCurve3(a.clone().setY(y), new THREE.Vector3(0, y + 0.5, -2.8), b.clone().setY(y)));
  const rows = flow(lanes, { perCurve: 6, size: 0.04, colors: [C.cyan, C.green, C.emerald] });
  lanes.forEach((l) => db.add(tube(l, C.cyan, 0.008, 0.4)));
  db.add(rows);
  tick.push(['databases', (t) => {
    rows.userData.update(t);
    spin.forEach(([d, r, y, i]) => { r.position.y = d.position.y = y + Math.sin(t * 1.4 + i * 0.5) * 0.035; });
  }]);
  sets.databases = db;

  const sec = new THREE.Group();
  const radar = buildRadar({ r: 4.2 });
  radar.position.y = 0.03;
  sec.add(radar);
  const dome = new THREE.Mesh(new THREE.IcosahedronGeometry(3.9, 2), new THREE.MeshBasicMaterial({ color: C.cyan, wireframe: true, transparent: true, opacity: 0.09, depthWrite: false }));
  sec.add(dome);
  tick.push(['cybersecurity', (t) => { radar.userData.setAngle(t); dome.rotation.y = t * 0.05; }]);
  sets.cybersecurity = sec;

  const tools = new THREE.Group();
  // A commit graph, the thing these tools revolve around
  const main = new THREE.LineCurve3(new THREE.Vector3(-4.6, 0.9, -2), new THREE.Vector3(4.6, 0.9, -2));
  const branch = new THREE.CatmullRomCurve3([[-3, 0.9], [-2, 2.1], [0.4, 2.1], [1.4, 0.9]].map(([x, y]) => new THREE.Vector3(x, y, -2)), false, 'catmullrom', 0.3);
  const fix = new THREE.CatmullRomCurve3([[-0.6, 0.9], [0.6, 3], [2.8, 3], [3.8, 0.9]].map(([x, y]) => new THREE.Vector3(x, y, -2)), false, 'catmullrom', 0.3);
  [[main, '#aedecc'], [branch, C.green], [fix, C.cyan]].forEach(([c, col], i) => {
    tools.add(new THREE.Mesh(new THREE.TubeGeometry(c, 60, 0.035, 8), metal(col, 0.25)));
    for (let k = 1; k < (i ? 4 : 7); k += 1) {
      const n = new THREE.Mesh(new THREE.SphereGeometry(0.13, 20, 14), metal(col, 0.15));
      n.position.copy(c.getPointAt(k / (i ? 4 : 7)));
      tools.add(n);
    }
  });
  const commits = flow([main, branch, fix], { perCurve: 2, size: 0.07, speed: 0.12, colors: ['#ffffff'] });
  tools.add(commits);
  tick.push(['tools', commits.userData.update]);
  sets.tools = tools;

  return { sets, tick };
}

export default async function tech(ctx) {
  await fontsReady();
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 60);
  scene.add(new THREE.HemisphereLight('#cfece1', '#0e1a20', 0.6));
  scene.add(keyLight('#ffffff', 2, [3, 8, 6], 6, ctx.isMobile ? 512 : 1024));
  const tint = new THREE.PointLight(C.emerald, 40, 14);
  tint.position.set(0, 3, 2.5);
  scene.add(tint);

  const floor = new THREE.Mesh(
    new THREE.CircleGeometry(7, 64),
    new THREE.MeshStandardMaterial({ color: '#182933', metalness: 0.75, roughness: 0.38, transparent: true, alphaMap: null })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  floor.material.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vP;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvP=position.xy;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vP;').replace('#include <dithering_fragment>', '#include <dithering_fragment>\ngl_FragColor.a*=smoothstep(7.,3.2,length(vP));');
  };
  scene.add(floor);

  const { sets, tick } = buildSets();
  Object.values(sets).forEach((s) => {
    castAll(s, false, false);
    s.visible = false;
    s.userData.k = 0;
    scene.add(s);
  });

  // --- Cards: glass tile, metal rim, extruded logo -------------------------
  const models = ctx.props.models;
  const tileGeo = slabGeo(1.16, 1.16, 0.12, 0.2, 0.025, 6);
  const rimGeo = slabGeo(1.24, 1.24, 0.07, 0.23, 0.02, 6);
  const cards = models.map((m, i) => {
    const g = new THREE.Group();
    const tile = new THREE.Mesh(tileGeo, new THREE.MeshPhysicalMaterial({ color: '#162630', metalness: 0.35, roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.08 }));
    const rim = new THREE.Mesh(rimGeo, metal(m.accent, 0.28, { emissive: m.accent, emissiveIntensity: 0.15 }));
    rim.position.z = -0.03;
    const mark = techMark(m.id);
    mark.scale.multiplyScalar(0.72);
    mark.position.z = 0.13;
    const aura = halo(m.accent, 2.6, 0);
    aura.position.z = -0.3;
    g.add(aura, rim, tile, mark);
    g.userData = { pick: m.id, i, rim, mark, aura, cluster: m.cluster, hover: 0, p: new THREE.Vector3(0, 2, -6), s: 0 };
    tile.castShadow = true;
    scene.add(g);
    return g;
  });

  const dust = particles({ count: ctx.isMobile ? 120 : 260, box: [13, 7, 8], size: 4 });
  dust.position.y = 2.5;
  scene.add(dust);

  let hovered = null;
  let spinY = 0;
  let spinTarget = 0;
  const v = new THREE.Vector3();
  const col = new THREE.Color();

  return {
    scene,
    camera,
    shift: 0.17,
    targets: () => cards.filter((c) => c.userData.s > 0.3),
    hover: (id) => { hovered = id; },
    click: (id, c) => c.props.onSelectTech(id),
    drag: (dx) => { spinTarget += dx * 0.006; },
    propsChanged: (next, c) => { if (next.activeCluster !== c.lastCluster) { spinTarget = 0; spinY = 0; c.lastCluster = next.activeCluster; } },
    update(t, dt, c) {
      const d = c.reduced ? 99 : dt;
      const { activeCluster: cluster, selectedTechId: sel, viewMode, zoomLevel = 1 } = c.props;
      const inspect = viewMode === 'inspector';
      const narrow = c.width / c.height < 1.15;
      if (!c.drag.active && cluster === 'all' && !c.reduced && !inspect) spinTarget += dt * 0.09;
      spinY = damp(spinY, spinTarget, 7, d);

      const shown = cards.filter((k) => cluster === 'all' || k.userData.cluster === cluster);
      const n = shown.length;
      cards.forEach((k) => {
        const u = k.userData;
        const idx = shown.indexOf(k);
        const isSel = u.pick === sel;
        let scale = 0;
        let ry = 0;
        v.set(0, 1.9, -5);
        if (inspect) {
          if (isSel) {
            v.set(0, 1.85, 1.6);
            scale = 2;
            ry = spinY * 1.6 + Math.sin(t * 0.6) * 0.45;
          }
        } else if (idx >= 0 && cluster === 'all') {
          // Three stacked rings that turn at different speeds
          const ring = idx % 3;
          const per = Math.ceil((n - ring) / 3);
          const r = narrow ? 2.5 : 3.5;
          const ang = (Math.floor(idx / 3) / per) * Math.PI * 2 + spinY * (ring === 1 ? -1 : 1) + ring * 0.4;
          v.set(Math.sin(ang) * r, 0.75 + ring * 1.3, Math.cos(ang) * r * 0.75 - 0.4);
          ry = ang * 0 + Math.sin(ang) * 0.5;
          scale = 0.78 + 0.16 * Math.cos(ang);
        } else if (idx >= 0) {
          const cols = narrow ? Math.min(3, Math.ceil(Math.sqrt(n))) : n > 5 ? 4 : n;
          const rows = Math.ceil(n / cols);
          const row = Math.floor(idx / cols);
          const inRow = row === rows - 1 ? n - row * cols : cols;
          const gx = (idx % cols) - (inRow - 1) / 2;
          const gap = narrow ? 1.4 : 1.55;
          v.set(gx * gap, 1.75 + ((rows - 1) / 2 - row) * 1.45, 0.9 - Math.abs(gx) * 0.22);
          ry = -gx * 0.14 + clamp(spinY, -0.9, 0.9);
          scale = 0.94;
        }
        u.hover = damp(u.hover, hovered === u.pick ? 1 : 0, 9, d);
        if (idx >= 0 && !inspect) {
          v.y += Math.sin(t * 1.1 + u.i) * 0.05;
          v.z += u.hover * 0.45 + (isSel ? 0.35 : 0);
          scale *= 1 + u.hover * 0.12 + (isSel ? 0.12 : 0);
        }
        u.p.x = damp(u.p.x, v.x, 5, d);
        u.p.y = damp(u.p.y, v.y, 5, d);
        u.p.z = damp(u.p.z, v.z, 5, d);
        u.s = damp(u.s, scale, 6, d);
        k.visible = u.s > 0.02;
        k.position.copy(u.p);
        k.scale.setScalar(Math.max(u.s, 0.001));
        k.rotation.y = ry + u.hover * Math.sin(t * 2.4) * 0.55;
        k.rotation.x = u.hover * -0.12;
        u.mark.position.z = 0.13 + u.hover * 0.14;
        u.rim.material.emissiveIntensity = 0.15 + u.hover * 0.9 + (isSel ? 0.85 : 0);
        u.aura.material.opacity = u.hover * 0.4 + (isSel ? 0.32 : 0);
        if (u.mark.userData.spin) u.mark.userData.spin.rotation.z = -t * 2;
      });

      Object.entries(sets).forEach(([id, s]) => {
        s.userData.k = damp(s.userData.k, id === cluster ? 1 : 0, 4, d);
        s.visible = s.userData.k > 0.02;
        s.position.z = (1 - s.userData.k) * -5;
        s.scale.setScalar(Math.max(0.001, 0.6 + 0.4 * s.userData.k));
        s.position.y = (1 - s.userData.k) * -1.5;
      });
      tick.forEach(([id, fn]) => sets[id].visible && fn(t));
      tint.color.lerp(col.set(TINT[cluster] || C.emerald), c.reduced ? 1 : 0.06);

      const z = (narrow ? 10.8 : 9.8) * zoomLevel;
      camera.position.x = damp(camera.position.x, c.pointer.x * 0.7, 4, d);
      camera.position.y = damp(camera.position.y, 2.7 + c.pointer.y * 0.4 + (0.5 - c.enter) * 1.4, 4, d);
      camera.position.z = damp(camera.position.z, z, 4, d);
      camera.lookAt(0, 1.75, 0);
      dust.userData.update(t, c);
    },
  };
}
