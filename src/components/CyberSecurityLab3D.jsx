import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Radar, ShieldCheck } from 'lucide-react';
import { disposeObject3D } from './TechModels3D';

function supportsWebGL() {
  if (typeof window === 'undefined') return false;
  try {
    const c = document.createElement('canvas');
    return Boolean(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')));
  } catch {
    return false;
  }
}

export default function CyberSecurityLab3D({
  categories,
  selectedCategoryId,
  onSelectCategory,
}) {
  const hostRef = useRef(null);
  const [fallback, setFallback] = useState(() => !supportsWebGL());
  const stateRef = useRef({ selectedCategoryId, onSelectCategory });
  stateRef.current = { selectedCategoryId, onSelectCategory };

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

    const width = host.clientWidth || 580;
    const height = host.clientHeight || 440;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
    renderer.setSize(width, height);
    host.innerHTML = '';
    host.appendChild(renderer.domElement);

    const onContextLost = (e) => {
      e.preventDefault();
      setFallback(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 100);
    camera.position.set(0, 3.1, isMobile ? 7.2 : 6.1);
    camera.lookAt(0, 0.15, 0);

    // Lighting
    scene.add(new THREE.AmbientLight(0x9bafa3, 0.85));
    const silverDir = new THREE.DirectionalLight(0xf5fff8, 1.8);
    silverDir.position.set(3, 5, 4);
    scene.add(silverDir);
    const greenGlow = new THREE.PointLight(0x00ff88, 20, 24);
    greenGlow.position.set(0, 2.5, 2.5);
    scene.add(greenGlow);

    const labGroup = new THREE.Group();
    scene.add(labGroup);

    // 1. Holographic Circular Cybersecurity Radar (Base Plane)
    const radarGroup = new THREE.Group();
    radarGroup.position.y = -0.35;
    labGroup.add(radarGroup);

    const ringRadii = [0.7, 1.3, 1.9, 2.5];
    ringRadii.forEach((r, idx) => {
      const ringGeo = new THREE.RingGeometry(r - 0.015, r + 0.015, 72);
      ringGeo.rotateX(-Math.PI / 2);
      const ringMat = new THREE.MeshBasicMaterial({
        color: idx === 3 ? 0x00ff88 : 0x00c978,
        transparent: true,
        opacity: idx === 3 ? 0.65 : 0.34,
        side: THREE.DoubleSide,
      });
      radarGroup.add(new THREE.Mesh(ringGeo, ringMat));
    });

    // Crosshair & radial axes
    for (let i = 0; i < 6; i += 1) {
      const ang = (i / 6) * Math.PI * 2;
      const axisGeo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(0, 0.01, 0),
        new THREE.Vector3(Math.cos(ang) * 2.52, 0.01, Math.sin(ang) * 2.52),
      ]);
      radarGroup.add(
        new THREE.Line(
          axisGeo,
          new THREE.LineBasicMaterial({ color: 0x00ff88, transparent: true, opacity: 0.22 })
        )
      );
    }

    // Rotating Radar Sweep Wedge
    const sweepGeo = new THREE.CircleGeometry(2.48, 36, 0, Math.PI / 4.2);
    sweepGeo.rotateX(-Math.PI / 2);
    const sweepMat = new THREE.MeshBasicMaterial({
      color: 0x00ff88,
      transparent: true,
      opacity: 0.16,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const sweepMesh = new THREE.Mesh(sweepGeo, sweepMat);
    sweepMesh.position.y = 0.02;
    radarGroup.add(sweepMesh);

    const sweepEdgeGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(0, 0.03, 0),
      new THREE.Vector3(2.48, 0.03, 0),
    ]);
    const sweepEdge = new THREE.Line(
      sweepEdgeGeo,
      new THREE.LineBasicMaterial({ color: 0xa3ff12, transparent: true, opacity: 0.9 })
    );
    sweepMesh.add(sweepEdge);

    // 2. Central 3D Security Core & Digital Lock above Radar
    const centerCore = new THREE.Group();
    centerCore.position.y = 0.55;
    const shieldGeo = new THREE.OctahedronGeometry(0.42, 0);
    const shieldMesh = new THREE.Mesh(
      shieldGeo,
      new THREE.MeshStandardMaterial({
        color: 0x0b1710,
        metalness: 0.88,
        roughness: 0.2,
        emissive: 0x00ff88,
        emissiveIntensity: 0.3,
      })
    );
    centerCore.add(shieldMesh);
    centerCore.add(
      new THREE.LineSegments(
        new THREE.EdgesGeometry(shieldGeo),
        new THREE.LineBasicMaterial({ color: 0x00ff88 })
      )
    );
    const coreRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.64, 0.016, 10, 48),
      new THREE.MeshBasicMaterial({ color: 0xc4d1c8, transparent: true, opacity: 0.6 })
    );
    coreRing.rotation.x = Math.PI / 2.4;
    centerCore.add(coreRing);
    labGroup.add(centerCore);

    // 3. Floating Holographic Lab Monitors (3 around back arc)
    const monitorAngles = [-Math.PI * 0.72, -Math.PI * 0.5, -Math.PI * 0.28];
    const monitors = monitorAngles.map((ang, idx) => {
      const mGroup = new THREE.Group();
      const frame = new THREE.Mesh(
        new THREE.BoxGeometry(0.92, 0.56, 0.05),
        new THREE.MeshStandardMaterial({ color: 0x07110b, metalness: 0.85, roughness: 0.22 })
      );
      const screen = new THREE.Mesh(
        new THREE.PlaneGeometry(0.82, 0.46),
        new THREE.MeshBasicMaterial({ color: 0x00ff88, transparent: true, opacity: 0.2 })
      );
      screen.position.z = 0.03;
      const border = new THREE.LineSegments(
        new THREE.EdgesGeometry(frame.geometry),
        new THREE.LineBasicMaterial({ color: 0x00c978 })
      );
      mGroup.add(frame, screen, border);
      mGroup.position.set(Math.cos(ang) * 2.95, 0.95, Math.sin(ang) * 2.95);
      mGroup.lookAt(0, 0.5, 0);
      labGroup.add(mGroup);
      return { mGroup, baseY: 0.95, phase: idx * 1.4 };
    });

    // 4. Clickable Category Radar Nodes + Animated Network Topology Packets
    const categoryNodes = [];
    const packets = [];
    const nodeGeo = new THREE.SphereGeometry(0.14, 18, 18);
    const haloGeo = new THREE.RingGeometry(0.18, 0.24, 24);
    haloGeo.rotateX(-Math.PI / 2);

    categories.forEach((cat, idx) => {
      const rad = (cat.angleDeg * Math.PI) / 180;
      const dist = cat.radius * 2.45;
      const x = Math.cos(rad) * dist;
      const z = Math.sin(rad) * dist;

      const nodeGroup = new THREE.Group();
      nodeGroup.position.set(x, 0.08, z);
      nodeGroup.userData = { categoryId: cat.id };

      const sphere = new THREE.Mesh(
        nodeGeo,
        new THREE.MeshStandardMaterial({
          color: 0x00ff88,
          emissive: 0x00ff88,
          emissiveIntensity: 0.6,
          metalness: 0.4,
          roughness: 0.2,
        })
      );
      const halo = new THREE.Mesh(
        haloGeo,
        new THREE.MeshBasicMaterial({
          color: 0xa3ff12,
          transparent: true,
          opacity: 0.75,
          side: THREE.DoubleSide,
        })
      );
      nodeGroup.add(sphere, halo);
      radarGroup.add(nodeGroup);
      categoryNodes.push(nodeGroup);

      // Animated data packet traveling between core and node
      const curve = new THREE.LineCurve3(
        new THREE.Vector3(0, 0.55, 0),
        new THREE.Vector3(x, -0.27, z)
      );
      const pkt = new THREE.Mesh(
        new THREE.SphereGeometry(0.055, 10, 10),
        new THREE.MeshBasicMaterial({ color: 0xa3ff12 })
      );
      labGroup.add(pkt);
      packets.push({ curve, pkt, offset: idx / categories.length });
    });

    // Raycasting + Mouse Parallax
    const raycaster = new THREE.Raycaster();
    const pointerNDC = new THREE.Vector2();
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

    const onPointerMove = (e) => {
      const rect = host.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      pointerNDC.set(nx, ny);
      pointer.tx = THREE.MathUtils.clamp(nx, -1, 1);
      pointer.ty = THREE.MathUtils.clamp(ny, -1, 1);
    };

    const onPointerDown = (e) => {
      const rect = host.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointerNDC.set(
        ((e.clientX - rect.left) / rect.width) * 2 - 1,
        -(((e.clientY - rect.top) / rect.height) * 2 - 1)
      );
      raycaster.setFromCamera(pointerNDC, camera);
      const hits = raycaster.intersectObjects(categoryNodes, true);
      if (hits.length > 0) {
        let obj = hits[0].object;
        while (obj && !obj.userData?.categoryId) obj = obj.parent;
        if (obj?.userData?.categoryId && stateRef.current.onSelectCategory) {
          stateRef.current.onSelectCategory(obj.userData.categoryId);
        }
      }
    };

    const onPointerLeave = () => {
      pointer.tx = 0;
      pointer.ty = 0;
    };

    host.addEventListener('pointermove', onPointerMove);
    host.addEventListener('pointerdown', onPointerDown);
    host.addEventListener('pointerleave', onPointerLeave);

    const onResize = () => {
      if (!host) return;
      const w = host.clientWidth || 580;
      const h = host.clientHeight || 440;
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

    const animate = () => {
      raf = window.requestAnimationFrame(animate);
      if (!visible) return;
      const t = clock.getElapsedTime();
      const { selectedCategoryId: activeId } = stateRef.current;

      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;

      if (!prefersReducedMotion) {
        sweepMesh.rotation.y = -t * 0.95;
        centerCore.rotation.y = t * 0.55;
        centerCore.position.y = 0.55 + Math.sin(t * 1.4) * 0.06;

        monitors.forEach((m) => {
          m.mGroup.position.y = m.baseY + Math.sin(t * 1.1 + m.phase) * 0.07;
        });

        packets.forEach((p) => {
          const u = (t * 0.38 + p.offset) % 1;
          p.pkt.position.copy(p.curve.getPointAt(u));
        });
      }

      categoryNodes.forEach((n) => {
        const isSel = n.userData.categoryId === activeId;
        const targetS = isSel ? 1.5 : 1.0;
        n.scale.lerp(new THREE.Vector3(targetS, targetS, targetS), 0.12);
      });

      labGroup.rotation.y = pointer.x * 0.24;
      labGroup.rotation.x = pointer.y * -0.1;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      window.cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener('resize', onResize);
      host.removeEventListener('pointermove', onPointerMove);
      host.removeEventListener('pointerdown', onPointerDown);
      host.removeEventListener('pointerleave', onPointerLeave);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      disposeObject3D(labGroup);
      renderer.dispose();
    };
  }, [fallback, categories]);

  if (fallback) {
    return (
      <div
        style={{
          height: '100%',
          display: 'grid',
          placeItems: 'center',
          padding: '2rem',
          textAlign: 'center',
        }}
        role="img"
        aria-label="Cybersecurity Radar portfolio visualization"
      >
        <div style={{ display: 'grid', placeItems: 'center', gap: '0.8rem' }}>
          <div
            style={{
              width: 120,
              height: 120,
              borderRadius: '999px',
              display: 'grid',
              placeItems: 'center',
              border: '2px dashed rgba(0, 255, 136, 0.45)',
              background: 'rgba(0, 255, 136, 0.08)',
            }}
          >
            <Radar size={48} color="#00FF88" />
          </div>
          <span className="font-mono" style={{ fontSize: '0.8rem', color: 'var(--accent-silver)' }}>
            <ShieldCheck size={14} style={{ verticalAlign: 'middle', marginRight: 6 }} />
            3D Radar Fallback Mode Active
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={hostRef}
      style={{ width: '100%', height: '100%', cursor: 'pointer', touchAction: 'pan-y' }}
      role="img"
      aria-label="Interactive 3D Cybersecurity Radar and Digital Security Laboratory"
    />
  );
}
