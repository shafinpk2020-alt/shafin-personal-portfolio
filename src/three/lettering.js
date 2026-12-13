import * as THREE from 'three';
import { metal, roundedPoly } from './kit';

/**
 * Custom wide grotesque drawn for this site: cap height 1, heavy stems, squared
 * bowls. Outlines are extruded and bevelled into real geometry, so no font file
 * has to be downloaded to build the 3D name.
 */
const T = 0.21; // stem
const B = 0.18; // bar
const box = (x1, y1, x2, y2, r, r2 = r) => [
  [x1, y1, r],
  [x1, y2, r],
  [x2, y2, r2],
  [x2, y1, r2],
];

const GLYPHS = {
  M: { w: 1.14, o: [[0, 0], [0, 1], [0.28, 1], [0.57, 0.45], [0.86, 1], [1.14, 1], [1.14, 0], [0.93, 0], [0.93, 0.62], [0.665, 0.13], [0.475, 0.13], [0.21, 0.62], [0.21, 0]] },
  O: { w: 1.06, o: box(0, 0, 1.06, 1, 0.36), h: [box(T, B, 1.06 - T, 1 - B, 0.17)] },
  H: { w: 1, o: [[0, 0], [0, 1], [T, 1], [T, 0.595], [1 - T, 0.595], [1 - T, 1], [1, 1], [1, 0], [1 - T, 0], [1 - T, 0.41], [T, 0.41], [T, 0]] },
  A: { w: 1.16, o: [[0, 0], [0.44, 1], [0.72, 1], [1.16, 0], [0.925, 0], [0.838, 0.205], [0.322, 0.205], [0.235, 0]], h: [[[0.398, 0.385], [0.58, 0.81], [0.762, 0.385]]] },
  E: { w: 0.84, o: [[0, 0], [0, 1], [0.84, 1], [0.84, 1 - B], [T, 1 - B], [T, 0.59], [0.77, 0.59], [0.77, 0.415], [T, 0.415], [T, B], [0.84, B], [0.84, 0]] },
  D: { w: 1.04, o: box(0, 0, 1.04, 1, 0, 0.4), h: [box(T, B, 1.04 - T, 1 - B, 0, 0.22)] },
  S: { w: 0.96, o: [[0.02, 0], [0.02, B], [0.96 - T, B, 0.11], [0.96 - T, 0.41, 0.11], [0, 0.41, 0.29], [0, 1, 0.29], [0.93, 1], [0.93, 1 - B], [T, 1 - B, 0.11], [T, 0.59, 0.11], [0.96, 0.59, 0.29], [0.96, 0, 0.29]] },
  F: { w: 0.82, o: [[0, 0], [0, 1], [0.82, 1], [0.82, 1 - B], [T, 1 - B], [T, 0.565], [0.75, 0.565], [0.75, 0.385], [T, 0.385], [T, 0]] },
  I: { w: T, o: box(0, 0, T, 1, 0) },
  N: { w: 1.04, o: [[0, 0], [0, 1], [0.25, 1], [0.83, 0.32], [0.83, 1], [1.04, 1], [1.04, 0], [0.79, 0], [T, 0.68], [T, 0]] },
  P: { w: 0.97, o: [[0, 0], [0, 1], [0.97, 1, 0.33], [0.97, 0.32, 0.33], [T, 0.32], [T, 0]], h: [box(T, 0.5, 0.97 - T, 1 - B, 0, 0.15)] },
  K: { w: 1.06, o: [[0, 0], [0, 1], [T, 1], [T, 0.585], [0.75, 1], [1.05, 1], [0.475, 0.555], [1.07, 0], [0.775, 0], [0.32, 0.435], [T, 0.35], [T, 0]] },
};

const GAP = 0.125;
const SPACE = 0.36;
const soften = (pts) => pts.map(([x, y, r]) => [x, y, r || 0.016]);

/**
 * Tilts the normals of the flat front face as if it were slightly pillowed.
 * A flat chrome face reflects one colour; this gives it the rolling highlight
 * of polished metal at no geometry cost.
 */
function pillow(geo, w, kx = 0.5, ky = 0.8) {
  const p = geo.attributes.position;
  const n = geo.attributes.normal;
  const v = new THREE.Vector3();
  for (let i = 0; i < p.count; i += 1) {
    if (n.getZ(i) > 0.98) {
      v.set(((p.getX(i) - w / 2) / w) * kx, (p.getY(i) - 0.5) * ky, 1).normalize();
      n.setXYZ(i, v.x, v.y, v.z);
    }
  }
}

export const chrome = () => metal('#e6eefb', 0.16, { envMapIntensity: 1.25 });
export const chromeSide = () =>
  metal('#2b62c9', 0.26, { envMapIntensity: 1.15, emissive: '#0a2a6b', emissiveIntensity: 0.35 });

/** Returns a group of letter groups; `userData.width` is the line width. */
export function buildWord(text, { depth = 0.3, bevel = 0.026, materials } = {}) {
  const mats = materials || [chrome(), chromeSide()];
  const line = new THREE.Group();
  let x = 0;
  [...text].forEach((ch) => {
    if (ch === ' ') {
      x += SPACE;
      return;
    }
    const g = GLYPHS[ch];
    const shape = roundedPoly(soften(g.o));
    (g.h || []).forEach((h) => shape.holes.push(roundedPoly(soften(h), THREE.Path)));
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth,
      bevelEnabled: true,
      bevelSize: bevel,
      bevelOffset: -bevel * 0.6,
      bevelThickness: bevel,
      bevelSegments: 3,
      curveSegments: 10,
    });
    pillow(geo, g.w);
    geo.translate(-g.w / 2, -0.5, -depth / 2);
    const letter = new THREE.Mesh(geo, mats);
    letter.castShadow = true;
    const holder = new THREE.Group();
    holder.position.set(x + g.w / 2, 0.5, 0);
    holder.add(letter);
    line.add(holder);
    x += g.w + GAP;
  });
  line.userData.width = x - GAP;
  return line;
}
