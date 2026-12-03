import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Lock, ShieldCheck } from 'lucide-react';

function supportsWebGL() {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

function createCodeSprite(text, borderColor, textColor) {
  const canvas = document.createElement('canvas');
  canvas.width = 200;
  canvas.height = 92;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = 'rgba(7, 17, 11, 0.84)';
    ctx.strokeStyle = borderColor;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(8, 12, 184, 68, 14);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = textColor;
    ctx.font = '700 30px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, 100, 47);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  const material = new THREE.SpriteMaterial({
    map: texture,
    transparent: true,
    opacity: 0.92,
    depthWrite: false,
  });
  const sprite = new THREE.Sprite(material);
  sprite.scale.set(1.08, 0.5, 1);
  return { sprite, texture, material };
}

function createShieldGeometry(scale = 1, depth = 0.2) {
  const shape = new THREE.Shape();
  shape.moveTo(0, 1.38 * scale);
  shape.lineTo(1.0 * scale, 0.98 * scale);
  shape.quadraticCurveTo(1.08 * scale, -0.1, 0.76 * scale, -0.72 * scale);
  shape.quadraticCurveTo(0.44 * scale, -1.22 * scale, 0, -1.48 * scale);
  shape.quadraticCurveTo(-0.44 * scale, -1.22 * scale, -0.76 * scale, -0.72 * scale);
  shape.quadraticCurveTo(-1.08 * scale, -0.1, -1.0 * scale, 0.98 * scale);
  shape.closePath();

  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelSegments: 4,
    steps: 1,
    bevelSize: 0.06 * scale,
    bevelThickness: 0.06 * scale,
  });
  geometry.center();
  return geometry;
}

function WebGLFallback() {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'grid',
        placeItems: 'center',
        padding: '2rem',
        position: 'relative',
      }}
      role="img"
      aria-label="Obsidian Cyber metallic shield and illuminated emerald lock visual"
    >
      <div
        style={{
          position: 'relative',
          width: 230,
          height: 230,
          display: 'grid',
          placeItems: 'center',
        }}
      >
        <div
          className="float-slow"
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: '999px',
            border: '1.5px dashed rgba(0, 255, 136, 0.42)',
          }}
        />
        <div
          className="float-slow-delayed"
          style={{
            position: 'absolute',
            inset: '24px',
            borderRadius: '999px',
            border: '1.5px solid rgba(0, 201, 120, 0.45)',
          }}
        />
        <div
          style={{
            width: 118,
            height: 118,
            borderRadius: '1.5rem',
            display: 'grid',
            placeItems: 'center',
            background: 'linear-gradient(145deg, rgba(0, 255, 136, 0.14), rgba(11, 23, 16, 0.92))',
            border: '1px solid rgba(0, 255, 136, 0.45)',
            boxShadow: '0 0 42px rgba(0, 255, 136, 0.22)',
          }}
        >
          <ShieldCheck size={54} color="#00FF88" />
          <Lock
            size={20}
            color="#A3FF12"
            style={{ position: 'absolute', bottom: 56, right: 56 }}
          />
        </div>
      </div>
    </div>
  );
}

export default function CyberSecurityScene3D() {
  const containerRef = useRef(null);
  const [fallbackMode, setFallbackMode] = useState(() => !supportsWebGL());

  useEffect(() => {
    if (fallbackMode) return undefined;
    const container = containerRef.current;
    if (!container) return undefined;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isMobile,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setFallbackMode(true);
      return undefined;
    }

    const width = container.clientWidth || 500;
    const height = container.clientHeight || 460;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const onContextLost = (e) => {
      e.preventDefault();
      setFallbackMode(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 100);
    camera.position.set(0, 0.12, isMobile ? 7.2 : 6.15);

    // Volumetric Obsidian + Emerald + Metallic Silver Lighting
    const ambientLight = new THREE.AmbientLight(0x9bafa3, 0.85);
    scene.add(ambientLight);

    const silverKey = new THREE.DirectionalLight(0xeef7f1, 2.2);
    silverKey.position.set(3.5, 4.5, 5.2);
    scene.add(silverKey);

    const neonEmeraldLight = new THREE.PointLight(0x00ff88, 22, 22);
    neonEmeraldLight.position.set(2.8, 2.0, 4.0);
    scene.add(neonEmeraldLight);

    const deepEmeraldLight = new THREE.PointLight(0x00c978, 16, 20);
    deepEmeraldLight.position.set(-3.2, -2.1, 3.4);
    scene.add(deepEmeraldLight);

    const limeRimLight = new THREE.PointLight(0xa3ff12, 10, 18);
    limeRimLight.position.set(0, 3.4, -2.8);
    scene.add(limeRimLight);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // 1. 3D Network Globe (Emerald Wireframe + Active Nodes)
    const globeGroup = new THREE.Group();
    const globeGeo = new THREE.IcosahedronGeometry(2.22, isMobile ? 1 : 2);
    const globeWireMat = new THREE.MeshBasicMaterial({
      color: 0x00c978,
      wireframe: true,
      transparent: true,
      opacity: 0.15,
    });
    globeGroup.add(new THREE.Mesh(globeGeo, globeWireMat));

    const nodePositions = globeGeo.attributes.position;
    const uniquePoints = [];
    const seen = new Set();
    for (let i = 0; i < nodePositions.count; i += 1) {
      const x = nodePositions.getX(i);
      const y = nodePositions.getY(i);
      const z = nodePositions.getZ(i);
      const key = `${x.toFixed(2)},${y.toFixed(2)},${z.toFixed(2)}`;
      if (!seen.has(key)) {
        seen.add(key);
        uniquePoints.push(x, y, z);
      }
    }
    const nodesGeo = new THREE.BufferGeometry();
    nodesGeo.setAttribute('position', new THREE.Float32BufferAttribute(uniquePoints, 3));
    const nodesMat = new THREE.PointsMaterial({
      color: 0x00ff88,
      size: 0.068,
      transparent: true,
      opacity: 0.85,
    });
    globeGroup.add(new THREE.Points(nodesGeo, nodesMat));
    rootGroup.add(globeGroup);

    // 2. Large Realistic Metallic Obsidian & Silver Shield
    const shieldGroup = new THREE.Group();

    const outerShieldGeo = createShieldGeometry(1.06, 0.22);
    const outerShieldMat = new THREE.MeshStandardMaterial({
      color: 0x16241c,
      metalness: 0.9,
      roughness: 0.22,
      emissive: 0x03180d,
      emissiveIntensity: 0.5,
    });
    shieldGroup.add(new THREE.Mesh(outerShieldGeo, outerShieldMat));

    const innerShieldGeo = createShieldGeometry(0.84, 0.26);
    const innerShieldMat = new THREE.MeshStandardMaterial({
      color: 0x0b1710,
      metalness: 0.82,
      roughness: 0.28,
      emissive: 0x00331b,
      emissiveIntensity: 0.35,
    });
    const innerShieldMesh = new THREE.Mesh(innerShieldGeo, innerShieldMat);
    innerShieldMesh.position.z = 0.03;
    shieldGroup.add(innerShieldMesh);

    const shieldEdgesGeo = new THREE.EdgesGeometry(outerShieldGeo, 22);
    const shieldEdgesMat = new THREE.LineBasicMaterial({
      color: 0x00ff88,
      transparent: true,
      opacity: 0.88,
    });
    const shieldEdges = new THREE.LineSegments(shieldEdgesGeo, shieldEdgesMat);
    shieldEdges.scale.setScalar(1.012);
    shieldGroup.add(shieldEdges);

    const silverRimGeo = new THREE.EdgesGeometry(innerShieldGeo, 24);
    const silverRimMat = new THREE.LineBasicMaterial({
      color: 0xc8d6ce,
      transparent: true,
      opacity: 0.55,
    });
    const silverRim = new THREE.LineSegments(silverRimGeo, silverRimMat);
    silverRim.position.z = 0.035;
    shieldGroup.add(silverRim);

    // 3. Illuminated Emerald Padlock (center-front of shield)
    const lockGroup = new THREE.Group();
    lockGroup.position.set(0, -0.1, 0.36);

    const lockBodyGeo = new THREE.BoxGeometry(0.68, 0.56, 0.22);
    const lockBodyMat = new THREE.MeshStandardMaterial({
      color: 0x07110b,
      metalness: 0.86,
      roughness: 0.18,
      emissive: 0x00ff88,
      emissiveIntensity: 0.24,
    });
    lockGroup.add(new THREE.Mesh(lockBodyGeo, lockBodyMat));

    const lockEdgesGeo = new THREE.EdgesGeometry(lockBodyGeo);
    const lockEdgesMat = new THREE.LineBasicMaterial({ color: 0x00ff88 });
    lockGroup.add(new THREE.LineSegments(lockEdgesGeo, lockEdgesMat));

    const shackleGeo = new THREE.TorusGeometry(0.21, 0.048, 14, 32, Math.PI);
    const shackleMat = new THREE.MeshStandardMaterial({
      color: 0x00ff88,
      metalness: 0.72,
      roughness: 0.18,
      emissive: 0x00ff88,
      emissiveIntensity: 0.78,
    });
    const shackle = new THREE.Mesh(shackleGeo, shackleMat);
    shackle.position.set(0, 0.28, 0);
    lockGroup.add(shackle);

    const keyholeGeo = new THREE.CylinderGeometry(0.06, 0.06, 0.24, 18);
    keyholeGeo.rotateX(Math.PI / 2);
    const keyholeMat = new THREE.MeshBasicMaterial({ color: 0xa3ff12 });
    const keyhole = new THREE.Mesh(keyholeGeo, keyholeMat);
    keyhole.position.set(0, 0.02, 0.02);
    lockGroup.add(keyhole);

    shieldGroup.add(lockGroup);
    rootGroup.add(shieldGroup);

    // 4. Rotating Digital Orbital Rings
    const ringConfigs = [
      { radius: 1.82, tube: 0.017, color: 0x00ff88, rx: 1.15, ry: 0.38, rz: 0.2 },
      { radius: 2.12, tube: 0.014, color: 0x00c978, rx: -0.92, ry: 0.65, rz: -0.3 },
      { radius: 2.44, tube: 0.011, color: 0xc8d6ce, rx: 0.45, ry: -1.08, rz: 0.48 },
    ];
    const orbitalRings = ringConfigs.map((cfg) => {
      const geo = new THREE.TorusGeometry(cfg.radius, cfg.tube, 12, 96);
      const mat = new THREE.MeshBasicMaterial({
        color: cfg.color,
        transparent: true,
        opacity: 0.62,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.rotation.set(cfg.rx, cfg.ry, cfg.rz);
      rootGroup.add(mesh);
      return { mesh, geo, mat };
    });

    // 5. Floating Abstract Security Polyhedra
    const shapes = [];
    const shapeConfigs = [
      { pos: [-2.4, 1.38, 0.42], color: 0x00ff88, type: 'oct' },
      { pos: [2.42, -1.18, 0.35], color: 0xa3ff12, type: 'oct' },
      { pos: [-2.2, -1.35, -0.45], color: 0x00c978, type: 'box' },
      { pos: [2.25, 1.42, -0.4], color: 0xc8d6ce, type: 'box' },
    ];
    shapeConfigs.forEach((cfg, idx) => {
      const geo =
        cfg.type === 'oct'
          ? new THREE.OctahedronGeometry(0.2, 0)
          : new THREE.BoxGeometry(0.25, 0.25, 0.25);
      const mat = new THREE.MeshStandardMaterial({
        color: cfg.color,
        wireframe: true,
        emissive: cfg.color,
        emissiveIntensity: 0.45,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(...cfg.pos);
      rootGroup.add(mesh);
      shapes.push({ mesh, geo, mat, baseY: cfg.pos[1], phase: idx * 1.4 });
    });

    // 6. Floating Programming & Security Sprites
    const spriteConfigs = [
      { text: '</>', border: '#00FF88', color: '#F5FFF8', pos: [-2.12, 0.72, 1.25] },
      { text: 'SEC://', border: '#00C978', color: '#00FF88', pos: [2.15, 0.85, 1.08] },
      { text: '0xAUTH', border: '#A3FF12', color: '#A3FF12', pos: [1.95, -1.42, 0.92] },
    ];
    const sprites = spriteConfigs.map((cfg, idx) => {
      const created = createCodeSprite(cfg.text, cfg.border, cfg.color);
      created.sprite.position.set(...cfg.pos);
      rootGroup.add(created.sprite);
      return { ...created, baseY: cfg.pos[1], phase: idx * 1.7 };
    });

    // 7. Subtle Obsidian Emerald Particle Field
    const particleCount = isMobile ? 95 : 190;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i += 1) {
      particlePositions[i * 3] = (Math.random() - 0.5) * 9.5;
      particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 7.5;
      particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 5.2;
    }
    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particlesMat = new THREE.PointsMaterial({
      color: 0x00ff88,
      size: 0.032,
      transparent: true,
      opacity: 0.46,
    });
    const particles = new THREE.Points(particlesGeo, particlesMat);
    scene.add(particles);

    // Interactive pointer + scroll state
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    let scrollFactor = 0;

    const onPointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      pointer.targetX = THREE.MathUtils.clamp(nx, -1, 1);
      pointer.targetY = THREE.MathUtils.clamp(ny, -1, 1);
    };
    const onPointerLeave = () => {
      pointer.targetX = 0;
      pointer.targetY = 0;
    };
    const onScroll = () => {
      scrollFactor = Math.min(window.scrollY / 600, 1);
    };

    container.addEventListener('pointermove', onPointerMove);
    container.addEventListener('pointerleave', onPointerLeave);
    window.addEventListener('scroll', onScroll, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 500;
      const h = container.clientHeight || 460;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let isVisible = true;
    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();

    const renderFrame = () => {
      rafId = window.requestAnimationFrame(renderFrame);
      if (!isVisible) return;

      const t = clock.getElapsedTime();
      pointer.x += (pointer.targetX - pointer.x) * 0.06;
      pointer.y += (pointer.targetY - pointer.y) * 0.06;

      if (!prefersReducedMotion) {
        shieldGroup.rotation.y = Math.sin(t * 0.6) * 0.34 + pointer.x * 0.36 + scrollFactor * 0.45;
        shieldGroup.rotation.x = pointer.y * -0.22 - scrollFactor * 0.18;
        shieldGroup.position.y = Math.sin(t * 1.1) * 0.08;

        globeGroup.rotation.y = t * 0.13 + scrollFactor * 0.4;
        globeGroup.rotation.x = Math.sin(t * 0.24) * 0.12;

        orbitalRings[0].mesh.rotation.z = t * 0.4;
        orbitalRings[1].mesh.rotation.y = -t * 0.3;
        orbitalRings[2].mesh.rotation.x = t * 0.25;

        shapes.forEach((s) => {
          s.mesh.rotation.x = t * 0.65 + s.phase;
          s.mesh.rotation.y = t * 0.5 + s.phase;
          s.mesh.position.y = s.baseY + Math.sin(t * 1.25 + s.phase) * 0.12;
        });

        sprites.forEach((sp) => {
          sp.sprite.position.y = sp.baseY + Math.sin(t * 1.15 + sp.phase) * 0.1;
        });

        particles.rotation.y = t * 0.03;
      }

      rootGroup.rotation.y = pointer.x * 0.2;
      rootGroup.rotation.x = pointer.y * -0.12;

      renderer.render(scene, camera);
    };

    renderFrame();

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', onScroll);
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerleave', onPointerLeave);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);

      globeGeo.dispose();
      globeWireMat.dispose();
      nodesGeo.dispose();
      nodesMat.dispose();
      outerShieldGeo.dispose();
      outerShieldMat.dispose();
      innerShieldGeo.dispose();
      innerShieldMat.dispose();
      shieldEdgesGeo.dispose();
      shieldEdgesMat.dispose();
      silverRimGeo.dispose();
      silverRimMat.dispose();
      lockBodyGeo.dispose();
      lockBodyMat.dispose();
      lockEdgesGeo.dispose();
      shackleGeo.dispose();
      shackleMat.dispose();
      keyholeGeo.dispose();
      keyholeMat.dispose();
      orbitalRings.forEach((r) => {
        r.geo.dispose();
        r.mat.dispose();
      });
      shapes.forEach((s) => {
        s.geo.dispose();
        s.mat.dispose();
      });
      sprites.forEach((sp) => {
        sp.texture.dispose();
        sp.material.dispose();
      });
      particlesGeo.dispose();
      particlesMat.dispose();
      renderer.dispose();
    };
  }, [fallbackMode]);

  if (fallbackMode) {
    return <WebGLFallback />;
  }

  return (
    <div
      ref={containerRef}
      style={{ width: '100%', height: '100%', touchAction: 'pan-y' }}
      role="img"
      aria-label="Interactive 3D Obsidian Cyber shield, illuminated emerald lock, orbital rings, and network globe"
    />
  );
}
