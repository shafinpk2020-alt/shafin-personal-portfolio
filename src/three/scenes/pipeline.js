import * as THREE from 'three';
import { C, canvasTex, castAll, damp, flow, fontsReady, glow, halo, keyLight, metal, slabGeo, tube } from '../kit';
import { brandMesh } from '../logos';
import { buildMonitor, buildRack, buildShield } from '../models';
import { editorPanel, placementScreen } from '../screens';

/** A request travelling browser -> server -> database -> shipped application. */
export default async function pipeline(ctx) {
  await fontsReady();
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 60);
  scene.add(new THREE.HemisphereLight('#d8ede5', '#101c22', 0.65));
  scene.add(keyLight('#ffffff', 2.3, [-3, 8, 6], 6, ctx.isMobile ? 512 : 1024));
  const root = new THREE.Group();
  scene.add(root);

  const pads = [];
  const X = [-3.75, -1.25, 1.25, 3.75];
  X.forEach((x, i) => {
    const pad = new THREE.Mesh(slabGeo(2.1, 2.1, 0.16, 0.3, 0.03, 8), metal('#334956', 0.4, { metalness: 0.7 }));
    pad.rotation.x = -Math.PI / 2;
    pad.position.set(x, -0.08, 0);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.86, 0.016, 8, 72), glow(i % 2 ? C.green : C.cyan, 1.6));
    ring.rotation.x = Math.PI / 2;
    ring.position.set(x, 0.012, 0);
    const aura = halo(i % 2 ? C.green : C.emerald, 3, 0);
    aura.position.set(x, 0.9, -0.7);
    root.add(pad, ring, aura);
    pads.push({ ring, aura, k: 0 });
  });

  const stations = X.map((x) => {
    const g = new THREE.Group();
    g.position.x = x;
    root.add(g);
    return g;
  });

  const ui = canvasTex(800, 520, editorPanel);
  const mon = buildMonitor({ tex: ui.tex, w: 1.7, h: 1.1 });
  stations[0].add(mon);
  const react = brandMesh('react', { size: 0.5 });
  react.position.set(0.5, 2.15, 0.2);
  stations[0].add(react);

  const rack = buildRack({ units: 6, accent: C.green });
  rack.scale.setScalar(0.68);
  stations[1].add(rack);
  const node = brandMesh('nodejs', { size: 0.52 });
  node.position.set(0, 2.2, 0.2);
  stations[1].add(node);

  const discs = [0, 1, 2].map((i) => {
    const d = new THREE.Group();
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.38, 56), metal('#269c75', 0.24));
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.625, 0.014, 8, 64), glow(C.cyan, 1.8));
    ring.rotation.x = Math.PI / 2;
    d.add(body, ring);
    d.position.y = 0.24 + i * 0.5;
    stations[2].add(d);
    return d;
  });
  const sqlite = brandMesh('sqlite', { size: 0.5 });
  sqlite.position.set(0, 2.1, 0.2);
  stations[2].add(sqlite);

  const app = canvasTex(960, 600, placementScreen(['Student', 'Recruiter', 'Placement Management', 'Application Management', 'User Management']));
  const out = buildMonitor({ tex: app.tex, w: 1.7, h: 1.1 });
  stations[3].add(out);
  const shield = buildShield({ s: 0.32 });
  shield.position.set(0.72, 0.5, 0.55);
  stations[3].add(shield);

  const curves = [];
  for (let i = 0; i < 3; i += 1) {
    [0.45, -0.35].forEach((z, k) => {
      curves.push(new THREE.CubicBezierCurve3(
        new THREE.Vector3(X[i] + 0.7, 0.12, z), new THREE.Vector3(X[i] + 1.0, 0.8 + k * 0.3, z),
        new THREE.Vector3(X[i + 1] - 1.0, 0.8 + k * 0.3, z), new THREE.Vector3(X[i + 1] - 0.7, 0.12, z)
      ));
    });
  }
  curves.forEach((c) => root.add(tube(c, C.emerald, 0.018, 0.55)));
  const packets = flow(curves, { perCurve: 3, size: 0.05, speed: 0.3, colors: [C.cyan, C.green] });
  root.add(packets);
  castAll(root);

  let hovered = null;
  stations.forEach((s, i) => { s.userData.pick = i; });

  return {
    scene,
    camera,
    targets: () => stations,
    hover: (id, c) => { if (id !== hovered) { hovered = id; if (id !== null) c.props.onActive(id); } },
    click: (id, c) => c.props.onActive(id),
    update(t, dt, c) {
      const d = c.reduced ? 99 : dt;
      pads.forEach((p, i) => {
        p.k = damp(p.k, c.props.active === i ? 1 : 0, 6, d);
        p.aura.material.opacity = p.k * 0.42;
        p.ring.scale.setScalar(1 + p.k * 0.1);
        stations[i].position.y = p.k * 0.16;
        stations[i].position.z = p.k * 0.3;
      });
      [react, node, sqlite].forEach((m, i) => { m.rotation.y = Math.sin(t * 0.9 + i) * 0.6; });
      shield.rotation.y = Math.sin(t) * 0.4;
      discs.forEach((g, i) => { g.position.y = 0.24 + i * (0.5 + pads[2].k * 0.07) + Math.sin(t * 1.6 + i * 0.7) * 0.02; });
      rack.userData.update(t);
      packets.userData.update(t);
      ui.tick(t, 8);
      app.tick(t, 8);

      const narrow = c.width / c.height < 1.5;
      // On narrow screens the camera follows the active station instead.
      const focus = narrow ? X[c.props.active] : 0;
      const aspect = c.width / c.height;
      const z = narrow ? Math.max(8.4, 7.4 / aspect) : Math.max(9, 24 / aspect);
      camera.position.x = damp(camera.position.x, focus + (narrow ? 0.9 : 1.4 + (c.enter - 0.5) * 2) + c.pointer.x * 1.1, 3.5, d);
      camera.position.y = damp(camera.position.y, 4.4 + c.pointer.y * 0.5, 3.5, d);
      camera.position.z = damp(camera.position.z, z, 3.5, d);
      camera.lookAt(narrow ? camera.position.x - 0.9 : camera.position.x * 0.2, 1.02, 0);
    },
  };
}
