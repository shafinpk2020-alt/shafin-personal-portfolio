import * as THREE from 'three';
import { C, castAll, damp, flow, glow, halo, keyLight, matte, metal, particles, slabGeo, tube } from '../kit';
import { brandMesh } from '../logos';

/** Envelope whose flap opens and letter rises as it is hovered. */
function buildEnvelope() {
  const g = new THREE.Group();
  const paper = metal('#e4f2ed', 0.35, { metalness: 0.35 });
  const body = new THREE.Mesh(slabGeo(1.2, 0.82, 0.08, 0.06, 0.016), paper);
  g.add(body);
  const letter = new THREE.Mesh(slabGeo(1.04, 0.7, 0.02, 0.03, 0.004), matte('#ffffff', 0.7));
  letter.position.z = -0.052;
  const lines = new THREE.Group();
  [0.2, 0.08, -0.04].forEach((y, i) => {
    const l = new THREE.Mesh(slabGeo(i === 2 ? 0.45 : 0.75, 0.045, 0.01, 0.01, 0.002), matte(C.emerald, 0.5));
    l.position.set(i === 2 ? -0.15 : 0, y + 0.02, 0.014);
    lines.add(l);
  });
  letter.add(lines);
  g.add(letter);
  const tri = new THREE.Shape();
  tri.moveTo(-0.58, 0);
  tri.lineTo(0.58, 0);
  tri.lineTo(0.06, -0.48);
  tri.quadraticCurveTo(0, -0.53, -0.06, -0.48);
  tri.closePath();
  const flap = new THREE.Group();
  flap.position.set(0, 0.395, 0.045);
  flap.add(new THREE.Mesh(new THREE.ExtrudeGeometry(tri, { depth: 0.02, bevelEnabled: true, bevelSize: 0.01, bevelThickness: 0.01, bevelSegments: 2 }), metal('#aedecc', 0.28)));
  g.add(flap);
  const seal = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.04, 28), glow(C.cyan, 1.5));
  seal.rotation.x = Math.PI / 2;
  seal.position.set(0, -0.44, 0.04);
  flap.add(seal);
  g.userData.open = (k) => {
    flap.rotation.x = -k * 2.75;
    letter.position.y = k * 0.42;
  };
  return g;
}

export default async function contact(ctx) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 50);
  scene.add(new THREE.HemisphereLight('#ddf1ea', '#101c22', 0.75));
  scene.add(keyLight('#ffffff', 2.3, [-2, 7, 6], 6, ctx.isMobile ? 512 : 1024));
  const lamp = new THREE.PointLight('#bbe3d4', 18, 8);
  scene.add(lamp);

  const build = {
    email: () => buildEnvelope(),
    linkedin: () => brandMesh('linkedin', { size: 1.02 }),
    github: () => brandMesh('github', { size: 1.08, color: '#ecf5f2' }),
    whatsapp: () => brandMesh('whatsapp', { size: 1.1 }),
  };
  const tints = { email: C.cyan, linkedin: '#3b9ded', github: '#ddf1ea', whatsapp: '#25d366' };
  const nodes = ctx.props.channels.map((ch, i) => {
    const g = new THREE.Group();
    const plinth = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.78, 0.24, 64), metal('#1e5241', 0.34));
    plinth.position.y = 0.12;
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.69, 0.018, 8, 72), glow(tints[ch.id], 1.8));
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.245;
    const icon = build[ch.id]();
    icon.position.y = 1.15;
    const aura = halo(tints[ch.id], 2.6, 0.2);
    aura.position.set(0, 1.1, -0.5);
    const hit = new THREE.Mesh(new THREE.BoxGeometry(1.5, 2, 1), new THREE.MeshBasicMaterial({ visible: false }));
    hit.position.y = 0.95;
    g.add(plinth, ring, icon, aura, hit);
    g.userData = { pick: ch.id, icon, ring, aura, k: 0, i };
    castAll(g);
    scene.add(g);
    return g;
  });

  const hub = new THREE.Vector3(0, 0.05, -1.6);
  const makeLinks = (xs) => xs.map(([x, z]) => new THREE.QuadraticBezierCurve3(new THREE.Vector3(x, 0.1, z - 0.6), new THREE.Vector3(x * 0.5, 0.9, -1.9), hub));
  const narrow0 = ctx.width / ctx.height < 1.3;
  const spots = narrow0 ? [[-1.05, -2.1], [1.05, -2.1], [-1.05, 1.1], [1.05, 1.1]] : [[-3, 0.1], [-1, 0.45], [1, 0.45], [3, 0.1]];
  nodes.forEach((n, i) => n.position.set(spots[i][0], 0, spots[i][1]));
  const links = makeLinks(spots);
  links.forEach((l) => scene.add(tube(l, C.emerald, 0.012, 0.45)));
  const packets = flow(links, { perCurve: 3, size: 0.035, colors: nodes.map((n) => tints[n.userData.pick]) });
  scene.add(packets);

  const floor = new THREE.Mesh(new THREE.PlaneGeometry(20, 12), new THREE.ShadowMaterial({ opacity: 0.45 }));
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);
  const dust = particles({ count: ctx.isMobile ? 90 : 220, box: [11, 4, 6], size: 3.8 });
  dust.position.y = 1.4;
  scene.add(dust);

  let hovered = null;
  return {
    scene,
    camera,
    targets: () => nodes,
    hover: (id) => { hovered = id; },
    click: (id, c) => c.props.onOpen(id),
    update(t, dt, c) {
      const d = c.reduced ? 99 : dt;
      const lit = hovered || c.props.active;
      nodes.forEach((n) => {
        const u = n.userData;
        u.k = damp(u.k, lit === u.pick ? 1 : 0, 7, d);
        u.icon.position.y = 1.15 + Math.sin(t * 1.2 + u.i * 1.4) * 0.06 + u.k * 0.16;
        u.icon.rotation.y = Math.sin(t * 0.7 + u.i) * 0.35 * (1 - u.k) + c.pointer.x * 0.25;
        u.icon.rotation.x = -c.pointer.y * 0.12;
        u.icon.userData.open?.(Math.max(u.k, 0));
        u.aura.material.opacity = 0.16 + u.k * 0.4;
        u.ring.scale.setScalar(1 + u.k * 0.12 + Math.sin(t * 2 + u.i) * 0.01);
      });
      packets.userData.update(t);
      lamp.position.set(c.pointer.x * 4, 1.6 + c.pointer.y * 1.2, 2.6);
      const aspect = c.width / c.height;
      const z = narrow0 ? Math.max(8.6, 8.6 / aspect) : Math.max(7.4, 17.5 / aspect);
      camera.position.set(c.pointer.x * 0.6, (narrow0 ? 6.4 : 2.6) + (0.5 - c.enter) * 1.2, z);
      camera.lookAt(0, narrow0 ? 0.45 : 0.95, 0);
      dust.userData.update(t, c);
    },
  };
}
