import * as THREE from 'three';
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js';
import { BRAND_ICONS } from '../data/brandIcons';
import { C, glow, metal, roundedPoly, shieldShape } from './kit';

const loader = new SVGLoader();
const cache = new Map();

/** Brand vector path -> extruded geometry, 1 unit across, centred. */
function brandGeometry(key) {
  if (cache.has(key)) return cache.get(key).clone();
  const { paths } = loader.parse(`<svg viewBox="0 0 24 24"><path d="${BRAND_ICONS[key].d}"/></svg>`);
  const shapes = paths.flatMap((p) => p.toShapes());
  const geo = new THREE.ExtrudeGeometry(shapes, {
    depth: 3,
    bevelEnabled: true,
    bevelSize: 0.16,
    bevelOffset: -0.16,
    bevelThickness: 0.3,
    bevelSegments: 2,
    curveSegments: 6,
  });
  geo.center();
  geo.computeBoundingBox();
  const size = geo.boundingBox.getSize(new THREE.Vector3());
  const k = 1 / Math.max(size.x, size.y);
  geo.scale(k, -k, k);
  // The y flip reverses winding; swap two corners of each triangle to restore it.
  ['position', 'normal', 'uv'].forEach((name) => {
    const a = geo.attributes[name];
    const n = a.itemSize;
    for (let i = 0; i < a.count; i += 3) {
      for (let c = 0; c < n; c += 1) {
        const v = a.array[(i + 1) * n + c];
        a.array[(i + 1) * n + c] = a.array[(i + 2) * n + c];
        a.array[(i + 2) * n + c] = v;
      }
    }
  });
  cache.set(key, geo);
  return geo.clone();
}

export function brandMesh(key, { size = 1, color, roughness = 0.3 } = {}) {
  const hex = color || BRAND_ICONS[key].hex;
  const face = metal(hex, roughness, { metalness: 0.55, emissive: hex, emissiveIntensity: 0.22 });
  const side = metal(new THREE.Color(hex).multiplyScalar(0.5), 0.35, { metalness: 0.8 });
  const m = new THREE.Mesh(brandGeometry(key), [face, side]);
  m.scale.setScalar(size);
  m.castShadow = true;
  return m;
}

/* Concepts that have no brand mark get a small modelled symbol. */
function radarSymbol() {
  const g = new THREE.Group();
  [0.46, 0.3, 0.14].forEach((r) => g.add(new THREE.Mesh(new THREE.TorusGeometry(r, 0.028, 8, 48), metal('#7cc4ff', 0.25))));
  const hand = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.035, 0.05), glow(C.cyan, 1.8));
  hand.geometry.translate(0.23, 0, 0);
  g.add(hand);
  g.userData.spin = hand;
  const blip = new THREE.Mesh(new THREE.SphereGeometry(0.05, 12, 8), glow(C.green, 2));
  blip.position.set(-0.2, 0.2, 0.02);
  g.add(blip);
  return g;
}
function pulseSymbol() {
  const g = new THREE.Group();
  const shield = new THREE.Mesh(
    new THREE.ExtrudeGeometry(shieldShape(0.48), { depth: 0.1, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 2 }),
    metal('#2f7bff', 0.25)
  );
  shield.position.z = -0.08;
  g.add(shield);
  const pts = [[-0.32, 0], [-0.14, 0], [-0.05, 0.22], [0.07, -0.24], [0.15, 0], [0.32, 0]].map(([x, y]) => new THREE.Vector3(x, y, 0.1));
  const path = new THREE.CurvePath();
  for (let i = 1; i < pts.length; i += 1) path.add(new THREE.LineCurve3(pts[i - 1], pts[i]));
  g.add(new THREE.Mesh(new THREE.TubeGeometry(path, 60, 0.026, 8), glow('#ffffff', 1.4)));
  return g;
}
function networkSymbol() {
  const g = new THREE.Group();
  const nodes = [[0, 0.34], [-0.36, -0.22], [0.36, -0.22], [0, -0.02]].map(([x, y]) => new THREE.Vector3(x, y, 0));
  nodes.forEach((p, i) => {
    const s = new THREE.Mesh(new THREE.SphereGeometry(i === 3 ? 0.13 : 0.1, 20, 14), i === 3 ? glow(C.green, 1.2) : metal('#7cc4ff', 0.2));
    s.position.copy(p);
    g.add(s);
  });
  [[0, 3], [1, 3], [2, 3], [1, 2]].forEach(([a, b]) => {
    g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.LineCurve3(nodes[a], nodes[b]), 1, 0.025, 8), metal('#cfe2ff', 0.25)));
  });
  return g;
}

const IDS = {
  expressjs: 'express',
  'kali-linux': 'kalilinux',
  'burp-suite': 'burpsuite',
};
const SYMBOLS = { nmap: radarSymbol, siem: pulseSymbol, 'network-security': networkSymbol };

/** 3D mark for an entry in TECH_UNIVERSE_MODELS, about 1 unit across. */
export function techMark(id) {
  if (SYMBOLS[id]) return SYMBOLS[id]();
  return brandMesh(IDS[id] || id);
}

export function checkShape(s = 1) {
  return roundedPoly(
    [[-0.5, 0.02, 0.04], [-0.34, 0.18, 0.04], [-0.12, -0.04, 0.02], [0.36, 0.42, 0.04], [0.52, 0.26, 0.04], [-0.12, -0.38, 0.04]].map(([x, y, r]) => [x * s, y * s, r * s])
  );
}
