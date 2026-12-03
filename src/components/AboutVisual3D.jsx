import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Shield } from 'lucide-react';

function hasWebGL() {
  if (typeof window === 'undefined') return false;
  try {
    const c = document.createElement('canvas');
    return Boolean(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')));
  } catch {
    return false;
  }
}

export default function AboutVisual3D() {
  const hostRef = useRef(null);
  const [fallback, setFallback] = useState(() => !hasWebGL());

  useEffect(() => {
    if (fallback) return undefined;
    const host = hostRef.current;
    if (!host) return undefined;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      setFallback(true);
      return undefined;
    }

    const onContextLost = (e) => {
      e.preventDefault();
      setFallback(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);

    const w = host.clientWidth || 320;
    const h = host.clientHeight || 240;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(w, h);
    host.innerHTML = '';
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, w / h, 0.1, 50);
    camera.position.set(0, 0, 4.7);

    scene.add(new THREE.AmbientLight(0x9bafa3, 0.95));
    const silverDir = new THREE.DirectionalLight(0xeef7f1, 1.6);
    silverDir.position.set(2.5, 3.5, 3);
    scene.add(silverDir);
    const p1 = new THREE.PointLight(0x00ff88, 14, 16);
    p1.position.set(2.4, 2.2, 3);
    scene.add(p1);
    const p2 = new THREE.PointLight(0x00c978, 10, 16);
    p2.position.set(-2.4, -1.8, 2.5);
    scene.add(p2);

    const group = new THREE.Group();
    scene.add(group);

    const coreGeo = new THREE.OctahedronGeometry(0.95, 1);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x0b1710,
      metalness: 0.86,
      roughness: 0.22,
      emissive: 0x00331b,
      emissiveIntensity: 0.45,
    });
    const core = new THREE.Mesh(coreGeo, coreMat);
    group.add(core);

    const wireGeo = new THREE.IcosahedronGeometry(1.24, 1);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x00ff88,
      wireframe: true,
      transparent: true,
      opacity: 0.36,
    });
    const wire = new THREE.Mesh(wireGeo, wireMat);
    group.add(wire);

    const ringGeo = new THREE.TorusGeometry(1.56, 0.018, 10, 72);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xc8d6ce,
      transparent: true,
      opacity: 0.58,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.set(1.1, 0.35, 0);
    group.add(ring);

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
      const nw = host.clientWidth || 320;
      const nh = host.clientHeight || 240;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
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
      pointer.x += (pointer.tx - pointer.x) * 0.07;
      pointer.y += (pointer.ty - pointer.y) * 0.07;

      if (!prefersReducedMotion) {
        core.rotation.y = t * 0.45;
        core.rotation.x = t * 0.25;
        wire.rotation.y = -t * 0.28;
        ring.rotation.z = t * 0.5;
      }
      group.rotation.y = pointer.x * 0.4;
      group.rotation.x = pointer.y * -0.3;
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
      coreGeo.dispose();
      coreMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      renderer.dispose();
    };
  }, [fallback]);

  if (fallback) {
    return (
      <div style={{ display: 'grid', placeItems: 'center', height: '100%' }}>
        <div
          style={{
            width: 92,
            height: 92,
            borderRadius: '1.25rem',
            display: 'grid',
            placeItems: 'center',
            background: 'rgba(0, 255, 136, 0.12)',
            border: '1px solid rgba(0, 255, 136, 0.35)',
          }}
        >
          <Shield size={40} color="#00FF88" />
        </div>
      </div>
    );
  }

  return (
    <div
      ref={hostRef}
      style={{ width: '100%', height: '100%', touchAction: 'pan-y' }}
      role="img"
      aria-label="Interactive 3D emerald and obsidian security core geometry"
    />
  );
}
