import * as THREE from 'three';

export const C = {
  navy: '#0e161b',
  steel: '#26333a',
  emerald: '#12b27c',
  cyan: '#22d3ee',
  green: '#34d399',
  ice: '#e4f2ed',
  red: '#ff5470',
  amber: '#ffb648',
};

export const FONT_DISPLAY = 'Archivo, "Segoe UI", sans-serif';
export const FONT_MONO = '"JetBrains Mono", ui-monospace, Consolas, monospace';

export const lerp = THREE.MathUtils.lerp;
export const clamp = THREE.MathUtils.clamp;
export const damp = (a, b, lambda, dt) => lerp(a, b, 1 - Math.exp(-lambda * dt));
export const smooth = (x, a = 0, b = 1) => THREE.MathUtils.smoothstep(x, a, b);

/** Polygon from [x, y, cornerRadius] points; radii are clamped to the edges. */
export function roundedPoly(points, Type = THREE.Shape) {
  const s = new Type();
  const n = points.length;
  points.forEach((p, i) => {
    const a = points[(i - 1 + n) % n];
    const b = points[(i + 1) % n];
    const la = Math.hypot(a[0] - p[0], a[1] - p[1]);
    const lb = Math.hypot(b[0] - p[0], b[1] - p[1]);
    const r = Math.min(p[2] || 0, la / 2.02, lb / 2.02);
    const x1 = p[0] + ((a[0] - p[0]) / la) * r;
    const y1 = p[1] + ((a[1] - p[1]) / la) * r;
    const x2 = p[0] + ((b[0] - p[0]) / lb) * r;
    const y2 = p[1] + ((b[1] - p[1]) / lb) * r;
    if (i === 0) s.moveTo(x1, y1);
    else s.lineTo(x1, y1);
    if (r > 0) {
      const k = 0.45;
      s.bezierCurveTo(
        lerp(p[0], x1, k), lerp(p[1], y1, k),
        lerp(p[0], x2, k), lerp(p[1], y2, k),
        x2, y2
      );
    }
  });
  s.closePath();
  return s;
}

export const rectPoints = (w, h, r, cx = 0, cy = 0) => [
  [cx - w / 2, cy - h / 2, r],
  [cx - w / 2, cy + h / 2, r],
  [cx + w / 2, cy + h / 2, r],
  [cx + w / 2, cy - h / 2, r],
];

/** Rounded slab with bevelled edges, centred, thickness along z. */
export function slabGeo(w, h, d, r = 0.06, bevel = 0.012, segs = 5) {
  const b = Math.min(bevel, d / 2.2);
  const g = new THREE.ExtrudeGeometry(roundedPoly(rectPoints(w - b * 2, h - b * 2, r)), {
    depth: d - b * 2,
    bevelEnabled: true,
    bevelSize: b,
    bevelThickness: b,
    bevelSegments: 2,
    curveSegments: segs,
  });
  g.translate(0, 0, -(d - b * 2) / 2);
  return g;
}

/** Rounded plane whose UVs cover 0..1, for screens and cards. */
export function screenGeo(w, h, r = 0.04) {
  const g = new THREE.ShapeGeometry(roundedPoly(rectPoints(w, h, r)), 6);
  const p = g.attributes.position;
  const uv = g.attributes.uv;
  for (let i = 0; i < p.count; i += 1) uv.setXY(i, p.getX(i) / w + 0.5, p.getY(i) / h + 0.5);
  return g;
}

export function shieldShape(s = 1) {
  const p = new THREE.Shape();
  p.moveTo(0, 1.1 * s);
  p.bezierCurveTo(0.3 * s, 0.9 * s, 0.6 * s, 0.82 * s, 0.86 * s, 0.8 * s);
  p.bezierCurveTo(0.9 * s, 0.05 * s, 0.66 * s, -0.68 * s, 0, -1.05 * s);
  p.bezierCurveTo(-0.66 * s, -0.68 * s, -0.9 * s, 0.05 * s, -0.86 * s, 0.8 * s);
  p.bezierCurveTo(-0.6 * s, 0.82 * s, -0.3 * s, 0.9 * s, 0, 1.1 * s);
  return p;
}

export const metal = (color = '#9eb5ac', roughness = 0.3, extra = {}) =>
  new THREE.MeshStandardMaterial({ color, metalness: 1, roughness, ...extra });

export const matte = (color = C.steel, roughness = 0.6, extra = {}) =>
  new THREE.MeshStandardMaterial({ color, metalness: 0.2, roughness, ...extra });

/** Clear-coated dark glass: reads as glass without a costly transmission pass. */
export const glass = (color = '#16242c', opacity = 0.62, extra = {}) =>
  new THREE.MeshPhysicalMaterial({
    color,
    metalness: 0.1,
    roughness: 0.08,
    clearcoat: 1,
    clearcoatRoughness: 0.05,
    transparent: true,
    opacity,
    ...extra,
  });

/** Self-lit surface; multiplying past 1 keeps it bright through tone mapping. */
export const glow = (color, k = 1.6, extra = {}) =>
  new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(k), ...extra });

let haloTex = null;
function haloTexture() {
  if (haloTex) return haloTex;
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d');
  const r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  r.addColorStop(0, 'rgba(255,255,255,1)');
  r.addColorStop(0.25, 'rgba(255,255,255,.42)');
  r.addColorStop(0.6, 'rgba(255,255,255,.08)');
  r.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = r;
  g.fillRect(0, 0, 128, 128);
  haloTex = new THREE.CanvasTexture(c);
  return haloTex;
}

/** Additive light bloom, faked with a sprite instead of a post-process pass. */
export function halo(color, size = 1, opacity = 0.5) {
  const s = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: haloTexture().clone(),
      color,
      opacity,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  s.scale.setScalar(size);
  return s;
}

/** Canvas-backed texture. `draw(g, w, h, t)` can be re-run via `paint(t)`. */
export function canvasTex(w, h, draw) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const g = c.getContext('2d');
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  let lastPaint = -1;
  const paint = (t = 0) => {
    draw(g, w, h, t);
    tex.needsUpdate = true;
  };
  paint(0);
  return {
    tex,
    paint,
    /** Repaint at most `fps` times a second. */
    tick(t, fps = 12) {
      if (lastPaint >= 0 && t - lastPaint < 1 / fps) return;
      lastPaint = t;
      paint(t);
    },
  };
}

export const screenMat = (tex, extra = {}) =>
  new THREE.MeshBasicMaterial({ map: tex, toneMapped: false, ...extra });

/** Drifting dust that parts around the pointer. Runs entirely on the GPU. */
export function particles({ count = 400, box = [12, 7, 8], size = 5, colors = [C.cyan, C.emerald, C.green] }) {
  const pos = new Float32Array(count * 3);
  const col = new Float32Array(count * 3);
  const seed = new Float32Array(count);
  const c = new THREE.Color();
  for (let i = 0; i < count; i += 1) {
    for (let a = 0; a < 3; a += 1) pos[i * 3 + a] = (Math.random() - 0.5) * box[a];
    c.set(colors[i % colors.length]).toArray(col, i * 3);
    seed[i] = Math.random();
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('tint', new THREE.BufferAttribute(col, 3));
  geo.setAttribute('seed', new THREE.BufferAttribute(seed, 1));
  const mat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uT: { value: 0 },
      uP: { value: new THREE.Vector3(99, 99, 0) },
      uS: { value: size },
      uH: { value: 800 },
    },
    vertexShader: `
      attribute vec3 tint; attribute float seed;
      uniform float uT, uS, uH; uniform vec3 uP;
      varying vec3 vC; varying float vA;
      void main(){
        vec3 p = position;
        p.x += sin(uT*.12 + seed*40.)*.35;
        p.y += sin(uT*.17 + seed*70.)*.4;
        p.z += cos(uT*.10 + seed*90.)*.35;
        vec2 d = p.xy - uP.xy; float l = length(d);
        p.xy += normalize(d + .0001) * smoothstep(1.7, 0., l) * .7;
        vec4 mv = modelViewMatrix * vec4(p, 1.);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = uS * (.35 + seed) * uH / 800. * (6. / -mv.z);
        vC = tint; vA = .25 + .6 * abs(sin(uT*.5 + seed*60.));
      }`,
    fragmentShader: `
      varying vec3 vC; varying float vA;
      void main(){ float d = length(gl_PointCoord - .5); gl_FragColor = vec4(vC, smoothstep(.5, .0, d) * vA); }`,
  });
  const pts = new THREE.Points(geo, mat);
  pts.frustumCulled = false;
  pts.userData.update = (t, ctx, x = 99, y = 99) => {
    mat.uniforms.uT.value = t;
    mat.uniforms.uP.value.set(x, y, 0);
    mat.uniforms.uH.value = ctx.height;
  };
  return pts;
}

/** Packets of light that travel along a set of curves. */
export function flow(curves, { perCurve = 3, size = 0.035, speed = 0.22, colors = [C.cyan] } = {}) {
  const n = curves.length * perCurve;
  const mesh = new THREE.InstancedMesh(
    new THREE.SphereGeometry(size, 8, 6),
    new THREE.MeshBasicMaterial({ toneMapped: false }),
    n
  );
  mesh.frustumCulled = false;
  const m = new THREE.Matrix4();
  const v = new THREE.Vector3();
  const c = new THREE.Color();
  for (let i = 0; i < n; i += 1) {
    mesh.setColorAt(i, c.set(colors[Math.floor(i / perCurve) % colors.length]));
  }
  mesh.userData.update = (t) => {
    for (let i = 0; i < n; i += 1) {
      const ci = Math.floor(i / perCurve);
      const u = (t * speed + (i % perCurve) / perCurve + ci * 0.137) % 1;
      curves[ci].getPointAt(u, v);
      const s = Math.sin(u * Math.PI) ** 0.5;
      m.makeScale(s, s, s).setPosition(v);
      mesh.setMatrixAt(i, m);
    }
    mesh.instanceMatrix.needsUpdate = true;
  };
  return mesh;
}

export function tube(curve, color, radius = 0.008, opacity = 0.4, segs = 40) {
  return new THREE.Mesh(
    new THREE.TubeGeometry(curve, segs, radius, 5),
    new THREE.MeshBasicMaterial({ color, transparent: true, opacity, depthWrite: false })
  );
}

export function keyLight(color = '#ffffff', intensity = 2.4, pos = [3, 6, 5], extent = 5, size = 1024) {
  const l = new THREE.DirectionalLight(color, intensity);
  l.position.set(...pos);
  l.castShadow = true;
  l.shadow.mapSize.set(size, size);
  const cam = l.shadow.camera;
  cam.left = cam.bottom = -extent;
  cam.right = cam.top = extent;
  cam.near = 0.5;
  cam.far = 24;
  l.shadow.bias = -0.0006;
  l.shadow.normalBias = 0.02;
  l.shadow.radius = 4;
  return l;
}

export const castAll = (root, cast = true, receive = true) => {
  root.traverse((o) => {
    if (o.isMesh && !o.material.transparent && !o.material.isMeshBasicMaterial) {
      o.castShadow = cast;
      o.receiveShadow = receive;
    }
  });
  return root;
};

/** Soft dark ellipse that grounds an object without another shadow map. */
export function contactShadow(w, d, opacity = 0.6) {
  const s = new THREE.Mesh(
    new THREE.PlaneGeometry(w, d),
    new THREE.MeshBasicMaterial({
      map: haloTexture().clone(),
      color: 0x000000,
      transparent: true,
      opacity,
      depthWrite: false,
    })
  );
  // The halo's brightness lives in alpha, so tinting it black gives a shadow.
  s.rotation.x = -Math.PI / 2;
  return s;
}

/** Canvas text needs the web fonts; never wait more than a moment for them. */
export function fontsReady() {
  const load = Promise.all([
    document.fonts.load(`800 40px Archivo`),
    document.fonts.load(`500 20px "JetBrains Mono"`),
  ]).catch(() => {});
  return Promise.race([load, new Promise((r) => setTimeout(r, 1800))]);
}
