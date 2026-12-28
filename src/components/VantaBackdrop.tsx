import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface VantaBackdropProps {
  className?: string;
}

export const VantaBackdrop: React.FC<VantaBackdropProps> = ({ className = '' }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let vantaEffect: { destroy?: () => void } | null = null;
    let cancelled = false;

    async function initVanta() {
      const el = containerRef.current;
      if (!el) return;
      try {
        (window as unknown as { THREE?: typeof THREE }).THREE = THREE;
        const mod = await import('vanta/dist/vanta.net.min');
        const VANTA_NET = mod.default || mod;
        if (cancelled || !el || typeof VANTA_NET !== 'function') return;

        vantaEffect = VANTA_NET({
          el,
          THREE,
          mouseControls: true,
          touchControls: true,
          gyroControls: false,
          minHeight: 200.0,
          minWidth: 200.0,
          scale: 1.0,
          scaleMobile: 1.0,
          color: 0x22d3ee,
          backgroundColor: 0x060913,
          points: 10.0,
          maxDistance: 22.0,
          spacing: 16.0,
          showDots: true,
        });
      } catch {
        // Graceful fallback if WebGL is unavailable
      }
    }

    initVanta();

    return () => {
      cancelled = true;
      if (vantaEffect && typeof vantaEffect.destroy === 'function') {
        vantaEffect.destroy();
      }
    };
  }, []);

  return <div ref={containerRef} className={`pointer-events-none ${className}`} aria-hidden="true" />;
};
