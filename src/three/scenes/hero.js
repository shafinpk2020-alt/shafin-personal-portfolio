import * as THREE from 'three';
import gsap from 'gsap';
import { C, canvasTex, castAll, contactShadow, damp, flow, fontsReady, halo, keyLight, metal, particles } from '../kit';
import { buildWord, chrome, chromeSide } from '../lettering';
import { buildGlobe, buildLaptop, buildPanel, buildRadar, buildShield } from '../models';
import { editorPanel, heroScreen, terminalPanel, trafficPanel } from '../screens';

const PX = 100; // one world unit at z = 0 is 100 CSS pixels
const FOV = 28;

/** Extruded name and workspace, pinned to the layout slots in the hero markup. */
export default async function hero(ctx) {
  await fontsReady();
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 80);
  const small = ctx.isMobile;

  scene.add(new THREE.HemisphereLight('#cfece1', '#0e1a20', 0.5));
  const key = keyLight('#ffffff', 2.2, [4, 9, 8], 6, small ? 512 : 1024);
  scene.add(key);
  const pointerLight = new THREE.PointLight('#9fe9ff', 26, 9, 1.6);
  scene.add(pointerLight);

  // --- Name -------------------------------------------------------------
  const mats = [chrome(), chromeSide()];
  const name = new THREE.Group();
  const lines = ['MOHAMMED', 'SHAFIN PK'].map((w) => buildWord(w, { materials: mats, depth: 0.34 }));
  const lineW = Math.max(...lines.map((l) => l.userData.width));
  lines[0].position.y = 1.26;
  name.add(...lines);
  const nameRoot = new THREE.Group();
  nameRoot.add(name);
  scene.add(nameRoot);
  const letters = lines.flatMap((l) => l.children);

  // --- Workspace --------------------------------------------------------
  const rig = new THREE.Group();
  scene.add(rig);
  const stage = new THREE.Group();
  rig.add(stage);

  const screen = canvasTex(1024, 640, heroScreen);
  const laptop = buildLaptop({ tex: screen.tex });
  castAll(laptop);
  laptop.position.y = 0.075;
  stage.add(laptop);

  const floor = new THREE.Mesh(
    new THREE.CircleGeometry(3.6, 64),
    new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      vertexShader: 'varying vec2 p; void main(){ p=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
      fragmentShader: 'varying vec2 p; void main(){ float d=length(p)/3.6; gl_FragColor=vec4(vec3(.004,.014,.02), .84*smoothstep(1.,.62,d)); }',
    })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.renderOrder = 1;
  const shade = contactShadow(4.6, 3.4, 0.75);
  shade.position.y = 0.004;
  shade.renderOrder = 2;
  const radar = buildRadar({ r: 2.75 });
  radar.position.y = 0.008;
  radar.children.forEach((c) => {
    c.renderOrder = 3;
  });
  stage.add(floor, shade, radar);

  const globe = buildGlobe({ r: 1.5, dots: small ? 3400 : 5200 });
  globe.position.set(0.95, 2.6, -2.6);
  globe.rotation.set(0.28, 0, -0.12);
  const packets = flow(globe.userData.curves, { perCurve: 2, size: 0.02, colors: [C.cyan, C.green] });
  globe.add(packets);
  stage.add(globe);

  const panels = [
    { draw: editorPanel, px: [640, 480], w: 1.5, h: 1.12, at: [-2.15, 1.95, -0.95], ry: 0.42, color: C.emerald },
    { draw: terminalPanel, px: [560, 380], w: 1.3, h: 0.88, at: [2.2, 0.95, 0.15], ry: -0.5, color: C.green },
    { draw: trafficPanel, px: [520, 320], w: 1.15, h: 0.71, at: [-1.95, 0.62, 0.75], ry: 0.5, color: C.cyan },
  ].slice(0, small ? 2 : 3).map((p, i) => {
    const c = canvasTex(p.px[0], p.px[1], p.draw);
    const m = buildPanel({ tex: c.tex, w: p.w, h: p.h, color: p.color });
    m.position.set(...p.at);
    m.rotation.y = p.ry;
    stage.add(m);
    return { m, c, y: p.at[1], ph: i * 2.1 };
  });

  // The shield stands guard in front of the globe and is the one thing to play with.
  const guard = new THREE.Group();
  const shield = buildShield({ s: 0.78, depth: 0.26 });
  shield.userData.pick = 'shield';
  const aura = halo(C.emerald, 3.6, 0.3);
  aura.position.z = -0.5;
  const orbitMat = metal('#bff0dc', 0.22, { emissive: C.emerald, emissiveIntensity: 0.5 });
  const orbits = [1.16, 1.3].map((r) => new THREE.Mesh(new THREE.TorusGeometry(r, 0.011, 8, 96), orbitMat));
  const pulse = new THREE.Mesh(
    new THREE.RingGeometry(0.96, 1, 72),
    new THREE.MeshBasicMaterial({ color: C.green, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide, toneMapped: false })
  );
  guard.add(aura, shield, ...orbits, pulse);
  stage.add(guard);
  let hovered = false;
  let glowK = 0;
  const scan = { spin: 0, lock: 0, pulse: 0 };
  let scanTl = null;

  const dust = particles({ count: small ? 160 : 420, box: [20, 11, 9], size: 5 });
  dust.position.z = -1.5;
  scene.add(dust);

  // --- Layout: read the DOM slots, then match them in world units ---------
  const layout = { nameX: 0, nameY: 0, stageX: 0, stageY: 0 };
  const hostRect = () => ctx.host.getBoundingClientRect();
  const slot = (id) => {
    const el = ctx.host.parentElement.querySelector(`[data-slot="${id}"]`);
    const r = el.getBoundingClientRect();
    const h = hostRect();
    return {
      w: r.width / PX,
      h: r.height / PX,
      x: (r.left - h.left + r.width / 2 - h.width / 2) / PX,
      y: -(r.top - h.top + r.height / 2 - h.height / 2) / PX,
    };
  };
  let dist = 10;
  const resize = (w, h) => {
    dist = h / PX / 2 / Math.tan((FOV * Math.PI) / 360);
    camera.position.z = dist;
    camera.near = dist * 0.2;
    camera.far = dist + 30;
    const n = slot('name');
    const ns = Math.min(n.w / lineW, n.h / 2.34);
    nameRoot.scale.setScalar(ns);
    layout.nameX = n.x - n.w / 2;
    layout.nameY = n.y - (2.26 * ns) / 2;
    nameRoot.position.set(layout.nameX, layout.nameY, 0);
    // Stacked layouts put the name right above the globe, so tuck it lower there.
    const stacked = w < 1024;
    globe.position.y = stacked ? 1.95 : 2.6;
    globe.scale.setScalar(stacked ? 0.82 : 1.08);
    guard.position.set(0.72, stacked ? 2.15 : 2.72, -0.72);
    guard.scale.setScalar(stacked ? 0.86 : 1);
    const s = slot('stage');
    const k = Math.min(s.w / 6, s.h / 5);
    rig.scale.setScalar(k);
    layout.stageX = s.x;
    layout.stageY = s.y - s.h * 0.27;
    rig.position.set(layout.stageX, layout.stageY, 0);
  };

  /** One turn, the lock opens and snaps shut, and a ring sweeps outward. */
  function runScan() {
    if (ctx.reduced || scanTl?.isActive()) return;
    Object.assign(scan, { spin: 0, lock: 0, pulse: 0 });
    scanTl = gsap
      .timeline()
      .to(scan, { spin: 1, duration: 1.5, ease: 'expo.inOut' }, 0)
      .to(scan, { lock: 1, duration: 0.4, ease: 'power2.out' }, 0.05)
      .to(scan, { lock: 0, duration: 0.28, ease: 'power3.in' }, 0.95)
      .to(scan, { pulse: 1, duration: 1.3, ease: 'expo.out' }, 1.2);
  }

  // --- Opening sequence ---------------------------------------------------
  const intro = { lid: 0, rise: 0, cam: 1, tl: null };
  const start = () => {
    if (ctx.reduced) {
      Object.assign(intro, { lid: 1, rise: 1, cam: 0 });
      return;
    }
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    intro.tl = tl;
    letters.forEach((l, i) => {
      const order = (i % 8) * 0.055 + (i >= 8 ? 0.16 : 0);
      tl.from(l.position, { z: 5 + (i % 3), duration: 1.5 }, order);
      tl.from(l.rotation, { x: -1.5, y: 0.9, duration: 1.7 }, order);
      tl.from(l.scale, { x: 0.001, y: 0.001, z: 0.001, duration: 0.7, ease: 'power2.out' }, order);
    });
    tl.to(intro, { cam: 0, duration: 2.4 }, 0);
    tl.to(intro, { rise: 1, duration: 1.6 }, 0.25);
    tl.to(intro, { lid: 1, duration: 1.7, ease: 'power3.inOut' }, 0.5);
    panels.forEach((p, i) => tl.from(p.m.scale, { x: 0.001, y: 0.001, z: 0.001, duration: 0.9, ease: 'back.out(1.5)' }, 1.15 + i * 0.14));
    tl.from(shield.scale, { x: 0.001, y: 0.001, z: 0.001, duration: 1.1, ease: 'back.out(1.4)' }, 1.1);
    tl.from(orbits.map((o) => o.scale), { x: 0.4, y: 0.4, z: 0.4, duration: 1.4, stagger: 0.12 }, 1.2);
    tl.add(runScan, 2.1);
  };

  return {
    scene,
    camera,
    resize,
    start,
    targets: () => (ctx.reduced ? [] : [shield]),
    hover: (id) => {
      hovered = id === 'shield';
    },
    click: runScan,
    dispose: () => {
      intro.tl?.kill();
      scanTl?.kill();
    },
    update(t, dt, c) {
      const { x: px, y: py } = c.pointer;
      const e = c.exit;
      camera.position.x = damp(camera.position.x, px * 0.5 - intro.cam * 2.2, 5, dt || 1);
      camera.position.y = damp(camera.position.y, py * 0.32 + intro.cam * 0.9, 5, dt || 1);
      camera.position.z = dist * (1 + intro.cam * 0.22 - e * 0.16);
      camera.lookAt(0, 0, 0);

      const halfW = c.width / PX / 2;
      const halfH = c.height / PX / 2;
      const wx = px * halfW;
      const wy = py * halfH;
      pointerLight.position.set(
        c.pointer.inside ? wx : layout.nameX + 4 + Math.sin(t * 0.6) * 4,
        c.pointer.inside ? wy : layout.nameY + 1.6,
        1.7
      );

      nameRoot.rotation.y = (small ? 0.06 : 0.13) + px * 0.07;
      nameRoot.rotation.x = -0.05 - py * 0.05;
      nameRoot.position.y = layout.nameY + e * 0.9;
      letters.forEach((l, i) => {
        l.children[0].rotation.x = -Math.max(0, e * 2.6 - (i % 8) * 0.1);
        l.children[0].position.z = Math.sin(t * 0.8 + i * 0.5) * 0.03;
      });

      rig.position.y = layout.stageY - (1 - intro.rise) * 2.4 + e * 0.7;
      stage.rotation.x = 0.27 + py * 0.05 + e * 0.25;
      stage.rotation.y = -0.34 + px * 0.16 + Math.sin(t * 0.3) * 0.035 - e * 0.5;
      const lid = intro.lid * (1 - Math.max(0, e - 0.35) * 1.2);
      laptop.userData.setOpen(lid);
      radar.userData.setAngle(t * 0.9);

      globe.rotation.y = -3.1 + t * 0.06;
      globe.userData.pin.material.opacity = 0.65 + Math.sin(t * 3) * 0.3;
      packets.userData.update(t);
      panels.forEach((p) => {
        p.m.position.y = p.y + Math.sin(t * 0.9 + p.ph) * 0.05;
        p.c.tick(t + p.ph, 10);
      });

      // The shield turns to face the pointer; the stage's own angle is cancelled out.
      glowK = damp(glowK, hovered ? 1 : 0, 7, dt || 1);
      const { core, shackle, lockY } = shield.userData;
      shield.rotation.y = 0.34 + px * 0.6 + Math.sin(t * 0.6) * 0.16 + scan.spin * Math.PI * 2;
      shield.rotation.x = -0.2 - py * 0.3;
      shield.position.y = Math.sin(t * 1.1) * 0.05;
      shackle.position.y = lockY + scan.lock * 0.1;
      const flare = Math.sin(Math.min(scan.pulse * 2.2, 1) * Math.PI);
      core.material.emissiveIntensity = 0.14 + glowK * 0.4 + flare * 0.7;
      aura.material.opacity = 0.26 + glowK * 0.18 + flare * 0.25;
      orbits[0].rotation.set(1.25 + py * 0.2, t * 0.35, 0);
      orbits[1].rotation.set(1.8, -t * 0.26 + 1, 0.3);
      pulse.rotation.set(-0.2, 0.34, 0);
      pulse.scale.setScalar(0.8 + scan.pulse * 1.9);
      pulse.material.opacity = scan.pulse > 0 && scan.pulse < 1 ? (1 - scan.pulse) * 0.8 : 0;
      screen.tick(t, 12);
      dust.userData.update(t, c, c.pointer.inside ? wx : 99, c.pointer.inside ? wy : 99);
    },
  };
}
