import * as THREE from 'three';
import { C, canvasTex, castAll, clamp, damp, flow, fontsReady, glow, halo, keyLight, metal, particles, tube } from '../kit';
import { buildGlobe, buildPanel, buildRack, buildRadar } from '../models';
import { logPanel, threatPanel, trafficPanel } from '../screens';

/** Security operations room: radar table, globe, racks, live panels, topology. */
export default async function soc(ctx) {
  await fontsReady();
  const small = ctx.isMobile;
  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog('#0f1a21', 11, 24);
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 60);
  scene.add(new THREE.HemisphereLight('#b9e2d3', '#091116', 0.55));
  scene.add(keyLight('#e6f5ef', 1.7, [2, 9, 6], 8, small ? 512 : 1024));
  const pool = new THREE.PointLight(C.cyan, 34, 11);
  pool.position.set(0, 2.4, 0.6);
  scene.add(pool);

  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(40, 26),
    new THREE.MeshStandardMaterial({ color: '#15242c', metalness: 0.8, roughness: 0.36 })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);
  const grid = new THREE.GridHelper(40, 40, '#156c4f', '#253e4c');
  grid.material.transparent = true;
  grid.material.opacity = 0.35;
  grid.position.y = 0.004;
  scene.add(grid);

  // Radar table
  const table = new THREE.Group();
  scene.add(table);
  const base = new THREE.Mesh(new THREE.CylinderGeometry(2.5, 2.72, 0.42, 72), metal('#31434d', 0.36));
  base.position.y = 0.21;
  const lip = new THREE.Mesh(new THREE.TorusGeometry(2.5, 0.035, 10, 96), glow(C.cyan, 1.8));
  lip.rotation.x = Math.PI / 2;
  lip.position.y = 0.43;
  const radar = buildRadar({ r: 2.42 });
  radar.position.y = 0.45;
  table.add(castAll(base), lip, radar);

  // Categories as beacons on the dial
  const beacons = ctx.props.categories.map((cat, i) => {
    const a = (cat.angleDeg * Math.PI) / 180;
    const g = new THREE.Group();
    g.position.set(Math.cos(a) * 2.2 * cat.radius, 0.46, -Math.sin(a) * 2.2 * cat.radius);
    const color = i % 2 ? C.green : C.cyan;
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.5, 6), glow(color, 1.4));
    stem.position.y = 0.25;
    const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.13), metal(color, 0.15, { emissive: color, emissiveIntensity: 0.9 }));
    gem.position.y = 0.58;
    const hit = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 1, 8), new THREE.MeshBasicMaterial({ visible: false }));
    hit.position.y = 0.45;
    const aura = halo(color, 0.9, 0.5);
    aura.position.y = 0.58;
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.012, 6, 40), glow(color, 1.8));
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.015;
    g.add(stem, gem, hit, aura, ring);
    g.userData = { pick: cat.id, a, gem, aura, ring, k: 0, ping: 0 };
    table.add(g);
    return g;
  });

  // Globe above the table
  const globe = buildGlobe({ r: 1.12, dots: small ? 3000 : 4600 });
  globe.position.y = 2.75;
  const packets = flow(globe.userData.curves, { perCurve: 2, size: 0.018, colors: [C.cyan, C.green] });
  globe.add(packets);
  scene.add(globe);
  const beam = new THREE.Mesh(
    new THREE.CylinderGeometry(1.05, 0.35, 1.5, 48, 1, true),
    new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
      vertexShader: 'varying float y; void main(){ y=uv.y; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
      fragmentShader: 'varying float y; void main(){ gl_FragColor=vec4(.13,.6,.95,(1.-y)*.2); }',
    })
  );
  beam.position.y = 1.2;
  scene.add(beam);

  // Server aisles
  const racks = [];
  [-1, 1].forEach((s) => {
    for (let i = 0; i < (small ? 2 : 4); i += 1) {
      const r = buildRack({ seed: i * 3 + s, accent: i % 2 ? C.emerald : C.cyan });
      r.scale.setScalar(1.12);
      r.position.set(s * (5 - i * 0.02), 0, -3.4 + i * 1.42);
      r.rotation.y = -s * 1.05;
      castAll(r);
      scene.add(r);
      racks.push(r);
    }
  });

  // Dashboards
  const panels = [
    { draw: threatPanel, w: 2.9, h: 1.75, at: [-2.95, 3, -2.6], ry: 0.36, color: C.emerald },
    { draw: trafficPanel, w: 2.9, h: 1.75, at: [2.95, 3, -2.6], ry: -0.36, color: C.cyan },
    { draw: logPanel, w: 2.5, h: 1.5, at: [0, 4.1, -4.3], ry: 0, color: C.green },
  ].map((p, i) => {
    const c = canvasTex(720, 432, p.draw);
    const m = buildPanel({ tex: c.tex, w: p.w, h: p.h, color: p.color });
    m.position.set(...p.at);
    m.rotation.y = p.ry;
    scene.add(m);
    return { m, c, y: p.at[1], ph: i * 1.7 };
  });

  // Topology: racks feed the table, one path carries a blocked threat
  const links = racks.map((r) => {
    const from = r.position.clone().setY(2.2);
    from.x -= Math.sign(from.x) * 0.55;
    const ang = Math.atan2(from.z, from.x);
    const to = new THREE.Vector3(Math.cos(ang) * 2.5, 0.5, Math.sin(ang) * 2.5);
    return new THREE.CubicBezierCurve3(from, from.clone().add(new THREE.Vector3(-Math.sign(from.x) * 0.9, 0.5, 0)), to.clone().setY(1.5), to);
  });
  links.forEach((l) => scene.add(tube(l, C.emerald, 0.012, 0.5)));
  const stream = flow(links, { perCurve: 5, size: 0.038, speed: 0.26, colors: [C.cyan, '#aedecc', C.green] });
  scene.add(stream);
  const threat = new THREE.Mesh(new THREE.IcosahedronGeometry(0.1, 0), glow(C.red, 2.4));
  const threatAura = halo(C.red, 1.1, 0.8);
  threat.add(threatAura);
  scene.add(threat);
  const block = new THREE.Mesh(new THREE.RingGeometry(0.2, 0.25, 6), glow(C.red, 2, { transparent: true, side: THREE.DoubleSide }));
  scene.add(block);

  const dust = particles({ count: small ? 130 : 320, box: [14, 7, 10], size: 4 });
  dust.position.y = 3;
  scene.add(dust);

  let hovered = null;
  let turn = 0;
  let turnTo = 0;

  return {
    scene,
    camera,
    shift: 0.1,
    targets: () => beacons,
    hover: (id) => { hovered = id; },
    click: (id, c) => c.props.onSelectCategory(id),
    drag: (dx) => { turnTo = clamp(turnTo - dx * 0.004, -0.75, 0.75); },
    update(t, dt, c) {
      const d = c.reduced ? 99 : dt;
      if (!c.drag.active) turnTo *= 0.995;
      turn = damp(turn, turnTo, 6, d);
      const sweep = t * 1.1;
      radar.userData.setAngle(sweep);
      beacons.forEach((b) => {
        const u = b.userData;
        const on = u.pick === c.props.selectedCategoryId;
        u.k = damp(u.k, on ? 1 : hovered === u.pick ? 0.6 : 0, 7, d);
        const since = (((sweep - u.a) % 6.283) + 6.283) % 6.283;
        const ping = Math.exp(-since * 1.6);
        u.gem.rotation.y = t * 1.4;
        u.gem.position.y = 0.58 + u.k * 0.2 + Math.sin(t * 2 + u.a) * 0.02;
        u.gem.scale.setScalar(1 + u.k * 0.8 + ping * 0.25);
        u.aura.position.y = u.gem.position.y;
        u.aura.scale.setScalar(0.8 + u.k * 0.9 + ping * 0.6);
        u.aura.material.opacity = 0.35 + u.k * 0.35 + ping * 0.4;
        u.ring.scale.setScalar(1 + u.k * 0.7 + ping * 0.8);
      });
      globe.rotation.set(0.25, -3 + t * 0.12, 0);
      globe.position.y = 2.75 + Math.sin(t * 0.8) * 0.05;
      packets.userData.update(t);
      stream.userData.update(t);
      racks.forEach((r) => r.userData.update(t));
      panels.forEach((p) => {
        p.m.position.y = p.y + Math.sin(t * 0.7 + p.ph) * 0.06;
        p.c.tick(t + p.ph, 8);
      });

      // The threat travels one link and is stopped at the table edge.
      const cycle = (t * 0.16) % 1;
      const link = links[Math.floor(t * 0.16) % links.length];
      const u = Math.min(cycle / 0.62, 0.93);
      link.getPointAt(u, threat.position);
      const hit = clamp((cycle - 0.577) / 0.2, 0, 1);
      threat.scale.setScalar(Math.max(0.001, 1 - hit));
      threat.rotation.set(t * 3, t * 2, 0);
      block.position.copy(threat.position);
      block.lookAt(camera.position);
      block.scale.setScalar(1 + hit * 3.5);
      block.material.opacity = hit > 0 ? 1 - hit : 0;

      const narrow = c.width / c.height < 1;
      const r = narrow ? 13 : 9.6;
      const a = turn + c.pointer.x * 0.14 + (c.enter - 0.5) * 0.35;
      camera.position.set(Math.sin(a) * r, 3.7 + c.pointer.y * 0.35 + (0.5 - c.enter) * 1.8, Math.cos(a) * r);
      camera.lookAt(0, 2, -0.4);
      dust.userData.update(t, c);
    },
  };
}
