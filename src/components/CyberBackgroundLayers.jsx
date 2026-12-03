import React, { useEffect, useRef } from 'react';

const MATRIX_GLYPHS = '01ABCDEF#$%<>/{}[]SEC';

export default function CyberBackgroundLayers({ theme }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (theme !== 'dark') return undefined;
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const isLowPower =
      (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2) ||
      window.innerWidth < 640;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let columns = 0;
    let drops = [];
    const fontSize = isLowPower ? 18 : 15;

    const initGrid = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
      const step = isLowPower ? 38 : 26;
      columns = Math.max(8, Math.floor(width / step));
      drops = Array.from({ length: columns }, () => Math.floor(Math.random() * -35));
    };

    initGrid();
    window.addEventListener('resize', initGrid);

    let rafId = 0;
    let lastTick = 0;
    const intervalMs = isLowPower ? 95 : 62;

    const draw = (now) => {
      rafId = window.requestAnimationFrame(draw);
      if (document.hidden || now - lastTick < intervalMs) return;
      lastTick = now;

      ctx.fillStyle = 'rgba(3, 7, 5, 0.14)';
      ctx.fillRect(0, 0, width, height);

      ctx.font = `${fontSize}px "JetBrains Mono", monospace`;
      const step = isLowPower ? 38 : 26;

      for (let i = 0; i < columns; i += 1) {
        const char = MATRIX_GLYPHS[Math.floor(Math.random() * MATRIX_GLYPHS.length)];
        const x = i * step;
        const y = drops[i] * fontSize;

        if (y > 0) {
          ctx.fillStyle = Math.random() > 0.9 ? 'rgba(163, 255, 18, 0.55)' : 'rgba(0, 255, 136, 0.24)';
          ctx.fillText(char, x, y);
        }

        if (y > height && Math.random() > 0.972) {
          drops[i] = 0;
        } else {
          drops[i] += 1;
        }
      }
    };

    rafId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', initGrid);
    };
  }, [theme]);

  if (theme !== 'dark') return null;

  return (
    <div className="cyber-bg-layers" aria-hidden="true">
      {/* Layer 2: Subtle Emerald Matrix Code Rain */}
      <canvas
        ref={canvasRef}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          opacity: 0.26,
        }}
      />

      {/* Layer 3: Fine Cyber Grid + Radial Emerald Illumination */}
      <div className="cyber-circuit-overlay" />

      {/* Layer 5: Subtle Digital Circuit Traces */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          opacity: 0.14,
        }}
      >
        <path
          d="M0 180 H260 L310 230 H620 M1440 240 H1120 L1060 300 H820 M0 680 H340 L400 620 H710 M1440 720 H1080 L1020 660 H780"
          fill="none"
          stroke="#00FF88"
          strokeWidth="1"
          strokeDasharray="6 10"
        />
        <circle cx="620" cy="230" r="3.5" fill="#00FF88" />
        <circle cx="820" cy="300" r="3.5" fill="#00C978" />
        <circle cx="710" cy="620" r="3.5" fill="#A3FF12" />
        <circle cx="780" cy="660" r="3.5" fill="#00FF88" />
      </svg>
    </div>
  );
}
