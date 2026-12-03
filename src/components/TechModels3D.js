import * as THREE from 'three';

function createTextPlate(label, bgHex, textHex, borderHex) {
  const canvas = document.createElement('canvas');
  canvas.width = 160;
  canvas.height = 160;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.clearRect(0, 0, 160, 160);
    ctx.fillStyle = bgHex;
    ctx.strokeStyle = borderHex;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.roundRect(10, 10, 140, 140, 22);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = textHex;
    ctx.font = '800 54px "JetBrains Mono", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, 80, 84);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function createExtrudedShield(colorHex, edgeHex) {
  const group = new THREE.Group();
  const shape = new THREE.Shape();
  shape.moveTo(0, 0.56);
  shape.lineTo(0.45, 0.42);
  shape.lineTo(0.38, -0.32);
  shape.lineTo(0, -0.56);
  shape.lineTo(-0.38, -0.32);
  shape.lineTo(-0.45, 0.42);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.16,
    bevelEnabled: true,
    bevelSegments: 2,
    steps: 1,
    bevelSize: 0.03,
    bevelThickness: 0.03,
  });
  geo.center();

  const mat = new THREE.MeshStandardMaterial({
    color: colorHex,
    metalness: 0.72,
    roughness: 0.25,
  });
  group.add(new THREE.Mesh(geo, mat));

  const edges = new THREE.LineSegments(
    new THREE.EdgesGeometry(geo, 24),
    new THREE.LineBasicMaterial({ color: edgeHex, transparent: true, opacity: 0.85 })
  );
  group.add(edges);
  return group;
}

export function buildTechModel3D(techId) {
  const group = new THREE.Group();
  group.userData = { techId };

  switch (techId) {
    case 'python': {
      // Interlocking metallic blue + gold dimensional arcs
      const arcGeo = new THREE.TorusGeometry(0.32, 0.11, 14, 32, Math.PI * 1.35);
      const blueMat = new THREE.MeshStandardMaterial({
        color: 0x3776ab,
        metalness: 0.8,
        roughness: 0.22,
        emissive: 0x0b2540,
        emissiveIntensity: 0.35,
      });
      const yellowMat = new THREE.MeshStandardMaterial({
        color: 0xffd43b,
        metalness: 0.78,
        roughness: 0.24,
        emissive: 0x3a2e00,
        emissiveIntensity: 0.25,
      });
      const topHalf = new THREE.Mesh(arcGeo, blueMat);
      topHalf.position.set(-0.08, 0.1, 0.05);
      topHalf.rotation.z = 0.45;
      group.add(topHalf);

      const bottomHalf = new THREE.Mesh(arcGeo, yellowMat);
      bottomHalf.position.set(0.08, -0.1, -0.05);
      bottomHalf.rotation.z = Math.PI + 0.45;
      group.add(bottomHalf);

      const coreRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.56, 0.015, 8, 48),
        new THREE.MeshBasicMaterial({ color: 0x00ff88, transparent: true, opacity: 0.6 })
      );
      group.add(coreRing);
      break;
    }

    case 'javascript': {
      // Extruded JS metallic yellow block with embossed badge face
      const boxGeo = new THREE.BoxGeometry(0.76, 0.76, 0.22);
      const tex = createTextPlate('JS', '#F7DF1E', '#07110B', '#00FF88');
      const faceMat = new THREE.MeshStandardMaterial({
        map: tex,
        metalness: 0.55,
        roughness: 0.28,
      });
      const sideMat = new THREE.MeshStandardMaterial({
        color: 0xe5c914,
        metalness: 0.8,
        roughness: 0.22,
      });
      const cube = new THREE.Mesh(boxGeo, [sideMat, sideMat, sideMat, sideMat, faceMat, faceMat]);
      group.add(cube);
      break;
    }

    case 'react': {
      // 3D React Atom: central glowing nucleus + 3 tilted orbital rings + electrons
      const core = new THREE.Mesh(
        new THREE.SphereGeometry(0.16, 20, 20),
        new THREE.MeshStandardMaterial({
          color: 0x00ff88,
          emissive: 0x00ff88,
          emissiveIntensity: 0.75,
          metalness: 0.3,
          roughness: 0.2,
        })
      );
      group.add(core);

      const ringGeo = new THREE.TorusGeometry(0.52, 0.028, 12, 48);
      const ringMat = new THREE.MeshStandardMaterial({
        color: 0x61dafb,
        emissive: 0x00ff88,
        emissiveIntensity: 0.35,
        metalness: 0.6,
        roughness: 0.2,
      });
      [0, Math.PI / 3, -Math.PI / 3].forEach((rotZ, idx) => {
        const ring = new THREE.Mesh(ringGeo, ringMat);
        ring.rotation.x = Math.PI / 2.6;
        ring.rotation.y = rotZ;
        ring.userData.orbitAxis = idx;
        group.add(ring);
      });
      break;
    }

    case 'nodejs': {
      // Extruded 3D hexagonal prism with emerald illumination
      const hexGeo = new THREE.CylinderGeometry(0.48, 0.48, 0.26, 6);
      hexGeo.rotateX(Math.PI / 2);
      const hexMat = new THREE.MeshStandardMaterial({
        color: 0x265923,
        metalness: 0.78,
        roughness: 0.25,
        emissive: 0x00ff88,
        emissiveIntensity: 0.22,
      });
      group.add(new THREE.Mesh(hexGeo, hexMat));
      group.add(
        new THREE.LineSegments(
          new THREE.EdgesGeometry(hexGeo),
          new THREE.LineBasicMaterial({ color: 0x00ff88 })
        )
      );
      const tex = createTextPlate('N', '#0B1710', '#00FF88', '#5FA04E');
      const badge = new THREE.Mesh(
        new THREE.PlaneGeometry(0.46, 0.46),
        new THREE.MeshBasicMaterial({ map: tex, transparent: true })
      );
      badge.position.z = 0.145;
      group.add(badge);
      break;
    }

    case 'expressjs': {
      // Dimensional metallic silver disk with EX plate
      const diskGeo = new THREE.CylinderGeometry(0.46, 0.46, 0.16, 32);
      diskGeo.rotateX(Math.PI / 2);
      const diskMat = new THREE.MeshStandardMaterial({
        color: 0xc4d1c8,
        metalness: 0.88,
        roughness: 0.2,
      });
      group.add(new THREE.Mesh(diskGeo, diskMat));
      const tex = createTextPlate('EX', '#07110B', '#F5FFF8', '#00FF88');
      const plate = new THREE.Mesh(
        new THREE.PlaneGeometry(0.52, 0.52),
        new THREE.MeshBasicMaterial({ map: tex, transparent: true })
      );
      plate.position.z = 0.09;
      group.add(plate);
      break;
    }

    case 'html5': {
      const shield = createExtrudedShield(0xe34f26, 0xff9e80);
      const tex = createTextPlate('</>', '#07110B', '#F5FFF8', '#E34F26');
      const plate = new THREE.Mesh(
        new THREE.PlaneGeometry(0.42, 0.42),
        new THREE.MeshBasicMaterial({ map: tex, transparent: true })
      );
      plate.position.z = 0.12;
      group.add(shield, plate);
      break;
    }

    case 'css3': {
      const shield = createExtrudedShield(0x264de4, 0x93c5fd);
      const tex = createTextPlate('{}', '#07110B', '#F5FFF8', '#264DE4');
      const plate = new THREE.Mesh(
        new THREE.PlaneGeometry(0.42, 0.42),
        new THREE.MeshBasicMaterial({ map: tex, transparent: true })
      );
      plate.position.z = 0.12;
      group.add(shield, plate);
      break;
    }

    case 'php': {
      const ellGeo = new THREE.SphereGeometry(0.44, 24, 18);
      ellGeo.scale(1.28, 0.74, 0.42);
      const ellMat = new THREE.MeshStandardMaterial({
        color: 0x61659e,
        metalness: 0.78,
        roughness: 0.24,
      });
      group.add(new THREE.Mesh(ellGeo, ellMat));
      const tex = createTextPlate('PHP', '#07110B', '#F5FFF8', '#A3FF12');
      const plate = new THREE.Mesh(
        new THREE.PlaneGeometry(0.5, 0.34),
        new THREE.MeshBasicMaterial({ map: tex, transparent: true })
      );
      plate.position.z = 0.2;
      group.add(plate);
      break;
    }

    case 'sqlite':
    case 'mysql': {
      const isMysql = techId === 'mysql';
      const discMat = new THREE.MeshStandardMaterial({
        color: isMysql ? 0x162b1e : 0x0b1710,
        metalness: 0.85,
        roughness: 0.22,
      });
      const rimMat = new THREE.MeshBasicMaterial({
        color: isMysql ? 0xf29111 : 0x00ff88,
      });
      const discGeo = new THREE.CylinderGeometry(0.42, 0.42, 0.2, 28);
      const rimGeo = new THREE.TorusGeometry(0.43, 0.018, 8, 40);
      rimGeo.rotateX(Math.PI / 2);

      [-0.25, 0, 0.25].forEach((y) => {
        const d = new THREE.Mesh(discGeo, discMat);
        d.position.y = y;
        group.add(d);
        const r = new THREE.Mesh(rimGeo, rimMat);
        r.position.y = y + 0.1;
        group.add(r);
      });
      break;
    }

    case 'github': {
      // Metallic dark sphere + glowing git commit branch nodes
      const base = new THREE.Mesh(
        new THREE.IcosahedronGeometry(0.42, 1),
        new THREE.MeshStandardMaterial({
          color: 0x0b1710,
          metalness: 0.88,
          roughness: 0.2,
          emissive: 0x00331b,
          emissiveIntensity: 0.4,
        })
      );
      group.add(base);
      const wire = new THREE.Mesh(
        new THREE.IcosahedronGeometry(0.47, 1),
        new THREE.MeshBasicMaterial({ color: 0x00ff88, wireframe: true, transparent: true, opacity: 0.5 })
      );
      group.add(wire);

      const nodeGeo = new THREE.SphereGeometry(0.08, 12, 12);
      const nodeMat = new THREE.MeshBasicMaterial({ color: 0xf5fff8 });
      [
        [0, 0.5, 0],
        [0.42, -0.25, 0.2],
        [-0.42, -0.25, -0.2],
      ].forEach((pos) => {
        const n = new THREE.Mesh(nodeGeo, nodeMat);
        n.position.set(...pos);
        group.add(n);
      });
      break;
    }

    case 'linux': {
      // Penguin-inspired geometric 3D crest + emerald halo ring
      const body = new THREE.Mesh(
        new THREE.CapsuleGeometry(0.24, 0.36, 8, 16),
        new THREE.MeshStandardMaterial({ color: 0x111a15, metalness: 0.72, roughness: 0.3 })
      );
      group.add(body);
      const chest = new THREE.Mesh(
        new THREE.SphereGeometry(0.2, 16, 14),
        new THREE.MeshStandardMaterial({ color: 0xf5fff8, metalness: 0.2, roughness: 0.4 })
      );
      chest.scale.set(0.9, 1.25, 0.55);
      chest.position.set(0, -0.04, 0.14);
      group.add(chest);
      const beak = new THREE.Mesh(
        new THREE.ConeGeometry(0.08, 0.18, 10),
        new THREE.MeshStandardMaterial({ color: 0xffb703, metalness: 0.5, roughness: 0.3 })
      );
      beak.rotation.x = Math.PI / 2;
      beak.position.set(0, 0.22, 0.25);
      group.add(beak);
      const halo = new THREE.Mesh(
        new THREE.TorusGeometry(0.5, 0.016, 8, 40),
        new THREE.MeshBasicMaterial({ color: 0xa3ff12, transparent: true, opacity: 0.65 })
      );
      halo.rotation.x = Math.PI / 2.5;
      group.add(halo);
      break;
    }

    case 'bluewatch':
    default: {
      const shield = createExtrudedShield(0x0b1710, 0x00ff88);
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(0.58, 0.018, 10, 48),
        new THREE.MeshBasicMaterial({ color: 0x00ff88, transparent: true, opacity: 0.72 })
      );
      group.add(shield, ring);
      break;
    }
  }

  return group;
}

export function disposeObject3D(root) {
  root.traverse((obj) => {
    if (obj.geometry) obj.geometry.dispose();
    if (obj.material) {
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
      mats.forEach((m) => {
        if (m.map) m.map.dispose();
        m.dispose();
      });
    }
  });
}
