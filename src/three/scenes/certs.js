import * as THREE from 'three';
import { C, canvasTex, castAll, damp, fontsReady, glow, halo, keyLight, matte, metal, particles, screenGeo, slabGeo } from '../kit';
import { checkShape } from '../logos';
import { text } from '../screens';

const ACCENT = { sec: C.emerald, dev: C.green, hybrid: C.cyan };
const W = 2.5;
const H = 1.68;

const wrap = (g, s, x, y, max, size, lh, color, opt) => {
  text(g, '', x, y, size, color, opt);
  let line = '';
  let yy = y;
  s.split(' ').forEach((w) => {
    const next = line ? `${line} ${w}` : w;
    if (g.measureText(next).width > max && line) {
      g.fillText(line, x, yy);
      line = w;
      yy += lh;
    } else line = next;
  });
  g.fillText(line, x, yy);
  return yy;
};

const frontFace = (cert, accent) => (g, w, h) => {
  const k = g.createLinearGradient(0, 0, w, h);
  k.addColorStop(0, '#fcfefd');
  k.addColorStop(1, '#e5f1ed');
  g.fillStyle = k;
  g.fillRect(0, 0, w, h);
  g.fillStyle = accent;
  g.fillRect(0, 0, 22, h);
  g.strokeStyle = 'rgba(36,60,74,.18)';
  g.lineWidth = 3;
  g.strokeRect(50, 32, w - 82, h - 64);
  text(g, cert.issuer, 84, 98, 30, '#236750', { weight: 700, max: w - 160 });
  wrap(g, cert.title, 84, 178, w - 190, 52, 58, '#1a2e3a', { weight: 800 });
  text(g, 'Mohammed Shafin PK', 84, h - 122, 32, '#1a2e3a', { weight: 700 });
  text(g, cert.date || 'Completed', 84, h - 78, 28, '#205241', { weight: 600 });
};

const backFace = (cert, accent) => (g, w, h) => {
  const k = g.createLinearGradient(0, 0, w, h);
  k.addColorStop(0, '#1e333f');
  k.addColorStop(1, '#121f27');
  g.fillStyle = k;
  g.fillRect(0, 0, w, h);
  g.fillStyle = accent;
  g.fillRect(w - 22, 0, 22, h);
  text(g, 'What it covered', 64, 92, 32, '#afdfcd', { weight: 700 });
  const y = wrap(g, cert.details, 64, 152, w - 150, 32, 46, '#f0f9f6', { weight: 500 });
  if (cert.instructorNote) wrap(g, cert.instructorNote, 64, y + 64, w - 150, 26, 36, '#bbd4cb', { weight: 500 });
  text(g, cert.issuer, 64, h - 56, 26, '#bbd4cb', { weight: 600, max: w - 150 });
};

/** Coverflow of certificate slabs. Click one to centre it, click again to flip. */
export default async function certs(ctx) {
  await fontsReady();
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 50);
  scene.add(new THREE.HemisphereLight('#e5f5ef', '#101c22', 0.95));
  scene.add(keyLight('#ffffff', 2, [1.5, 6, 7], 6, ctx.isMobile ? 512 : 1024));
  const lamp = new THREE.PointLight('#bbe3d4', 7, 8);
  scene.add(lamp);

  const slab = slabGeo(W + 0.1, H + 0.1, 0.09, 0.1, 0.022, 6);
  const face = screenGeo(W, H, 0.07);
  const gold = metal('#f1c767', 0.4, { metalness: 0.35 });
  const cards = ctx.props.certs.map((cert, i) => {
    const accent = ACCENT[cert.domain];
    const g = new THREE.Group();
    const inner = new THREE.Group();
    g.add(inner);
    inner.add(new THREE.Mesh(slab, metal('#bad2c9', 0.22)));
    const mk = (draw) => {
      const { tex } = canvasTex(1024, 688, draw);
      return new THREE.Mesh(face, new THREE.MeshPhysicalMaterial({ map: tex, color: '#e8f0ed', roughness: 0.7, clearcoat: 0.22, clearcoatRoughness: 0.35, envMapIntensity: 0.3 }));
    };
    const front = mk(frontFace(cert, accent));
    front.position.z = 0.0475;
    const back = mk(backFace(cert, accent));
    back.position.z = -0.0475;
    back.rotation.y = Math.PI;
    inner.add(front, back);
    // Rosette with ribbon tails
    const seal = new THREE.Group();
    [-0.1, 0.1].forEach((x) => {
      const tail = new THREE.Mesh(slabGeo(0.12, 0.36, 0.02, 0.005, 0.004), matte(accent, 0.5));
      tail.position.set(x, -0.2, -0.02);
      tail.rotation.z = x * 2.2;
      seal.add(tail);
    });
    const star = new THREE.Shape();
    for (let k = 0; k <= 40; k += 1) {
      const r = k % 2 ? 0.2 : 0.225;
      const a = (k / 40) * Math.PI * 2;
      star[k ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r);
    }
    seal.add(new THREE.Mesh(new THREE.ExtrudeGeometry(star, { depth: 0.04, bevelEnabled: true, bevelSize: 0.01, bevelThickness: 0.01, bevelSegments: 2 }), gold));
    const tick = new THREE.Mesh(new THREE.ExtrudeGeometry(checkShape(0.22), { depth: 0.02, bevelEnabled: false }), matte('#4a3208', 0.5));
    tick.position.z = 0.052;
    seal.add(tick);
    seal.position.set(W / 2 - 0.4, -H / 2 + 0.46, 0.06);
    inner.add(seal);
    const aura = halo(accent, 4.2, 0);
    aura.position.z = -0.5;
    g.add(aura);
    g.userData = { pick: cert.id, inner, seal, aura, i, flip: 0, hover: 0, s: 1, p: new THREE.Vector3((i - 3) * 2, 0, -4), ry: 0 };
    castAll(inner);
    scene.add(g);
    return g;
  });

  const rail = new THREE.Mesh(new THREE.TorusGeometry(5.4, 0.012, 6, 120), glow(C.emerald, 1.5));
  rail.rotation.x = Math.PI / 2;
  rail.position.set(0, -1.25, -4.4);
  const rail2 = new THREE.Mesh(new THREE.TorusGeometry(5.0, 0.006, 6, 120), glow(C.cyan, 1.2));
  rail2.rotation.x = Math.PI / 2;
  rail2.position.copy(rail.position);
  scene.add(rail, rail2);
  const dust = particles({ count: ctx.isMobile ? 90 : 200, box: [12, 5, 6], size: 3.6 });
  scene.add(dust);

  let hovered = null;
  let acc = 0;
  return {
    scene,
    camera,
    targets: () => cards.filter((c) => c.visible),
    hover: (id) => { hovered = id; },
    click: (id, c) => (id === c.props.activeId ? c.props.onFlip() : c.props.onSelect(id)),
    drag: (dx, dy, c) => {
      acc += dx;
      if (Math.abs(acc) > 70) {
        c.props.onStep(acc > 0 ? -1 : 1);
        acc = 0;
      }
    },
    update(t, dt, c) {
      const d = c.reduced ? 99 : dt;
      const { activeId, visibleIds, flipped } = c.props;
      const at = visibleIds.indexOf(activeId);
      const n = visibleIds.length;
      const narrow = c.width / c.height < 1.3;
      cards.forEach((g) => {
        const u = g.userData;
        const idx = visibleIds.indexOf(u.pick);
        // Shortest way round, so the fan stays balanced on both sides
        let o = idx - at;
        if (o > n / 2) o -= n;
        if (o < -n / 2) o += n;
        const ao = Math.abs(o);
        const on = idx >= 0;
        const sx = Math.sign(o);
        const x = o === 0 ? 0 : sx * (1.95 + (ao - 1) * 0.92);
        u.p.x = damp(u.p.x, on ? x : 0, 5, d);
        u.p.z = damp(u.p.z, on ? (o === 0 ? 0.9 : -0.7 - ao * 0.55) : -7, 5, d);
        u.s = damp(u.s, on && ao < 5 ? 1 : 0, 6, d);
        u.ry = damp(u.ry, o === 0 ? 0 : -sx * 0.78, 5, d);
        u.flip = damp(u.flip, o === 0 && flipped ? Math.PI : 0, 5.5, d);
        u.hover = damp(u.hover, hovered === u.pick ? 1 : 0, 8, d);
        g.visible = u.s > 0.02;
        g.scale.setScalar(Math.max(0.001, u.s * (1 + u.hover * 0.03)));
        g.position.set(u.p.x, Math.sin(t * 0.9 + u.i) * 0.045 + u.hover * 0.06, u.p.z + Math.sin(u.flip) * 0.8);
        g.rotation.y = u.ry + (o === 0 ? c.pointer.x * 0.28 : u.hover * sx * 0.2);
        g.rotation.x = o === 0 ? -c.pointer.y * 0.16 : 0;
        u.inner.rotation.y = u.flip;
        u.aura.material.opacity = damp(u.aura.material.opacity, o === 0 ? 0.4 : 0, 5, d);
      });
      lamp.position.set(c.pointer.x * 3.4, 0.8 + c.pointer.y * 1.6, 3.4);
      camera.position.set(c.pointer.x * 0.35, 0.35 + (0.5 - c.enter) * 1.2, narrow ? 4.7 / Math.min(1, c.width / c.height) + 1.4 : 6.6);
      camera.lookAt(0, -0.05, 0);
      dust.userData.update(t, c);
    },
  };
}
