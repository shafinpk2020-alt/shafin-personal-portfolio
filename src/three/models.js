import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {
  C, canvasTex, glow, halo, matte, metal, rectPoints, roundedPoly, screenGeo, screenMat, shieldShape, slabGeo,
} from './kit';

const KEY_ROWS = [
  { z: -0.5, n: 14, h: 0.07 },
  { z: -0.385, n: 14, h: 0.105 },
  { z: -0.26, n: 13, h: 0.105 },
  { z: -0.135, n: 12, h: 0.105 },
  { z: -0.01, n: 11, h: 0.105 },
  { z: 0.115, n: 8, h: 0.105, space: true },
];

/** Notebook, 3 units wide. Lid angle is driven through `setOpen(0..1)`. */
export function buildLaptop({ tex, body = '#677d85', keyGlow = C.cyan } = {}) {
  const g = new THREE.Group();
  const W = 3;
  const D = 2;
  const alu = metal(body, 0.34, { envMapIntensity: 1.1 });
  const dark = matte('#080b0c', 0.5);
  const flat = (mesh, y, z = 0) => {
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.set(0, y, z);
    g.add(mesh);
    return mesh;
  };

  flat(new THREE.Mesh(slabGeo(W, D, 0.085, 0.13, 0.02, 6), alu), 0);
  flat(new THREE.Mesh(slabGeo(W - 0.14, D - 0.14, 0.03, 0.1, 0.01, 4), dark), -0.052);

  // Recessed, back-lit keyboard well
  flat(
    new THREE.Mesh(
      screenGeo(2.56, 0.84, 0.05),
      new THREE.MeshStandardMaterial({ color: '#06090a', roughness: 0.7, emissive: keyGlow, emissiveIntensity: 0.32 })
    ),
    0.0435,
    -0.2
  );

  const cells = [];
  KEY_ROWS.forEach(({ z, n, h, space }) => {
    const usable = 2.48;
    const widths = space
      ? [1, 1, 1.15, 4.6, 1.15, 1, 1, 1]
      : Array.from({ length: n }, (_, i) => (i === 0 || i === n - 1 ? 1.35 : 1));
    const total = widths.reduce((a, b) => a + b, 0);
    let x = -usable / 2;
    widths.forEach((w) => {
      const kw = (w / total) * usable;
      cells.push([x + kw / 2, z - 0.005, kw - 0.026, h - 0.012]);
      x += kw;
    });
  });
  const keys = new THREE.InstancedMesh(new RoundedBoxGeometry(1, 1, 1, 1, 0.12), matte('#1a2226', 0.55), cells.length);
  const m = new THREE.Matrix4();
  cells.forEach(([x, z, w, h], i) => {
    m.makeScale(w, 0.028, h).setPosition(x, 0.053, z);
    keys.setMatrixAt(i, m);
  });
  g.add(keys);

  flat(new THREE.Mesh(screenGeo(1.08, 0.62, 0.055), matte('#10171b', 0.6)), 0.0434, 0.6);
  flat(new THREE.Mesh(screenGeo(1.06, 0.6, 0.05), metal('#566b72', 0.42)), 0.0446, 0.6);

  const notch = new THREE.Mesh(new RoundedBoxGeometry(0.5, 0.022, 0.03, 2, 0.008), dark);
  notch.position.set(0, 0.038, D / 2 - 0.006);
  g.add(notch);
  [[-0.55, 0.14], [-0.33, 0.14], [-0.06, 0.07]].forEach(([z, w]) => {
    [-1, 1].forEach((s) => {
      const port = new THREE.Mesh(new RoundedBoxGeometry(0.01, 0.03, w, 1, 0.004), dark);
      port.position.set((s * W) / 2, 0, z);
      g.add(port);
    });
  });

  const hinge = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 2.3, 16), matte('#0e1316', 0.4));
  hinge.rotation.z = Math.PI / 2;
  hinge.position.set(0, 0.04, -D / 2 + 0.05);
  g.add(hinge);

  const lid = new THREE.Group();
  lid.position.set(0, 0.055, -D / 2 + 0.05);
  g.add(lid);
  const shell = new THREE.Mesh(slabGeo(W, 1.98, 0.05, 0.12, 0.014, 6), alu);
  shell.position.y = 0.99;
  lid.add(shell);
  const bezel = new THREE.Mesh(
    screenGeo(W - 0.06, 1.92, 0.1),
    new THREE.MeshPhysicalMaterial({ color: '#040607', roughness: 0.12, clearcoat: 1 })
  );
  bezel.position.set(0, 0.99, 0.027);
  lid.add(bezel);
  const screen = new THREE.Mesh(screenGeo(2.8, 1.75, 0.035), screenMat(tex));
  screen.position.set(0, 1.0, 0.031);
  lid.add(screen);
  const cam = new THREE.Mesh(new THREE.CircleGeometry(0.012, 12), glow('#2a6753', 0.8));
  cam.position.set(0, 1.91, 0.031);
  lid.add(cam);
  const emblem = new THREE.Mesh(new THREE.ShapeGeometry(shieldShape(0.17), 12), glow(C.cyan, 1.4));
  emblem.position.set(0, 1.05, -0.028);
  emblem.rotation.y = Math.PI;
  lid.add(emblem);

  g.userData.screen = screen;
  g.userData.setOpen = (k) => {
    lid.rotation.x = THREE.MathUtils.lerp(Math.PI / 2 - 0.005, -0.3, k);
  };
  g.userData.setOpen(1);
  return g;
}

/** Thin-bezel desktop monitor on a stand; origin at the desk surface. */
export function buildMonitor({ tex, w = 3.2, h = 2, body = '#4b5e64', stand = true }) {
  const g = new THREE.Group();
  const alu = metal(body, 0.36);
  const head = new THREE.Group();
  head.position.y = stand ? h / 2 + 0.62 : 0;
  g.add(head);
  head.add(new THREE.Mesh(slabGeo(w, h, 0.09, 0.07, 0.016, 5), alu));
  const bezel = new THREE.Mesh(
    screenGeo(w - 0.04, h - 0.04, 0.06),
    new THREE.MeshPhysicalMaterial({ color: '#040607', roughness: 0.12, clearcoat: 1 })
  );
  bezel.position.z = 0.047;
  head.add(bezel);
  const screen = new THREE.Mesh(screenGeo(w - 0.16, h - 0.16, 0.03), screenMat(tex));
  screen.position.z = 0.052;
  head.add(screen);
  if (stand) {
    const neck = new THREE.Mesh(slabGeo(0.34, 1, 0.06, 0.03, 0.01), alu);
    neck.position.set(0, 0.5, -0.09);
    g.add(neck);
    const plate = new THREE.Mesh(slabGeo(1.25, 0.78, 0.045, 0.14, 0.012, 6), alu);
    plate.rotation.x = -Math.PI / 2;
    plate.position.y = 0.022;
    g.add(plate);
  }
  g.userData.screen = screen;
  g.userData.head = head;
  return g;
}

/** Server cabinet, about 1 x 2.6 x 1, origin at floor. LEDs blink via `update(t)`. */
export function buildRack({ units = 9, accent = C.cyan, seed = 0 } = {}) {
  const g = new THREE.Group();
  const H = 2.6;
  const shell = new THREE.Mesh(
    new RoundedBoxGeometry(1.06, H, 1, 2, 0.03),
    matte('#11191e', 0.5, { metalness: 0.7 })
  );
  shell.position.set(0, H / 2, -0.03);
  g.add(shell);
  [-0.5, 0.5].forEach((x) => {
    const rail = new THREE.Mesh(new RoundedBoxGeometry(0.06, H - 0.06, 0.05, 1, 0.01), metal('#465f69', 0.36));
    rail.position.set(x, H / 2, 0.48);
    g.add(rail);
  });
  const uh = (H - 0.24) / units;
  const faces = new THREE.InstancedMesh(
    new RoundedBoxGeometry(0.9, uh - 0.035, 0.06, 1, 0.012),
    metal('#455d65', 0.42),
    units
  );
  const vents = new THREE.InstancedMesh(
    new THREE.BoxGeometry(0.018, uh - 0.11, 0.02),
    matte('#0a0e10', 0.6),
    units * 12
  );
  const leds = new THREE.InstancedMesh(
    new THREE.BoxGeometry(0.024, 0.024, 0.012),
    new THREE.MeshBasicMaterial({ toneMapped: false }),
    units * 4
  );
  const m = new THREE.Matrix4();
  for (let u = 0; u < units; u += 1) {
    const y = 0.14 + uh * (u + 0.5);
    faces.setMatrixAt(u, m.makeTranslation(0, y, 0.47));
    for (let v = 0; v < 12; v += 1) vents.setMatrixAt(u * 12 + v, m.makeTranslation(-0.36 + v * 0.038, y, 0.497));
    for (let l = 0; l < 4; l += 1) leds.setMatrixAt(u * 4 + l, m.makeTranslation(0.2 + l * 0.06, y, 0.505));
  }
  g.add(faces, vents, leds);
  const strip = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.014, 0.014), glow(accent, 2));
  strip.position.set(0, H - 0.07, 0.5);
  g.add(strip);

  const on = new THREE.Color(accent);
  const alt = new THREE.Color(C.green);
  const off = new THREE.Color('#20323c');
  let lastStep = -1;
  g.userData.update = (t) => {
    const step = Math.floor(t * 7);
    if (step === lastStep) return;
    lastStep = step;
    for (let i = 0; i < units * 4; i += 1) {
      const r = Math.sin(i * 78.2 + seed * 31 + Math.floor(step / (1 + (i % 3))) * 12.9) * 43758.5;
      leds.setColorAt(i, r - Math.floor(r) > 0.42 ? (i % 4 === 0 ? alt : on) : off);
    }
    leds.instanceColor.needsUpdate = true;
  };
  g.userData.update(0);
  return g;
}

/* Coarse continent outlines as [lon, lat], enough to read as Earth in dots. */
const LAND = [
  [[-168, 66], [-156, 71], [-125, 70], [-95, 72], [-80, 73], [-62, 60], [-55, 52], [-66, 45], [-75, 38], [-81, 31], [-80, 25], [-84, 30], [-97, 27], [-97, 19], [-88, 21], [-83, 9], [-92, 14], [-106, 21], [-115, 31], [-124, 40], [-125, 49], [-135, 58], [-152, 59], [-165, 55]],
  [[-78, 8], [-62, 11], [-50, 1], [-35, -6], [-39, -18], [-48, -27], [-58, -36], [-66, -46], [-70, -54], [-75, -48], [-72, -30], [-70, -18], [-81, -5]],
  [[-17, 15], [-10, 30], [-5, 36], [10, 37], [20, 32], [32, 31], [43, 12], [51, 11], [41, -3], [40, -16], [33, -27], [20, -35], [12, -17], [9, 4], [-8, 5]],
  [[-10, 37], [-9, 43], [-1, 46], [-4, 48], [8, 54], [10, 58], [5, 60], [14, 68], [28, 71], [60, 69], [80, 73], [105, 77], [140, 73], [178, 68], [163, 60], [156, 52], [140, 54], [130, 43], [127, 35], [121, 38], [121, 29], [108, 19], [106, 9], [100, 13], [103, 2], [98, 10], [94, 17], [88, 22], [80, 15], [77, 8], [72, 20], [66, 25], [56, 27], [48, 30], [58, 22], [52, 16], [43, 13], [35, 28], [36, 36], [26, 38], [20, 38], [13, 45], [18, 40], [12, 38], [8, 44], [0, 39]],
  [[114, -22], [122, -17], [131, -12], [137, -12], [142, -11], [146, -19], [153, -27], [150, -37], [140, -38], [130, -32], [116, -35]],
  [[-55, 60], [-45, 60], [-22, 70], [-20, 81], [-50, 82], [-68, 77]],
  [[95, 5], [105, -5], [115, -8], [118, 2], [110, 2], [104, -1]],
  [[131, -1], [141, -3], [150, -10], [138, -8]],
  [[130, 31], [136, 34], [141, 37], [142, 44], [139, 38], [133, 35]],
  [[-6, 50], [1, 51], [-2, 57], [-5, 58]],
  [[44, -25], [47, -25], [50, -15], [45, -17]],
];

export const latLon = (lat, lon, r) => {
  const phi = THREE.MathUtils.degToRad(90 - lat);
  const th = THREE.MathUtils.degToRad(lon + 180);
  return new THREE.Vector3(
    -r * Math.sin(phi) * Math.cos(th),
    r * Math.cos(phi),
    r * Math.sin(phi) * Math.sin(th)
  );
};

/** Dotted Earth with network arcs and a pin on Kerala. */
export function buildGlobe({ r = 1, dots = 5200, arcs = true } = {}) {
  const g = new THREE.Group();
  const c = document.createElement('canvas');
  c.width = 360;
  c.height = 180;
  const x = c.getContext('2d', { willReadFrequently: true });
  x.fillStyle = '#fff';
  LAND.forEach((poly) => {
    x.beginPath();
    poly.forEach(([lo, la], i) => (i ? x.lineTo(lo + 180, 90 - la) : x.moveTo(lo + 180, 90 - la)));
    x.fill();
  });
  const px = x.getImageData(0, 0, 360, 180).data;
  const land = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < dots; i += 1) {
    const y = 1 - (i / (dots - 1)) * 2;
    const lat = THREE.MathUtils.radToDeg(Math.asin(y));
    const lon = (THREE.MathUtils.radToDeg(golden * i) % 360) - 180;
    const ix = (Math.min(179, Math.floor(90 - lat)) * 360 + Math.floor(lon + 180)) * 4;
    if (px[ix + 3] > 128) land.push(latLon(lat, lon, r));
  }
  const dotMesh = new THREE.InstancedMesh(
    new THREE.CircleGeometry(r * 0.0125, 6),
    new THREE.MeshBasicMaterial({ color: new THREE.Color('#5fd9ff').multiplyScalar(1.5), side: THREE.DoubleSide }),
    land.length
  );
  const o = new THREE.Object3D();
  land.forEach((p, i) => {
    o.position.copy(p);
    o.lookAt(p.x * 2, p.y * 2, p.z * 2);
    o.updateMatrix();
    dotMesh.setMatrixAt(i, o.matrix);
  });
  dotMesh.frustumCulled = false;
  g.add(dotMesh);

  // Dark core hides the far side; a fresnel rim gives it atmosphere.
  g.add(
    new THREE.Mesh(
      new THREE.SphereGeometry(r * 0.985, 48, 32),
      new THREE.ShaderMaterial({
        vertexShader: `varying vec3 n; varying vec3 v;
          void main(){ vec4 mv=modelViewMatrix*vec4(position,1.); n=normalize(normalMatrix*normal); v=normalize(-mv.xyz); gl_Position=projectionMatrix*mv; }`,
        fragmentShader: `varying vec3 n; varying vec3 v;
          void main(){ float f=pow(1.-max(dot(n,v),0.),2.6); vec3 c=mix(vec3(.004,.016,.022),vec3(.06,.62,.46),f); gl_FragColor=vec4(c,1.);
          #include <colorspace_fragment>
          }`,
      })
    )
  );

  const hub = latLon(10.98, 76.22, r);
  const pin = halo(C.green, r * 0.34, 0.95);
  pin.position.copy(hub).multiplyScalar(1.01);
  g.add(pin);
  const curves = [];
  if (arcs) {
    const arcMat = new THREE.MeshBasicMaterial({ color: C.cyan, transparent: true, opacity: 0.55 });
    [[51.5, 0], [37.8, -122.4], [1.35, 103.8], [25.2, 55.3], [-33.9, 151.2], [40.7, -74], [35.7, 139.7]].forEach(([la, lo]) => {
      const b = latLon(la, lo, r);
      const lift = Math.min(1 + (hub.distanceTo(b) / r) * 0.36, 1.85);
      const mid = hub.clone().add(b).normalize().multiplyScalar(r * lift);
      const curve = new THREE.QuadraticBezierCurve3(hub, mid, b);
      curves.push(curve);
      g.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 36, r * 0.0042, 4), arcMat));
    });
  }
  g.userData.curves = curves;
  g.userData.pin = pin;
  return g;
}

/** Floating glass interface panel with a lit rim. */
export function buildPanel({ tex, w, h, color = C.cyan, r = 0.05, opacity = 0.94 }) {
  const g = new THREE.Group();
  const back = new THREE.Mesh(
    slabGeo(w + 0.05, h + 0.05, 0.04, r + 0.02, 0.01, 5),
    metal('#273740', 0.25, { envMapIntensity: 1.3 })
  );
  back.position.z = -0.026;
  g.add(back);
  g.add(new THREE.Mesh(screenGeo(w, h, r), screenMat(tex, { transparent: opacity < 1, opacity })));
  const rim = roundedPoly(rectPoints(w + 0.052, h + 0.052, r + 0.02))
    .getPoints(6)
    .map((p) => new THREE.Vector3(p.x, p.y, 0));
  const line = new THREE.LineLoop(
    new THREE.BufferGeometry().setFromPoints(rim),
    new THREE.LineBasicMaterial({ color: new THREE.Color(color).multiplyScalar(1.4) })
  );
  line.position.z = 0.002;
  g.add(line);
  return g;
}

export function buildShield({ s = 1, depth = 0.22, color = '#159c6f', rim = '#ddf1ea' } = {}) {
  const g = new THREE.Group();
  const opt = { bevelEnabled: true, bevelThickness: 0.05 * s, bevelSegments: 3, curveSegments: 16 };
  const outer = shieldShape(s);
  outer.holes.push(new THREE.Path(shieldShape(s * 0.84).getPoints(16)));
  const frame = new THREE.Mesh(
    new THREE.ExtrudeGeometry(outer, { ...opt, depth, bevelSize: 0.028 * s }),
    metal(rim, 0.18)
  );
  frame.position.z = -depth / 2;
  const core = new THREE.Mesh(
    new THREE.ExtrudeGeometry(shieldShape(s * 0.82), { ...opt, depth: depth * 0.35, bevelSize: 0.05 * s }),
    metal(color, 0.28, { emissive: color, emissiveIntensity: 0.12 })
  );
  core.position.z = -depth * 0.18;
  g.add(frame, core);
  const lockMat = metal('#f5fbf9', 0.15);
  const body = new THREE.Mesh(slabGeo(0.62 * s, 0.48 * s, 0.16 * s, 0.08 * s, 0.02 * s), lockMat);
  body.position.set(0, -0.16 * s, depth * 0.55);
  const shackle = new THREE.Mesh(new THREE.TorusGeometry(0.19 * s, 0.045 * s, 10, 24, Math.PI), lockMat);
  shackle.position.set(0, 0.07 * s, depth * 0.55);
  const hole = new THREE.Mesh(new THREE.CircleGeometry(0.062 * s, 16), glow(C.green, 2));
  hole.position.set(0, -0.15 * s, depth * 0.55 + 0.083 * s);
  g.add(body, shackle, hole);
  g.userData = { core, shackle, lockY: shackle.position.y };
  return g;
}

/** Radar dial texture plus a conic sweep, lying on the floor. */
export function buildRadar({ r = 3, color = C.cyan } = {}) {
  const g = new THREE.Group();
  const { tex } = canvasTex(1024, 1024, (x) => {
    x.clearRect(0, 0, 1024, 1024);
    x.save();
    x.translate(512, 512);
    const fill = x.createRadialGradient(0, 0, 0, 0, 0, 500);
    fill.addColorStop(0, 'rgba(34,211,238,.20)');
    fill.addColorStop(1, 'rgba(14,122,86,.05)');
    x.fillStyle = fill;
    x.beginPath();
    x.arc(0, 0, 500, 0, 7);
    x.fill();
    x.strokeStyle = color;
    [125, 250, 375, 498].forEach((q, i) => {
      x.globalAlpha = i === 3 ? 0.95 : 0.5;
      x.lineWidth = i === 3 ? 5 : 2;
      x.beginPath();
      x.arc(0, 0, q, 0, 7);
      x.stroke();
    });
    for (let a = 0; a < 360; a += 3) {
      const major = a % 30 === 0;
      x.save();
      x.rotate((a * Math.PI) / 180);
      x.globalAlpha = major ? 0.9 : 0.35;
      x.lineWidth = major ? 3 : 1.5;
      x.beginPath();
      x.moveTo(major ? 462 : 480, 0);
      x.lineTo(496, 0);
      x.stroke();
      if (major) {
        x.globalAlpha = 0.2;
        x.beginPath();
        x.moveTo(0, 0);
        x.lineTo(462, 0);
        x.stroke();
      }
      x.restore();
    }
    x.restore();
  });
  const dial = new THREE.Mesh(
    new THREE.PlaneGeometry(r * 2, r * 2),
    new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, toneMapped: false })
  );
  dial.rotation.x = -Math.PI / 2;
  g.add(dial);

  const sweep = new THREE.Mesh(
    new THREE.CircleGeometry(r * 0.975, 64),
    new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      uniforms: { uA: { value: 0 }, uC: { value: new THREE.Color(color) } },
      vertexShader:
        'varying vec2 p; void main(){ p=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
      fragmentShader: `uniform float uA; uniform vec3 uC; varying vec2 p;
        void main(){ float a=mod(uA-atan(p.y,p.x), 6.28318)/6.28318; gl_FragColor=vec4(uC, pow(1.-a,7.)*.5); }`,
    })
  );
  sweep.rotation.x = -Math.PI / 2;
  sweep.position.y = 0.012;
  g.add(sweep);
  g.userData.setAngle = (a) => {
    sweep.material.uniforms.uA.value = a;
  };
  return g;
}
