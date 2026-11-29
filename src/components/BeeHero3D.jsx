import React, { useEffect, useRef } from 'react';
import { createBeeScene } from '../data/bee3d';

import puzzle from '../assets/Icon/puzzel.jpg';
import book from '../assets/Icon/Book.jpg';
import code from '../assets/Icon/programming.jpg';
import robot from '../assets/Icon/robtics.jpg';
import brain from '../assets/Icon/Main.jpg';
import ict from '../assets/Icon/Ict.jpg';
import home from '../assets/Icon/smartHome.jpg';

const icons = [
  { url: puzzle, color: '#F5BD35' },
  { url: book, color: '#4389D8' },
  { url: code, color: '#7957C8' },
  { url: robot, color: '#16A6A0' },
  { url: brain, color: '#5966C9' },
  { url: ict, color: '#39966B' },
  { url: home, color: '#F47B35' },
];

export default function BeeHero3D({ className = '' }) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const w = wrap.clientWidth || 640;
    const h = wrap.clientHeight || 560;
    const scene = createBeeScene(canvas, { icons, width: w, height: h, interactive: true });
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let alive = true;
    scene.ready.then(() => {
      if (!alive) return;
      if (reduce) scene.render(1.5);
      else scene.start();
    });

    const ro = new ResizeObserver(() => scene.resize(wrap.clientWidth, wrap.clientHeight));
    ro.observe(wrap);

    return () => {
      alive = false;
      ro.disconnect();
      scene.dispose();
    };
  }, []);

  return (
    <div ref={wrapRef} className={`relative w-full h-[420px] md:h-[560px] ${className}`}>
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
    </div>
  );
}