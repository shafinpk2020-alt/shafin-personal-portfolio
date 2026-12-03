import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Database, Laptop, Server } from 'lucide-react';
import { buildTechModel3D, disposeObject3D } from './TechModels3D';

function supportsWebGL() {
  if (typeof window === 'undefined') return false;
  try {
    const c = document.createElement('canvas');
    return Boolean(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')));
  } catch {
    return false;
  }
}

function makePlateSprite(label, subLabel, accent) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 110;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = 'rgba(11, 23, 16, 0.88)';
    ctx.strokeStyle = accent;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(10, 10, 236, 90, 16);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = accent;
    ctx.font = '700 28px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(label, 128, 48);

    ctx.fillStyle = '#C4D1C8';
    ctx.font = '500 20px "Inter", sans-serif';
    ctx.fillText(subLabel, 128, 80);
  }
  const texture = new THREE.CanvasTexture(canvas);
  const material = new THREE.SpriteMaterial({ map: texture, transparent: true, depthWrite: false });
  const sprite = new THREE.Sprite(material);
  sprite.scale.set(1.5, 0.64, 1);
  return sprite;
}

function StudioFallback() {
  return (
    <div
      style={{
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-around',
        padding: '1.5rem',
        gap: '1rem',
      }}
      role="img"
      aria-label="Full stack architecture connecting Frontend, Backend Server, and Database"
    >
      {[
        { Icon: Laptop, label: 'Frontend UI', color: '#00FF88' },
        { Icon: Server, label: 'Node / Express', color: '#00C978' },
        { Icon: Database, label: 'SQLite / MySQL', color: '#A3FF12' },
      ].map(({ Icon, label, color }) => (
        <div
          key={label}
          style={{
            display: 'grid',
            placeItems: 'center',
            gap: '0.5rem',
            padding: '1rem',
            borderRadius: '1rem',
            background: 'rgba(11, 23, 16, 0.85)',
            border: `1px solid ${color}55`,
          }}
        >
          <Icon size={32} color={color} />
          <span className="font-mono" style={{ fontSize: '0.72rem', color: '#F5FFF8' }}>
            {label}
          </span>
        </div>
      ))}
    </div>
  );
}

export default function FullStackStudio3D() {
  const hostRef = useRef(null);
  const [fallback, setFallback] = useState(() => !supportsWebGL());

  useEffect(() => {
    if (fallback) return undefined;
    const host = hostRef.current;
    if (!host) return undefined;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth < 768;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: !isMobile, alpha: true });
    } catch {
      setFallback(true);
      return undefined;
    }

    const width = host.clientWidth || 520;
    const height = host.clientHeight || 420;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    host.innerHTML = '';
    host.appendChild(renderer.domElement);

    const onContextLost = (e) => {
      e.preventDefault();
      setFallback(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 1.1, isMobile ? 8.3 : 7.0);
    camera.lookAt(0, 0.05, 0);

    // Lighting
    scene.add(new THREE.AmbientLight(0x9bafa3, 0.95));
    const silverDir = new THREE.DirectionalLight(0xf5fff8, 2.0);
    silverDir.position.set(3, 5, 4);
    scene.add(silverDir);
    const greenLight = new THREE.PointLight(0x00ff88, 18, 22);
    greenLight.position.set(-2.5, 2.2, 3.5);
    scene.add(greenLight);
    const limeLight = new THREE.PointLight(0xa3ff12, 12, 20);
    limeLight.position.set(2.8, -1.2, 3.0);
    scene.add(limeLight);

    const root = new THREE.Group();
    scene.add(root);

    // Base platform ring
    const baseRingGeo = new THREE.RingGeometry(2.75, 2.82, 72);
    baseRingGeo.rotateX(-Math.PI / 2);
    const baseRing = new THREE.Mesh(
      baseRingGeo,
      new THREE.MeshBasicMaterial({
        color: 0x00ff88,
        transparent: true,
        opacity: 0.28,
        side: THREE.DoubleSide,
      })
    );
    baseRing.position.y = -1.18;
    root.add(baseRing);

    // 1. Left: Floating Code Monitor + React 3D Atom + HTML/CSS/JS Orbiters
    const laptopGroup = new THREE.Group();
    laptopGroup.position.set(-2.1, -0.05, 0.25);

    const screenFrameGeo = new THREE.BoxGeometry(1.48, 0.94, 0.07);
    const obsidianMat = new THREE.MeshStandardMaterial({
      color: 0x0b1710,
      metalness: 0.85,
      roughness: 0.25,
    });
    laptopGroup.add(new THREE.Mesh(screenFrameGeo, obsidianMat));

    const screenGlow = new THREE.Mesh(
      new THREE.PlaneGeometry(1.32, 0.78),
      new THREE.MeshBasicMaterial({ color: 0x00ff88, transparent: true, opacity: 0.2 })
    );
    screenGlow.position.z = 0.04;
    laptopGroup.add(screenGlow);

    laptopGroup.add(
      new THREE.LineSegments(
        new THREE.EdgesGeometry(screenFrameGeo),
        new THREE.LineBasicMaterial({ color: 0x00ff88 })
      )
    );

    const deck = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.06, 0.88), obsidianMat);
    deck.position.set(0, -0.49, 0.4);
    deck.rotation.x = 0.18;
    laptopGroup.add(deck);
    laptopGroup.rotation.y = 0.3;
    root.add(laptopGroup);

    const reactModel = buildTechModel3D('react');
    reactModel.scale.setScalar(0.75);
    reactModel.position.set(-2.55, 0.95, 0.55);
    root.add(reactModel);

    const jsModel = buildTechModel3D('javascript');
    jsModel.scale.setScalar(0.58);
    jsModel.position.set(-1.55, 0.98, 0.45);
    root.add(jsModel);

    // 2. Center: Backend API Server + Node.js Hexagon
    const serverGroup = new THREE.Group();
    serverGroup.position.set(0, 0.08, -0.2);

    const serverBodyGeo = new THREE.BoxGeometry(1.02, 1.48, 0.9);
    const serverBody = new THREE.Mesh(
      serverBodyGeo,
      new THREE.MeshStandardMaterial({ color: 0x122219, metalness: 0.88, roughness: 0.22 })
    );
    serverGroup.add(serverBody);
    serverGroup.add(
      new THREE.LineSegments(
        new THREE.EdgesGeometry(serverBodyGeo),
        new THREE.LineBasicMaterial({ color: 0xc4d1c8, transparent: true, opacity: 0.65 })
      )
    );
    const ledGeo = new THREE.BoxGeometry(0.66, 0.055, 0.04);
    const ledMat = new THREE.MeshBasicMaterial({ color: 0x00ff88 });
    [-0.42, -0.14, 0.14, 0.42].forEach((yPos) => {
      const led = new THREE.Mesh(ledGeo, ledMat);
      led.position.set(0, yPos, 0.46);
      serverGroup.add(led);
    });
    root.add(serverGroup);

    const nodeModel = buildTechModel3D('nodejs');
    nodeModel.scale.setScalar(0.75);
    nodeModel.position.set(0, 1.15, 0.25);
    root.add(nodeModel);

    // 3. Right: 3D Database Cylinders (SQLite)
    const dbModel = buildTechModel3D('sqlite');
    dbModel.scale.setScalar(1.32);
    dbModel.position.set(2.1, -0.05, 0.25);
    root.add(dbModel);

    // 4. API Data Flow Tubes & Animated Packets
    const curveLeft = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.38, 0.02, 0.2),
      new THREE.Vector3(-0.7, 0.36, 0.05),
      new THREE.Vector3(-0.45, 0.1, -0.1),
    ]);
    const curveRight = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.45, 0.1, -0.1),
      new THREE.Vector3(0.95, 0.36, 0.08),
      new THREE.Vector3(1.5, 0.02, 0.2),
    ]);

    const tubeMat = new THREE.MeshBasicMaterial({ color: 0x00c978, transparent: true, opacity: 0.45 });
    root.add(new THREE.Mesh(new THREE.TubeGeometry(curveLeft, 24, 0.022, 8, false), tubeMat));
    root.add(new THREE.Mesh(new THREE.TubeGeometry(curveRight, 24, 0.022, 8, false), tubeMat));

    const packetGeo = new THREE.SphereGeometry(0.075, 14, 14);
    const packet1 = new THREE.Mesh(packetGeo, new THREE.MeshBasicMaterial({ color: 0x00ff88 }));
    const packet2 = new THREE.Mesh(packetGeo, new THREE.MeshBasicMaterial({ color: 0xa3ff12 }));
    root.add(packet1, packet2);

    // 5. Floating Architecture Labels
    const plates = [
      { sprite: makePlateSprite('FRONTEND', 'React • HTML • CSS • JS', '#00FF88'), pos: [-2.1, -1.05, 0.4] },
      { sprite: makePlateSprite('BACKEND API', 'Node.js • Express • PHP', '#C4D1C8'), pos: [0, -1.05, 0.2] },
      { sprite: makePlateSprite('DATABASE', 'SQLite • MySQL', '#A3FF12'), pos: [2.1, -1.05, 0.4] },
    ];
    plates.forEach((p) => {
      p.sprite.position.set(...p.pos);
      root.add(p.sprite);
    });

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const onMove = (e) => {
      const rect = host.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointer.tx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.ty = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    };
    const onLeave = () => {
      pointer.tx = 0;
      pointer.ty = 0;
    };
    host.addEventListener('pointermove', onMove);
    host.addEventListener('pointerleave', onLeave);

    const onResize = () => {
      if (!host) return;
      const w = host.clientWidth || 520;
      const h = host.clientHeight || 420;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let visible = true;
    const observer = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    observer.observe(host);

    let raf = 0;
    const clock = new THREE.Clock();
    const tick = () => {
      raf = window.requestAnimationFrame(tick);
      if (!visible) return;
      const t = clock.getElapsedTime();
      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;

      if (!prefersReducedMotion) {
        laptopGroup.position.y = -0.05 + Math.sin(t * 1.25) * 0.07;
        serverGroup.position.y = 0.08 + Math.sin(t * 1.1 + 1) * 0.07;
        dbModel.rotation.y = t * 0.35;
        dbModel.position.y = -0.05 + Math.sin(t * 1.2 + 2) * 0.07;
        reactModel.rotation.y = t * 0.7;
        reactModel.rotation.z = t * 0.3;
        jsModel.rotation.y = -t * 0.55;
        nodeModel.rotation.y = t * 0.65;

        packet1.position.copy(curveLeft.getPointAt((t * 0.45) % 1));
        packet2.position.copy(curveRight.getPointAt((t * 0.45 + 0.5) % 1));
      }

      root.rotation.y = pointer.x * 0.24;
      root.rotation.x = pointer.y * -0.1;
      renderer.render(scene, camera);
    };
    tick();

    return () => {
      window.cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener('resize', onResize);
      host.removeEventListener('pointermove', onMove);
      host.removeEventListener('pointerleave', onLeave);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      disposeObject3D(root);
      renderer.dispose();
    };
  }, [fallback]);

  if (fallback) {
    return <StudioFallback />;
  }

  return (
    <div
      ref={hostRef}
      style={{ width: '100%', height: '100%', touchAction: 'pan-y' }}
      role="img"
      aria-label="Interactive 3D full stack architecture with React, JavaScript, Node.js server, and SQLite database cylinders"
    />
  );
}
