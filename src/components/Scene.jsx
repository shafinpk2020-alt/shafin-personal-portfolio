import React, { useEffect, useRef, useState } from 'react';
import { useMotionMode } from '../lib/motion';

const hasWebGL2 = typeof window !== 'undefined' && 'WebGL2RenderingContext' in window;

/**
 * Mounts a 3D scene when it is about to scroll into view.
 *
 * `load` is a dynamic import, so neither Three.js nor the scene code is fetched
 * until needed. If WebGL is missing or the context is lost, `fallback` shows
 * instead; every scene also has regular HTML controls beside it.
 */
export default function Scene(props) {
  // Scenes read the motion preference when they are built, so a change rebuilds them.
  return <SceneHost key={useMotionMode()} {...props} />;
}

function SceneHost({ load, props, className = '', label, fallback = null, eventTarget, eager = false, onReady, onFail }) {
  const hostRef = useRef(null);
  const viewRef = useRef(null);
  const propsRef = useRef(props);
  const readyRef = useRef(onReady);
  const failRef = useRef(onFail);
  const [state, setState] = useState(hasWebGL2 ? 'idle' : 'failed');
  propsRef.current = props;
  readyRef.current = onReady;
  failRef.current = onFail;

  useEffect(() => {
    if (!hasWebGL2) return undefined;
    const host = hostRef.current;
    let cancelled = false;
    let offLost;

    const mount = async () => {
      try {
        const [engine, mod] = await Promise.all([import('../three/engine'), load()]);
        if (cancelled) return;
        if (!engine.supportsWebGL()) throw new Error('WebGL unavailable');
        offLost = engine.onContextLost(() => setState('failed'));
        viewRef.current = engine.createView(host, mod.default, {
          props: propsRef.current,
          eventTarget: eventTarget?.current || host,
          onReady: () => {
            setState('ready');
            readyRef.current?.();
          },
          onError: () => setState('failed'),
        });
      } catch {
        if (!cancelled) setState('failed');
      }
    };

    let io;
    if (eager) {
      mount();
    } else {
      io = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;
          io.disconnect();
          mount();
        },
        { rootMargin: '700px 0px' }
      );
      io.observe(host);
    }
    return () => {
      cancelled = true;
      io?.disconnect();
      offLost?.();
      viewRef.current?.dispose();
      viewRef.current = null;
    };
    // The scene is created once; later prop changes go through setProps below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (state === 'failed') failRef.current?.();
  }, [state]);

  useEffect(() => {
    viewRef.current?.setProps(props);
  }, [props]);

  return (
    <div ref={hostRef} className={`scene scene-${state} ${className}`} role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      {state === 'failed' && fallback}
    </div>
  );
}
