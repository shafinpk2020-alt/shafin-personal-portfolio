import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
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

export default function TechConstellation3D({
  models,
  activeCluster,
  selectedTechId,
  viewMode, // 'constellation' | 'inspector'
  zoomLevel = 1,
  onSelectTech,
}) {
  const hostRef = useRef(null);
  const [fallback, setFallback] = useState(() => !supportsWebGL());
  const stateRef = useRef({
    activeCluster,
    selectedTechId,
    viewMode,
    zoomLevel,
    onSelectTech,
  });

  stateRef.current = { activeCluster, selectedTechId, viewMode, zoomLevel, onSelectTech };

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

    const width = host.clientWidth || 640;
    const height = host.clientHeight || 460;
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
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 1.35, isMobile ? 9.8 : 8.2);

    // Volumetric Lighting
    scene.add(new THREE.AmbientLight(0xc4d1c8, 0.9));
    const dirLight = new THREE.DirectionalLight(0xf5fff8, 2.0);
    dirLight.position.set(4, 6, 5);
    scene.add(dirLight);
    const emeraldPoint = new THREE.PointLight(0x00ff88, 20, 28);
    emeraldPoint.position.set(0, 1.5, 4);
    scene.add(emeraldPoint);
    const limePoint = new THREE.PointLight(0xa3ff12, 10, 24);
    limePoint.position.set(-4, -2, 3);
    scene.add(limePoint);

    // Central Digital Core (Constellation mode)
    const constellationGroup = new THREE.Group();
    scene.add(constellationGroup);

    const centralCore = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.62, 1),
      new THREE.MeshStandardMaterial({
        color: 0x07110b,
        metalness: 0.9,
        roughness: 0.18,
        emissive: 0x00ff88,
        emissiveIntensity: 0.35,
      })
    );
    const coreWire = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.84, 1),
      new THREE.MeshBasicMaterial({
        color: 0x00ff88,
        wireframe: true,
        transparent: true,
        opacity: 0.42,
      })
    );
    constellationGroup.add(centralCore, coreWire);

    // Build all individual 3D technology models
    const techMeshes = [];
    const connectionLines = [];
    const total = models.length;

    models.forEach((item, idx) => {
      const modelGroup = buildTechModel3D(item.id);
      const angle = (idx / total) * Math.PI * 2;
      const ringRadius = idx % 2 === 0 ? 3.35 : 2.35;
      const yOffset = ((idx % 3) - 1) * 0.72;
      const basePos = new THREE.Vector3(
        Math.cos(angle) * ringRadius,
        yOffset,
        Math.sin(angle) * ringRadius
      );
      modelGroup.position.copy(basePos);
      modelGroup.userData = {
        techId: item.id,
        cluster: item.cluster,
        basePos,
        phase: idx * 0.85,
      };
      constellationGroup.add(modelGroup);
      techMeshes.push(modelGroup);

      const lineGeo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(0, 0, 0),
        basePos.clone(),
      ]);
      const lineMat = new THREE.LineBasicMaterial({
        color: 0x00ff88,
        transparent: true,
        opacity: 0.24,
      });
      const line = new THREE.Line(lineGeo, lineMat);
      line.userData = { techId: item.id, cluster: item.cluster };
      constellationGroup.add(line);
      connectionLines.push(line);
    });

    // Dedicated Inspector Turntable Group (Single Model Mode)
    const inspectorGroup = new THREE.Group();
    inspectorGroup.visible = false;
    scene.add(inspectorGroup);

    const pedestalRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.15, 0.022, 10, 64),
      new THREE.MeshBasicMaterial({ color: 0x00ff88, transparent: true, opacity: 0.62 })
    );
    pedestalRing.rotation.x = Math.PI / 2;
    pedestalRing.position.y = -0.82;
    inspectorGroup.add(pedestalRing);

    let activeInspectorModel = null;
    let currentInspectorTechId = null;

    const syncInspectorModel = (techId) => {
      if (currentInspectorTechId === techId && activeInspectorModel) return;
      if (activeInspectorModel) {
        inspectorGroup.remove(activeInspectorModel);
        disposeObject3D(activeInspectorModel);
      }
      currentInspectorTechId = techId;
      activeInspectorModel = buildTechModel3D(techId);
      activeInspectorModel.scale.setScalar(1.85);
      inspectorGroup.add(activeInspectorModel);
    };

    // Raycasting & Drag Orbit Controls
    const raycaster = new THREE.Raycaster();
    const pointerNDC = new THREE.Vector2();
    let isDragging = false;
    let dragStart = { x: 0, y: 0 };
    let movedDist = 0;
    const orbit = { rotY: 0, rotX: 0.14, targetRotY: 0, targetRotX: 0.14, zoom: 1 };

    const onPointerDown = (e) => {
      isDragging = true;
      movedDist = 0;
      dragStart = { x: e.clientX, y: e.clientY };
    };

    const onPointerMove = (e) => {
      const rect = host.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointerNDC.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerNDC.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);

      if (isDragging) {
        const dx = e.clientX - dragStart.x;
        const dy = e.clientY - dragStart.y;
        movedDist += Math.abs(dx) + Math.abs(dy);
        dragStart = { x: e.clientX, y: e.clientY };
        orbit.targetRotY += dx * 0.008;
        orbit.targetRotX = THREE.MathUtils.clamp(orbit.targetRotX + dy * 0.006, -0.55, 0.75);
      }
    };

    const onPointerUp = () => {
      if (!isDragging) return;
      isDragging = false;

      if (movedDist < 6 && stateRef.current.viewMode === 'constellation') {
        raycaster.setFromCamera(pointerNDC, camera);
        const hits = raycaster.intersectObjects(techMeshes, true);
        if (hits.length > 0) {
          let obj = hits[0].object;
          while (obj && !obj.userData?.techId) {
            obj = obj.parent;
          }
          if (obj?.userData?.techId && stateRef.current.onSelectTech) {
            stateRef.current.onSelectTech(obj.userData.techId);
          }
        }
      }
    };

    host.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    const onResize = () => {
      if (!host) return;
      const w = host.clientWidth || 640;
      const h = host.clientHeight || 460;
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
      const { activeCluster: cluster, selectedTechId: selId, viewMode: mode, zoomLevel: zLvl } =
        stateRef.current;

      const isInspector = mode === 'inspector';
      constellationGroup.visible = !isInspector;
      inspectorGroup.visible = isInspector;

      orbit.rotY += (orbit.targetRotY - orbit.rotY) * 0.08;
      orbit.rotX += (orbit.targetRotX - orbit.rotX) * 0.08;
      orbit.zoom += (zLvl - orbit.zoom) * 0.1;

      if (isInspector) {
        syncInspectorModel(selId || models[0]?.id);
        const targetZ = (isMobile ? 4.4 : 3.8) * orbit.zoom;
        camera.position.lerp(new THREE.Vector3(0, 0.25, targetZ), 0.09);
        camera.lookAt(0, 0, 0);

        if (activeInspectorModel) {
          activeInspectorModel.rotation.y =
            (prefersReducedMotion ? 0 : t * 0.55) + orbit.rotY;
          activeInspectorModel.rotation.x = orbit.rotX * 0.6;
          activeInspectorModel.position.y = prefersReducedMotion ? 0 : Math.sin(t * 1.4) * 0.08;
        }
      } else {
        const baseZ = (isMobile ? 9.8 : 8.2) * orbit.zoom;
        camera.position.lerp(new THREE.Vector3(0, 1.35, baseZ), 0.08);
        camera.lookAt(0, 0, 0);

        constellationGroup.rotation.y =
          (prefersReducedMotion ? 0 : t * 0.08) + orbit.rotY;
        constellationGroup.rotation.x = orbit.rotX;

        if (!prefersReducedMotion) {
          centralCore.rotation.y = -t * 0.45;
          coreWire.rotation.y = t * 0.25;
        }

        techMeshes.forEach((m) => {
          const matchesCluster = cluster === 'all' || m.userData.cluster === cluster;
          const isSelected = m.userData.techId === selId;
          const targetScale = isSelected ? 1.38 : matchesCluster ? 1.0 : 0.45;
          m.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);

          if (!prefersReducedMotion) {
            m.rotation.y = t * 0.5 + m.userData.phase;
            m.position.y =
              m.userData.basePos.y + Math.sin(t * 1.35 + m.userData.phase) * 0.14;
          }
        });

        connectionLines.forEach((line) => {
          const matches = cluster === 'all' || line.userData.cluster === cluster;
          const isSel = line.userData.techId === selId;
          line.material.opacity = isSel ? 0.85 : matches ? 0.26 : 0.06;
        });
      }

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      window.cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener('resize', onResize);
      host.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);

      disposeObject3D(constellationGroup);
      disposeObject3D(inspectorGroup);
      renderer.dispose();
    };
  }, [fallback, models]);

  if (fallback) {
    return (
      <div
        style={{
          height: '100%',
          display: 'grid',
          placeItems: 'center',
          padding: '2rem',
          color: 'var(--text-secondary)',
          textAlign: 'center',
        }}
      >
        <p className="font-mono" style={{ fontSize: '0.84rem' }}>
          Interactive 3D Technology Constellation requires WebGL — select any technology below to inspect its verified profile details.
        </p>
      </div>
    );
  }

  return (
    <div
      ref={hostRef}
      style={{ width: '100%', height: '100%', cursor: 'grab', touchAction: 'pan-y' }}
      role="img"
      aria-label="Interactive 3D Technology Constellation and Individual 3D Model Gallery"
    />
  );
}
