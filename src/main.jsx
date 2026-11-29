import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './index.css';
import App from './App.jsx';
import { ThemeProvider } from './context/ThemeContext';
import { LanguageProvider } from './context/LanguageContext';

const beeModules = import.meta.glob('./assets/iconbee*', {
  eager: true,
  import: 'default',
});
const beeIcon = Object.values(beeModules)[0] || '';

function setFavicon(url) {
  if (!url) return;
  let link = document.querySelector("link[rel~='icon']");
  if (!link) {
    link = document.createElement('link');
    link.rel = 'icon';
    document.head.appendChild(link);
  }
  link.type = 'image/png';
  link.href = url;
}

function setBeeCursor(url) {
  if (!url) return;
  const img = new Image();
  img.onload = () => {
    const size = 48;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, size, size);
    ctx.drawImage(img, 2, 2, size - 4, size - 4);

    const cursorUrl = canvas.toDataURL('image/png');
    const styleId = 'bee-global-cursor-style';
    let styleEl = document.getElementById(styleId);

    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = styleId;
      document.head.appendChild(styleEl);
    }

    styleEl.textContent = `
      html,
      body,
      a,
      button,
      [role="button"],
      label,
      summary,
      .cursor-pointer {
        cursor: url("${cursorUrl}") 24 24, auto !important;
      }
    `;
  };
  img.src = url;
}

// تأثير الزنة: نقط كتير بأحجام متغيرة تتحرك ورا الماوس بانسيابية
function initSmoothBuzzTrail() {
  if (typeof window === 'undefined') return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }

  const canvasId = 'bee-buzz-trail-canvas';
  let canvas = document.getElementById(canvasId);
  if (!canvas) {
    canvas = document.createElement('canvas');
    canvas.id = canvasId;
    canvas.style.position = 'fixed';
    canvas.style.inset = '0';
    canvas.style.width = '100vw';
    canvas.style.height = '100vh';
    canvas.style.pointerEvents = 'none';
    canvas.style.zIndex = '99999';
    document.body.appendChild(canvas);
  }

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  window.addEventListener('resize', resize);

  const dots = [];
  const palette = ['#F5BD35', '#FFD86B', '#E5A417', '#FFF0B8', '#596683'];
  let lastSpawnX = null;
  let lastSpawnY = null;
  let smoothX = null;
  let smoothY = null;

  const spawnBuzzDots = (x, y, speed = 1) => {
    const count = Math.min(7, Math.max(3, Math.round(3 + speed * 0.12)));
    for (let i = 0; i < count; i++) {
      const baseRadius = 1.6 + Math.random() * 4.8; // أحجام مختلفة للنقط
      const spreadAngle = Math.random() * Math.PI * 2;
      const spreadDist = 3 + Math.random() * 14;
      dots.push({
        x: x + Math.cos(spreadAngle) * spreadDist,
        y: y + Math.sin(spreadAngle) * spreadDist,
        vx: (Math.random() - 0.5) * 1.4,
        vy: (Math.random() - 0.5) * 1.4 - 0.35,
        radius: baseRadius,
        pulsePhase: Math.random() * Math.PI * 2,
        pulseSpeed: 0.08 + Math.random() * 0.12,
        life: 1,
        decay: 0.018 + Math.random() * 0.022,
        color: palette[Math.floor(Math.random() * palette.length)],
      });
    }
    if (dots.length > 180) {
      dots.splice(0, dots.length - 180);
    }
  };

  const onPointerMove = (e) => {
    const x = e.clientX;
    const y = e.clientY;

    if (smoothX === null || smoothY === null) {
      smoothX = x;
      smoothY = y;
      lastSpawnX = x;
      lastSpawnY = y;
      spawnBuzzDots(x, y, 2);
      return;
    }

    // متابعة انسيابية خلف المؤشر
    smoothX += (x - smoothX) * 0.45;
    smoothY += (y - smoothY) * 0.45;

    const dx = smoothX - lastSpawnX;
    const dy = smoothY - lastSpawnY;
    const dist = Math.hypot(dx, dy);

    if (dist >= 6) {
      spawnBuzzDots(smoothX, smoothY, dist);
      lastSpawnX = smoothX;
      lastSpawnY = smoothY;
    }
  };

  window.addEventListener('pointermove', onPointerMove, { passive: true });

  const render = () => {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    for (let i = dots.length - 1; i >= 0; i--) {
      const d = dots[i];
      d.pulsePhase += d.pulseSpeed;
      d.x += d.vx + Math.sin(d.pulsePhase) * 0.45;
      d.y += d.vy + Math.cos(d.pulsePhase * 1.2) * 0.45;
      d.vx *= 0.95;
      d.vy *= 0.95;
      d.life -= d.decay;

      if (d.life <= 0) {
        dots.splice(i, 1);
        continue;
      }

      // تغير حجم كل نقطة بشكل ديناميكي وانسيابي
      const sizeWave = 0.65 + 0.55 * Math.sin(d.pulsePhase);
      const currentRadius = Math.max(0.6, d.radius * sizeWave * d.life);

      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(0.9, d.life * 0.85));
      ctx.fillStyle = d.color;
      ctx.beginPath();
      ctx.arc(d.x, d.y, currentRadius, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    requestAnimationFrame(render);
  };

  requestAnimationFrame(render);
}

setFavicon(beeIcon);
setBeeCursor(beeIcon);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <ThemeProvider>
        <LanguageProvider>
          <App />
        </LanguageProvider>
      </ThemeProvider>
    </BrowserRouter>
  </StrictMode>
);

initSmoothBuzzTrail();