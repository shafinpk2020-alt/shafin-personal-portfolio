import * as THREE from 'three';
import { isReduced } from '../lib/motion';

/**
 * One WebGL renderer for the whole page.
 *
 * Every 3D section registers a "view". Views that are on screen are rendered in
 * turn by the shared renderer and copied into their own 2D canvas. Browsers cap
 * the number of live WebGL contexts and each one costs memory and start-up time,
 * so this keeps ten scenes as cheap as one, and lets them share shaders,
 * reflections and textures.
 */

let webglSupport = null;
export function supportsWebGL() {
  if (webglSupport !== null) return webglSupport;
  try {
    const c = document.createElement('canvas');
    const gl = c.getContext('webgl2');
    webglSupport = Boolean(gl);
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
  } catch {
    webglSupport = false;
  }
  return webglSupport;
}

const views = new Set();
const lostListeners = new Set();
let renderer = null;
let envTexture = null;
let raf = 0;
let last = 0;
let quality = 1;
let slowFrames = 0;
let fastFrames = 0;
let frame = 0;
let bufferW = 0;
let bufferH = 0;

export function onContextLost(fn) {
  lostListeners.add(fn);
  return () => lostListeners.delete(fn);
}

/** A small virtual photo studio: obsidian room, softboxes, emerald and cyan rims. */
function buildStudio() {
  const s = new THREE.Scene();
  const panel = (color, intensity, w, h, pos) => {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({
        color: new THREE.Color(color).multiplyScalar(intensity),
        side: THREE.DoubleSide,
      })
    );
    m.position.set(...pos);
    m.lookAt(0, 0, 0);
    s.add(m);
  };
  const room = new THREE.Mesh(
    new THREE.SphereGeometry(40, 32, 16),
    new THREE.ShaderMaterial({
      side: THREE.BackSide,
      vertexShader: 'varying vec3 p; void main(){ p=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
      fragmentShader:
        'varying vec3 p; void main(){ float y=normalize(p).y; vec3 lo=vec3(.004,.008,.012); vec3 mid=vec3(.018,.05,.06); vec3 hi=vec3(.09,.17,.19); vec3 c= y<0. ? mix(mid,lo,-y) : mix(mid,hi,y); gl_FragColor=vec4(c,1.); }',
    })
  );
  s.add(room);
  panel('#ffffff', 11, 12, 4, [0, 13, 5]);
  panel('#e6f5ef', 6, 4, 11, [-13, 4, 7]);
  panel('#16c48a', 5.5, 3, 14, [14, 2, 2]);
  panel('#2bb6a6', 2, 13, 1.4, [3, -6, 13]);
  panel('#22d3ee', 5, 2.4, 12, [-12, 0, -9]);
  panel('#14b88a', 3.5, 8, 2, [9, -7, -8]);
  panel('#ffffff', 5, 18, 0.7, [0, 4.5, 15]);
  return s;
}

function ensureRenderer() {
  if (renderer) return renderer;
  renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance',
  });
  renderer.setPixelRatio(1);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;
  renderer.setClearColor(0x000000, 0);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const studio = buildStudio();
  envTexture = pmrem.fromScene(studio, 0.02).texture;
  studio.traverse((o) => {
    o.geometry?.dispose();
    o.material?.dispose();
  });
  pmrem.dispose();

  renderer.domElement.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    cancelAnimationFrame(raf);
    raf = 0;
    webglSupport = false;
    lostListeners.forEach((fn) => fn());
  });
  return renderer;
}

function growBuffer(w, h) {
  if (w <= bufferW && h <= bufferH) return;
  bufferW = Math.max(bufferW, w);
  bufferH = Math.max(bufferH, h);
  renderer.setSize(bufferW, bufferH, false);
}

function measure(view) {
  const w = view.host.clientWidth;
  const h = view.host.clientHeight;
  if (!w || !h) return false;
  const cap = window.innerWidth < 768 ? 1.6 : 1.5;
  const dpr = Math.max(0.6, Math.min(window.devicePixelRatio || 1, cap) * quality);
  const pw = Math.round(w * dpr);
  const ph = Math.round(h * dpr);
  if (view.canvas.width !== pw || view.canvas.height !== ph) {
    view.canvas.width = pw;
    view.canvas.height = ph;
  }
  const { ctx } = view;
  if (ctx.width !== w || ctx.height !== h) {
    ctx.width = w;
    ctx.height = h;
    ctx.isMobile = w < 700;
    const cam = view.scene.camera;
    cam.aspect = w / h;
    // Slide the picture left to leave room for an HTML panel on wide layouts.
    if (view.scene.shift) {
      if (w >= 900) cam.setViewOffset(w, h, view.scene.shift * w, 0, w, h);
      else cam.clearViewOffset();
    }
    view.scene.resize?.(w, h);
    cam.updateProjectionMatrix();
  }
  return true;
}

function drawView(view, t, dt) {
  if (!measure(view)) return;
  const { ctx, scene: s, canvas } = view;
  const rect = view.host.getBoundingClientRect();
  const vh = window.innerHeight;
  view.onScreen = (Math.min(rect.bottom, vh) - Math.max(rect.top, 0)) / Math.min(rect.height, vh);
  ctx.enter = THREE.MathUtils.clamp((vh - rect.top) / (vh + rect.height), 0, 1);
  ctx.exit = THREE.MathUtils.clamp(-rect.top / Math.max(rect.height, 1), 0, 1);
  const k = ctx.reduced ? 1 : 1 - Math.exp(-6 * dt);
  ctx.pointer.x += (ctx.pointer.tx - ctx.pointer.x) * k;
  ctx.pointer.y += (ctx.pointer.ty - ctx.pointer.y) * k;

  s.update?.(ctx.reduced ? view.frozenTime : Math.max(0, t - view.start), dt, ctx);

  growBuffer(canvas.width, canvas.height);
  renderer.setViewport(0, 0, canvas.width, canvas.height);
  renderer.setScissor(0, 0, canvas.width, canvas.height);
  renderer.setScissorTest(true);
  // Shadows move slowly enough that refreshing them every other draw is invisible.
  view.draws = (view.draws || 0) + 1;
  renderer.shadowMap.needsUpdate = ctx.reduced || view.draws < 4 || view.draws % 2 === 0;
  renderer.render(s.scene, s.camera);

  const g = view.ctx2d;
  g.globalCompositeOperation = 'copy';
  g.drawImage(
    renderer.domElement,
    0,
    bufferH - canvas.height,
    canvas.width,
    canvas.height,
    0,
    0,
    canvas.width,
    canvas.height
  );
  if (!view.shown) {
    view.shown = true;
    view.onReady?.();
  }
}

/** Trade resolution for smoothness on slower GPUs, and claw it back if idle. */
function adapt(dtMs) {
  if (dtMs > 200) return;
  if (dtMs > 23) {
    slowFrames += 1;
    fastFrames = 0;
  } else {
    slowFrames = Math.max(0, slowFrames - 0.5);
    fastFrames += 1;
  }
  if (slowFrames > 40 && quality > 0.5) {
    quality = Math.max(0.5, quality - 0.13);
    slowFrames = 0;
  } else if (fastFrames > 1200 && quality < 1) {
    quality = Math.min(1, quality + 0.07);
    fastFrames = 0;
  }
}

// High-refresh screens would otherwise draw twice as often for no visible gain.
const MIN_FRAME = 9.5;

function loop(now) {
  raf = requestAnimationFrame(loop);
  const dtMs = now - last;
  if (dtMs < MIN_FRAME) return;
  last = now;
  if (document.hidden) return;
  const dt = Math.min(dtMs / 1000, 0.05);
  let drew = false;
  let visible = 0;
  frame += 1;
  // While a dialog is open only the scene inside it is drawn.
  const modal = document.body.dataset.modal === 'open';
  const active = (v) => v.ready && v.visible && (!modal || v.inModal);
  views.forEach((v) => {
    if (active(v)) visible += 1;
  });
  views.forEach((v) => {
    if (!active(v)) return;
    if (v.ctx.reduced && !v.dirty) return;
    // A scene mostly scrolled away runs at half rate beside the one in focus.
    const half = visible > 1 && v.shown && v.onScreen < 0.6;
    if (half && !v.ctx.reduced && frame % 2) return;
    v.dirty = false;
    drew = true;
    drawView(v, now / 1000, half ? dt * 2 : dt);
  });
  if (drew) adapt(dtMs);
}

export const engineStats = () => ({ quality, views: views.size, info: renderer?.info });

/**
 * @param host    element the canvas fills
 * @param setup   (ctx) => { scene, camera, update, resize, click, hover, dispose }
 * @param options { props, eventTarget, onReady }
 */
export function createView(host, setup, { props = {}, eventTarget = host, onReady, onError } = {}) {
  const gl = ensureRenderer();
  const canvas = document.createElement('canvas');
  canvas.className = 'scene-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  host.appendChild(canvas);

  const ctx = {
    host,
    renderer: gl,
    env: envTexture,
    width: host.clientWidth,
    height: host.clientHeight,
    isMobile: host.clientWidth < 700,
    reduced: isReduced(),
    pointer: { x: 0, y: 0, tx: 0, ty: 0, inside: false },
    drag: { active: false, dx: 0, dy: 0, moved: 0 },
    enter: 0,
    exit: 0,
    props,
  };

  const view = {
    host,
    canvas,
    ctx,
    ctx2d: canvas.getContext('2d'),
    ready: false,
    visible: false,
    inModal: Boolean(host.closest('.modal-panel')),
    dirty: true,
    shown: false,
    start: performance.now() / 1000,
    frozenTime: 8,
    onReady,
    scene: null,
  };
  const invalidate = () => {
    view.dirty = true;
  };
  ctx.invalidate = invalidate;

  let disposed = false;
  let io;
  const cleanups = [];

  const init = async () => {
    const built = await setup(ctx);
    if (disposed) {
      built.dispose?.();
      disposeTree(built.scene);
      return;
    }
    view.scene = built;
    built.scene.environment ??= envTexture;
    ctx.width = 0;
    measure(view);
    // Compile off the main path so first paint of the section does not hitch.
    await gl.compileAsync(built.scene, built.camera).catch(() => {});
    if (disposed) return;
    view.start = performance.now() / 1000;
    view.ready = true;
    built.start?.(ctx);

    const ndc = (e) => {
      const r = host.getBoundingClientRect();
      return [
        ((e.clientX - r.left) / r.width) * 2 - 1,
        -(((e.clientY - r.top) / r.height) * 2 - 1),
      ];
    };
    const ray = new THREE.Raycaster();
    const pick = (e) => {
      if (!built.targets) return null;
      const [x, y] = ndc(e);
      ray.setFromCamera(new THREE.Vector2(x, y), built.camera);
      const hit = ray.intersectObjects(built.targets(), true)[0];
      let o = hit?.object;
      while (o && o.userData.pick === undefined) o = o.parent;
      return o ? o.userData.pick : null;
    };
    const move = (e) => {
      const [x, y] = ndc(e);
      ctx.pointer.tx = THREE.MathUtils.clamp(x, -1.2, 1.2);
      ctx.pointer.ty = THREE.MathUtils.clamp(y, -1.2, 1.2);
      ctx.pointer.inside = true;
      if (ctx.drag.active) {
        const dx = e.clientX - ctx.drag.x;
        const dy = e.clientY - ctx.drag.y;
        ctx.drag.x = e.clientX;
        ctx.drag.y = e.clientY;
        ctx.drag.moved += Math.abs(dx) + Math.abs(dy);
        built.drag?.(dx, dy, ctx);
      } else if (built.targets && e.pointerType === 'mouse') {
        const id = pick(e);
        built.hover?.(id, ctx);
        host.style.cursor = id !== null ? 'pointer' : built.drag ? 'grab' : '';
      }
      invalidate();
    };
    const down = (e) => {
      Object.assign(ctx.drag, { active: true, x: e.clientX, y: e.clientY, moved: 0 });
    };
    const up = () => {
      ctx.drag.active = false;
    };
    const click = (e) => {
      if (ctx.drag.moved > 8 || !built.click) return;
      const id = pick(e);
      if (id !== null) built.click(id, ctx);
      invalidate();
    };
    const leave = () => {
      Object.assign(ctx.pointer, { tx: 0, ty: 0, inside: false });
      built.hover?.(null, ctx);
      invalidate();
    };
    eventTarget.addEventListener('pointermove', move, { passive: true });
    eventTarget.addEventListener('pointerleave', leave);
    host.addEventListener('pointerdown', down);
    host.addEventListener('click', click);
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', up);
    window.addEventListener('resize', invalidate);
    cleanups.push(() => {
      eventTarget.removeEventListener('pointermove', move);
      eventTarget.removeEventListener('pointerleave', leave);
      host.removeEventListener('pointerdown', down);
      host.removeEventListener('click', click);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('pointercancel', up);
      window.removeEventListener('resize', invalidate);
    });
  };

  io = new IntersectionObserver(([entry]) => {
    view.visible = entry.isIntersecting;
    invalidate();
  });
  io.observe(host);
  views.add(view);
  if (!raf) {
    last = performance.now();
    raf = requestAnimationFrame(loop);
  }
  init().catch((err) => {
    console.error('3D scene failed to start', err);
    if (!disposed) onError?.();
  });

  return {
    setProps(next) {
      ctx.props = next;
      view.scene?.propsChanged?.(next, ctx);
      invalidate();
    },
    dispose() {
      disposed = true;
      io.disconnect();
      cleanups.forEach((fn) => fn());
      views.delete(view);
      if (!views.size) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
      view.scene?.dispose?.();
      if (view.scene) disposeTree(view.scene.scene);
      canvas.remove();
    },
  };
}

export function disposeTree(root) {
  root.traverse((o) => {
    if (o.isInstancedMesh) o.dispose();
    o.geometry?.dispose();
    const mats = Array.isArray(o.material) ? o.material : o.material ? [o.material] : [];
    mats.forEach((m) => {
      ['map', 'emissiveMap', 'alphaMap'].forEach((k) => m[k]?.dispose());
      m.dispose();
    });
    if (o.isLight) o.shadow?.map?.dispose();
  });
}
