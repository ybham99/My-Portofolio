import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  VolumeX,
  Sparkles,
  Radio,
  Code2,
  Terminal,
  Globe,
} from 'lucide-react';
import { PROFILE_DATA } from '../data/portfolioData';

interface WelcomeOverlayProps {
  isOpen: boolean;
  onEnterWithSound: () => void;
  onEnterMuted: () => void;
}

interface SnowFlake {
  id: number;
  left: number;
  size: number;
  duration: number;
  delay: number;
  drift: number;
  opacity: number;
  kind: 'dot' | 'bokeh' | 'crystal';
}

interface WipeSnowParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  decay: number;
  wobble: number;
}

interface BlizzardParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  curve: number;
  size: number;
  baseAlpha: number;
  kind: 'dot' | 'clump' | 'streak';
  phase: number;
  freq: number;
  spawnDelay: number;
}

const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/#*';
const GRID_COLS = 16;
const GRID_ROWS = 12;

const generateSnowFlakes = (count: number, insideAvatar = false): SnowFlake[] =>
  Array.from({ length: count }, (_, i) => {
    const kind: SnowFlake['kind'] = insideAvatar
      ? i % 3 === 0
        ? 'bokeh'
        : 'dot'
      : i % 5 === 0
      ? 'crystal'
      : i % 2 === 0
      ? 'bokeh'
      : 'dot';

    const size =
      kind === 'crystal'
        ? 13 + (i % 4) * 2
        : kind === 'bokeh'
        ? insideAvatar
          ? 5 + (i % 3)
          : 6 + (i % 5)
        : insideAvatar
        ? 2.5 + (i % 2)
        : 2.5 + (i % 3);

    return {
      id: i,
      left: (i * 37 + (insideAvatar ? 13 : 19)) % 100,
      size,
      duration: insideAvatar ? 3.2 + (i % 3) * 0.7 : 6.2 + (i % 6) * 1.3,
      delay: -((i % 8) * 0.85),
      drift: i % 2 === 0 ? 16 : -16,
      opacity:
        kind === 'bokeh'
          ? 0.48 + (i % 4) * 0.12
          : insideAvatar
          ? 0.7 + (i % 3) * 0.08
          : 0.46 + (i % 4) * 0.13,
      kind,
    };
  });

const drawFrostCrystal = (
  ctx: CanvasRenderingContext2D,
  startX: number,
  startY: number,
  angle: number,
  length: number,
  depth: number
) => {
  if (depth <= 0 || length < 6) return;

  const endX = startX + Math.cos(angle) * length;
  const endY = startY + Math.sin(angle) * length;

  ctx.beginPath();
  ctx.moveTo(startX, startY);
  ctx.lineTo(endX, endY);
  ctx.lineWidth = Math.max(0.6, depth * 0.45);
  ctx.strokeStyle = `rgba(255, 255, 255, ${0.18 + depth * 0.06})`;
  ctx.stroke();

  const branches = 3;
  for (let i = 1; i <= branches; i++) {
    const t = i / (branches + 0.5);
    const bx = startX + (endX - startX) * t;
    const by = startY + (endY - startY) * t;
    const subLen = length * (0.46 - t * 0.12);

    drawFrostCrystal(ctx, bx, by, angle - 0.58, subLen, depth - 1);
    drawFrostCrystal(ctx, bx, by, angle + 0.58, subLen, depth - 1);
  }
};

const createSoftBrush = (radius: number): HTMLCanvasElement => {
  const brush = document.createElement('canvas');
  brush.width = radius * 2;
  brush.height = radius * 2;
  const bCtx = brush.getContext('2d');
  if (bCtx) {
    const grad = bCtx.createRadialGradient(
      radius,
      radius,
      radius * 0.28,
      radius,
      radius,
      radius
    );
    grad.addColorStop(0, 'rgba(0, 0, 0, 1)');
    grad.addColorStop(0.68, 'rgba(0, 0, 0, 0.85)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    bCtx.fillStyle = grad;
    bCtx.fillRect(0, 0, radius * 2, radius * 2);
  }
  return brush;
};

// Pre-render sprite butiran & gumpalan salju untuk performa 60 FPS di mobile & desktop
const createSnowSprite = (isClump: boolean): HTMLCanvasElement => {
  const size = isClump ? 48 : 24;
  const half = size / 2;
  const sprite = document.createElement('canvas');
  sprite.width = size;
  sprite.height = size;
  const sCtx = sprite.getContext('2d');
  if (sCtx) {
    if (isClump) {
      // Bentuk gumpalan salju organik (seperti saat whiteout pecah)
      const blobs = [
        { x: half, y: half, r: half * 0.68 },
        { x: half * 0.65, y: half * 0.85, r: half * 0.45 },
        { x: half * 1.32, y: half * 1.12, r: half * 0.48 },
        { x: half * 0.92, y: half * 1.32, r: half * 0.42 },
      ];
      blobs.forEach((b) => {
        const g = sCtx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r);
        g.addColorStop(0, 'rgba(255, 255, 255, 0.98)');
        g.addColorStop(0.55, 'rgba(241, 245, 249, 0.75)');
        g.addColorStop(1, 'rgba(226, 232, 240, 0)');
        sCtx.fillStyle = g;
        sCtx.beginPath();
        sCtx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        sCtx.fill();
      });
    } else {
      const grad = sCtx.createRadialGradient(half, half, 0, half, half, half);
      grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
      grad.addColorStop(0.6, 'rgba(248, 250, 252, 0.88)');
      grad.addColorStop(1, 'rgba(224, 242, 254, 0)');
      sCtx.fillStyle = grad;
      sCtx.fillRect(0, 0, size, size);
    }
  }
  return sprite;
};

// Tekstur gelombang kabut salju berpola hembusan angin untuk fase whiteout
const createBlizzardVeilTexture = (): HTMLCanvasElement => {
  const w = 512;
  const h = 256;
  const tex = document.createElement('canvas');
  tex.width = w;
  tex.height = h;
  const tCtx = tex.getContext('2d');
  if (tCtx) {
    tCtx.fillStyle = '#f8fafc';
    tCtx.fillRect(0, 0, w, h);

    // Garis-garis sapuan angin horizontal-diagonal halus
    for (let i = 0; i < 95; i++) {
      const y = (i * 29) % h;
      const x = (i * 73) % w;
      const len = 140 + (i % 5) * 45;
      const thickness = 8 + (i % 4) * 6;
      const g = tCtx.createLinearGradient(x, y, x + len, y - 16);
      g.addColorStop(0, 'rgba(226, 232, 240, 0)');
      g.addColorStop(0.5, 'rgba(226, 232, 240, 0.42)');
      g.addColorStop(1, 'rgba(226, 232, 240, 0)');
      tCtx.fillStyle = g;
      tCtx.fillRect(x, y, len, thickness);
    }
  }
  return tex;
};

const drawAestheticFrostPrompt = (
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  isMobile: boolean
) => {
  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  const centerX = width / 2;
  const centerY = height / 2;

  const eyebrowY = centerY - (isMobile ? 54 : 56);
  ctx.font = `800 ${isMobile ? 15 : 22}px ui-monospace, SFMono-Regular, Menlo, monospace`;
  ctx.save();
  ctx.shadowColor = 'rgba(255, 255, 255, 0.9)';
  ctx.shadowBlur = 10;
  ctx.fillStyle = 'rgba(3, 105, 161, 0.92)';
  ctx.fillText('❄  M E R R Y   C H R I S T M A S  ❄', centerX, eyebrowY);
  ctx.restore();

  const fontSize = isMobile
    ? 23
    : Math.min(38, Math.max(26, Math.floor(width * 0.032)));
  ctx.font = `800 ${fontSize}px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`;

  const lines = isMobile
    ? ['Usap Layarnya untuk', 'membersihkan salju']
    : ['Usap Layarnya untuk membersihkan salju'];

  const lineHeight = fontSize * 1.32;
  const startY = lines.length > 1 ? centerY - lineHeight * 0.32 : centerY + 4;

  const spanWidth = Math.min(width * 0.84, 720);
  const textGrad = ctx.createLinearGradient(
    centerX - spanWidth / 2,
    centerY,
    centerX + spanWidth / 2,
    centerY
  );
  textGrad.addColorStop(0, '#0f172a');
  textGrad.addColorStop(0.32, '#1e3a8a');
  textGrad.addColorStop(0.55, '#0369a1');
  textGrad.addColorStop(1, '#0f172a');

  lines.forEach((line, idx) => {
    const y = startY + idx * lineHeight;

    ctx.save();
    ctx.shadowColor = 'rgba(255, 255, 255, 0.95)';
    ctx.shadowBlur = 12;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.fillText(line, centerX, y + 1.5);
    ctx.restore();

    ctx.fillStyle = textGrad;
    ctx.fillText(line, centerX, y);
  });

  const ornamentY =
    startY + (lines.length - 1) * lineHeight + (isMobile ? 30 : 36);
  const lineSpan = isMobile ? 74 : 120;

  const leftLineGrad = ctx.createLinearGradient(
    centerX - lineSpan - 16,
    ornamentY,
    centerX - 16,
    ornamentY
  );
  leftLineGrad.addColorStop(0, 'rgba(14, 116, 144, 0)');
  leftLineGrad.addColorStop(1, 'rgba(14, 116, 144, 0.55)');

  const rightLineGrad = ctx.createLinearGradient(
    centerX + 16,
    ornamentY,
    centerX + lineSpan + 16,
    ornamentY
  );
  rightLineGrad.addColorStop(0, 'rgba(14, 116, 144, 0.55)');
  rightLineGrad.addColorStop(1, 'rgba(14, 116, 144, 0)');

  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(centerX - lineSpan - 16, ornamentY);
  ctx.lineTo(centerX - 16, ornamentY);
  ctx.strokeStyle = leftLineGrad;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(centerX + 16, ornamentY);
  ctx.lineTo(centerX + lineSpan + 16, ornamentY);
  ctx.strokeStyle = rightLineGrad;
  ctx.stroke();

  ctx.fillStyle = 'rgba(2, 132, 199, 0.75)';
  ctx.beginPath();
  ctx.moveTo(centerX, ornamentY - 4);
  ctx.lineTo(centerX + 4, ornamentY);
  ctx.lineTo(centerX, ornamentY + 4);
  ctx.lineTo(centerX - 4, ornamentY);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
};

export const WelcomeOverlay: React.FC<WelcomeOverlayProps> = ({
  isOpen,
  onEnterWithSound,
  onEnterMuted,
}) => {
  const overlayRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const frostCanvasRef = useRef<HTMLCanvasElement>(null);
  const burstCanvasRef = useRef<HTMLCanvasElement>(null);
  const blizzardCanvasRef = useRef<HTMLCanvasElement>(null);
  const brushCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const burstParticlesRef = useRef<WipeSnowParticle[]>([]);
  const isPointerDownRef = useRef(false);

  const clearedGridRef = useRef<Uint8Array>(
    new Uint8Array(GRID_COLS * GRID_ROWS)
  );
  const clearedCountRef = useRef(0);

  const [progress, setProgress] = useState(0);
  const [badgeText, setBadgeText] = useState('INTERACTIVE PORTFOLIO');
  const [magnetOffset, setMagnetOffset] = useState({ x: 0, y: 0 });
  const [isHoveringCta, setIsHoveringCta] = useState(false);
  const [isShakingAvatar, setIsShakingAvatar] = useState(false);
  const [isFrosted, setIsFrosted] = useState(true);
  const [isExiting, setIsExiting] = useState(false);
  const [isWhiteoutReached, setIsWhiteoutReached] = useState(false);

  const ambientSnow = useMemo(() => generateSnowFlakes(32, false), []);
  const avatarSnow = useMemo(() => generateSnowFlakes(14, true), []);

  const handleShakeAvatar = () => {
    if (isShakingAvatar || isExiting) return;
    setIsShakingAvatar(true);
    window.setTimeout(() => setIsShakingAvatar(false), 1500);
  };

  // Transisi badai salju whiteout (seperti video referensi)
  const triggerSmoothExit = (callback: () => void) => {
    if (isExiting) return;
    setIsExiting(true);
    setIsFrosted(false);
    setMagnetOffset({ x: 0, y: 0 });
    burstParticlesRef.current = [];

    // Tepat di 1.15s saat layar tertutup 100% putih salju (whiteout),
    // sembunyikan layar pembuka & aktifkan halaman utama di baliknya
    window.setTimeout(() => {
      setIsWhiteoutReached(true);
      callback();
    }, 1150);
  };

  // 1. Simulasi preloader cepat (0% -> 100%)
  useEffect(() => {
    if (!isOpen) return;
    setProgress(0);
    setIsFrosted(true);
    setIsExiting(false);
    setIsWhiteoutReached(false);
    lastPointRef.current = null;
    burstParticlesRef.current = [];
    clearedGridRef.current.fill(0);
    clearedCountRef.current = 0;

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        const step = prev < 70 ? 8 : 5;
        return Math.min(100, prev + step);
      });
    }, 30);

    return () => clearInterval(interval);
  }, [isOpen]);

  // 2. Efek Scramble-Decode pada teks badge atas saat pertama muncul
  useEffect(() => {
    if (!isOpen) return;
    const target = 'INTERACTIVE PORTFOLIO';
    let iteration = 0;

    const timer = setInterval(() => {
      setBadgeText(
        target
          .split('')
          .map((char, idx) => {
            if (char === ' ') return ' ';
            if (idx < iteration) return target[idx];
            return SCRAMBLE_CHARS[
              Math.floor(Math.random() * SCRAMBLE_CHARS.length)
            ];
          })
          .join('')
      );

      iteration += 0.75;
      if (iteration >= target.length) {
        setBadgeText(target);
        clearInterval(timer);
      }
    }, 28);

    return () => clearInterval(timer);
  }, [isOpen]);

  // 3. Animasi partikel salju yang rontok saat layar diusap
  useEffect(() => {
    if (!isOpen || isExiting) return;
    const canvas = burstCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeBurstCanvas = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
    };

    resizeBurstCanvas();
    window.addEventListener('resize', resizeBurstCanvas);

    let animId = 0;
    const renderParticles = () => {
      const list = burstParticlesRef.current;
      if (list.length > 0) {
        const width = canvas.width;
        const height = canvas.height;
        ctx.clearRect(0, 0, width, height);

        for (let i = list.length - 1; i >= 0; i--) {
          const p = list[i];
          p.wobble += 0.08;
          p.x += p.vx + Math.sin(p.wobble) * 0.45;
          p.y += p.vy;
          p.vy = Math.min(p.vy + 0.06, 4.2);
          p.alpha -= p.decay;

          if (p.alpha <= 0 || p.y > height + 20) {
            list.splice(i, 1);
            continue;
          }

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 255, 255, ${p.alpha})`;
          ctx.fill();
        }
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }

      animId = requestAnimationFrame(renderParticles);
    };

    animId = requestAnimationFrame(renderParticles);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resizeBurstCanvas);
    };
  }, [isOpen, isExiting]);

  // 4. Animasi Transisi Badai Salju Whiteout 4-Fase (60 FPS & Mobile-Responsive)
  useEffect(() => {
    if (!isExiting) return;
    const canvas = blizzardCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = window.innerWidth;
    const height = window.innerHeight;
    const isMobile = width < 640;
    const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);

    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const dotSprite = createSnowSprite(false);
    const clumpSprite = createSnowSprite(true);
    const veilTexture = createBlizzardVeilTexture();

    const totalCount = isMobile ? 150 : 320;
    const speedScale = isMobile ? 0.68 : 1;

    // Buat partikel pusaran (70% dari kanan bawah menyapu ke kiri atas, 30% dari sisi kiri melengkung ke kanan)
    const particles: BlizzardParticle[] = Array.from(
      { length: totalCount },
      (_, i) => {
        const fromRight = i % 10 < 7;
        const kind: BlizzardParticle['kind'] =
          i % 4 === 0 ? 'streak' : i % 5 === 0 ? 'clump' : 'dot';

        const startX = fromRight
          ? width + 20 + Math.random() * (width * 0.45)
          : -20 - Math.random() * (width * 0.35);

        const startY = fromRight
          ? height * (0.35 + Math.random() * 0.65)
          : height * (0.1 + Math.random() * 0.7);

        return {
          x: startX,
          y: startY,
          vx: (fromRight
            ? -(13 + Math.random() * 14)
            : 10 + Math.random() * 11) * speedScale,
          vy: (fromRight
            ? -(4.5 + Math.random() * 6.5)
            : -2 + Math.random() * 5.5) * speedScale,
          curve: fromRight ? 0.14 + Math.random() * 0.12 : 0.08,
          size:
            kind === 'clump'
              ? (isMobile ? 16 : 24) + Math.random() * 22
              : kind === 'dot'
              ? (isMobile ? 4.5 : 6) + Math.random() * 6
              : (isMobile ? 18 : 26) + Math.random() * 20,
          baseAlpha: 0.7 + Math.random() * 0.3,
          kind,
          phase: Math.random() * Math.PI * 2,
          freq: 0.008 + Math.random() * 0.01,
          spawnDelay: (i / totalCount) * 650,
        };
      }
    );

    const startTime = performance.now();
    const totalDuration = 3250;
    let lastTime = startTime;
    let animId = 0;

    const renderBlizzard = (now: number) => {
      const elapsed = now - startTime;
      const dt = Math.min(2, (now - lastTime) / 16.667);
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      // --- FASE 2 & 3: Gelombang Whiteout Salju Menyapu Layar (850ms - 1750ms) ---
      if (elapsed >= 820 && elapsed <= 1850) {
        let veilAlpha = 0;
        let sweepOffsetX = 0;

        if (elapsed < 1120) {
          // Gelombang salju menyapu masuk dari kanan ke kiri hingga 100% putih
          const t = (elapsed - 820) / 300;
          const ease = 1 - Math.pow(1 - t, 3);
          veilAlpha = ease;
          sweepOffsetX = (1 - ease) * width * 0.45;
        } else if (elapsed <= 1320) {
          // Puncak whiteout penuh (100% putih salju bertekstur)
          veilAlpha = 1;
          sweepOffsetX = -((elapsed - 1120) / 200) * 60;
        } else {
          // Whiteout pecah & tersapu pergi ke kiri (1320ms - 1850ms)
          const t = (elapsed - 1320) / 530;
          const ease = Math.pow(t, 1.4);
          veilAlpha = Math.max(0, 1 - ease);
          sweepOffsetX = -60 - ease * width * 0.55;
        }

        if (veilAlpha > 0.01) {
          ctx.save();
          ctx.globalAlpha = veilAlpha;
          ctx.drawImage(
            veilTexture,
            sweepOffsetX - 80,
            -40,
            width + 240,
            height + 80
          );
          ctx.restore();
        }
      }

      // --- FASE 1, 3, 4: Pusaran Salju, Gumpalan Pasca-Whiteout & Sisa Butiran Tenang ---
      const isAfterWhiteout = elapsed > 1250;
      const fadeOutRatio =
        elapsed > 2200 ? Math.max(0, 1 - (elapsed - 2200) / 1050) : 1;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (elapsed < p.spawnDelay) continue;

        if (!isAfterWhiteout) {
          // Fase 1: Pusaran masuk cepat melengkung
          p.vy += p.curve * dt;
          p.x += p.vx * dt;
          p.y += p.vy * dt;

          // Daur ulang partikel yang keluar layar sebelum puncak whiteout
          if (p.x < -80 || p.x > width + 120 || p.y < -80) {
            p.x = width + 20 + Math.random() * 90;
            p.y = Math.random() * height;
            p.vx = -(15 + Math.random() * 14) * speedScale;
            p.vy = (-3 + Math.random() * 6) * speedScale;
          }
        } else {
          // Fase 3 & 4: Setelah whiteout pecah, melambat menjadi badai reda lalu salju tenang
          const slowFactor =
            elapsed < 1850
              ? 0.65
              : Math.max(0.14, 0.65 - ((elapsed - 1850) / 1400) * 0.51);

          const drift = Math.sin(elapsed * p.freq + p.phase) * 1.4;
          p.x += -Math.abs(p.vx) * slowFactor * dt;
          p.y += (Math.abs(p.vy) * 0.45 * slowFactor + drift * 0.35) * dt;

          // Wrap posisi partikel agar sisa salju tersebar merata di seluruh layar
          if (p.x < -50) p.x = width + 40;
          if (p.y > height + 50) p.y = -30;
          if (p.y < -50) p.y = height + 30;
        }

        // Di fase tenang (> 2100ms), tampilkan hanya sebagian butiran halus
        if (elapsed > 2100 && i % 3 !== 0) continue;

        const alpha = p.baseAlpha * fadeOutRatio;
        if (alpha <= 0.01) continue;

        if (p.kind === 'streak' && elapsed < 2250) {
          const streakScale = isAfterWhiteout ? 0.55 : 1;
          ctx.beginPath();
          ctx.strokeStyle = `rgba(255, 255, 255, ${alpha * 0.85})`;
          ctx.lineWidth = isMobile ? 1.5 : 2;
          ctx.lineCap = 'round';
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(
            p.x - p.vx * 1.45 * streakScale,
            p.y - p.vy * 1.45 * streakScale
          );
          ctx.stroke();
        } else {
          ctx.globalAlpha = alpha;
          // Gumpalan besar terlihat paling jelas saat whiteout baru pecah (1250ms - 2050ms)
          const useClump =
            p.kind === 'clump' && elapsed >= 1200 && elapsed <= 2100;
          const sprite = useClump ? clumpSprite : dotSprite;
          const renderSize = useClump ? p.size * 1.15 : p.size * 0.7;
          const half = renderSize / 2;
          ctx.drawImage(sprite, p.x - half, p.y - half, renderSize, renderSize);
        }
      }
      ctx.globalAlpha = 1;

      if (elapsed < totalDuration) {
        animId = requestAnimationFrame(renderBlizzard);
      } else {
        ctx.clearRect(0, 0, width, height);
      }
    };

    animId = requestAnimationFrame(renderBlizzard);
    return () => cancelAnimationFrame(animId);
  }, [isExiting]);

  // 5. Gambar lapisan kaca embun & salju tebal ("Wipe the glass")
  useEffect(() => {
    if (!isOpen || !isFrosted || isExiting) return;
    const canvas = frostCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const renderFrostLayer = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      const isMobile = width < 640;

      canvas.width = width;
      canvas.height = height;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      clearedGridRef.current.fill(0);
      clearedCountRef.current = 0;

      brushCanvasRef.current = createSoftBrush(isMobile ? 76 : 115);

      ctx.globalCompositeOperation = 'source-over';

      const grad = ctx.createRadialGradient(
        width * 0.5,
        height * 0.45,
        width * 0.08,
        width * 0.5,
        height * 0.5,
        Math.max(width, height) * 0.78
      );
      grad.addColorStop(0, 'rgba(218, 232, 248, 0.95)');
      grad.addColorStop(0.55, 'rgba(190, 212, 236, 0.96)');
      grad.addColorStop(1, 'rgba(164, 191, 222, 0.98)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      const scale = isMobile ? 0.65 : 1;
      const edgeCrystals = [
        { x: 0, y: height * 0.18, angle: 0.35, len: 150 * scale },
        { x: width * 0.22, y: 0, angle: 1.35, len: 145 * scale },
        { x: width * 0.74, y: 0, angle: 1.75, len: 155 * scale },
        { x: width, y: height * 0.24, angle: 2.75, len: 160 * scale },
        { x: 0, y: height * 0.78, angle: -0.42, len: 165 * scale },
        { x: width * 0.28, y: height, angle: -1.45, len: 150 * scale },
        { x: width * 0.78, y: height, angle: -1.72, len: 160 * scale },
        { x: width, y: height * 0.72, angle: -2.65, len: 155 * scale },
      ];
      edgeCrystals.forEach((c) => {
        drawFrostCrystal(ctx, c.x, c.y, c.angle, c.len, 3);
      });

      for (let i = 0; i < 200; i++) {
        const px = (i * 97) % width;
        const py = (i * 53) % height;
        const r = (i % 3) + 1;
        ctx.beginPath();
        ctx.arc(px, py, r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
        ctx.fill();
      }

      drawAestheticFrostPrompt(ctx, width, height, isMobile);
    };

    renderFrostLayer();
    window.addEventListener('resize', renderFrostLayer);
    return () => window.removeEventListener('resize', renderFrostLayer);
  }, [isOpen, isFrosted, isExiting]);

  // 6. Sapuan lebar super ringan (tanpa getImageData)
  const wipeFrostAt = (clientX: number, clientY: number, isStart = false) => {
    const canvas = frostCanvasRef.current;
    const brush = brushCanvasRef.current;
    if (!canvas || !brush || !isFrosted || isExiting) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;
    const radius = brush.width / 2;

    const prev =
      isStart || !lastPointRef.current
        ? { x: clientX, y: clientY }
        : lastPointRef.current;
    const dx = clientX - prev.x;
    const dy = clientY - prev.y;
    const dist = Math.hypot(dx, dy);
    const steps = Math.min(8, Math.max(1, Math.ceil(dist / 26)));

    ctx.globalCompositeOperation = 'destination-out';
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const ix = prev.x + dx * t;
      const iy = prev.y + dy * t;
      ctx.drawImage(brush, ix - radius, iy - radius);
    }

    lastPointRef.current = { x: clientX, y: clientY };

    const spawnCount = Math.min(8, 4 + Math.floor(dist / 16));
    for (let i = 0; i < spawnCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const spread = Math.random() * (radius * 0.72);
      burstParticlesRef.current.push({
        x: clientX + Math.cos(angle) * spread,
        y: clientY + Math.sin(angle) * spread,
        vx: (Math.random() - 0.5) * 3.0,
        vy: Math.random() * 1.5 - 0.5,
        size: 2 + Math.random() * 3.5,
        alpha: 0.78 + Math.random() * 0.22,
        decay: 0.01 + Math.random() * 0.008,
        wobble: Math.random() * Math.PI * 2,
      });
    }
    if (burstParticlesRef.current.length > 180) {
      burstParticlesRef.current.splice(
        0,
        burstParticlesRef.current.length - 180
      );
    }

    const cellW = width / GRID_COLS;
    const cellH = height / GRID_ROWS;
    const minCol = Math.max(0, Math.floor((clientX - radius * 0.75) / cellW));
    const maxCol = Math.min(
      GRID_COLS - 1,
      Math.floor((clientX + radius * 0.75) / cellW)
    );
    const minRow = Math.max(0, Math.floor((clientY - radius * 0.75) / cellH));
    const maxRow = Math.min(
      GRID_ROWS - 1,
      Math.floor((clientY + radius * 0.75) / cellH)
    );

    const grid = clearedGridRef.current;
    for (let r = minRow; r <= maxRow; r++) {
      const rowOffset = r * GRID_COLS;
      for (let c = minCol; c <= maxCol; c++) {
        const idx = rowOffset + c;
        if (grid[idx] === 0) {
          grid[idx] = 1;
          clearedCountRef.current += 1;
        }
      }
    }

    if (clearedCountRef.current / (GRID_COLS * GRID_ROWS) >= 0.44) {
      setIsFrosted(false);
    }
  };

  // 7. Pelacak posisi kursor HANYA pada perangkat dengan mouse (desktop)
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isExiting || !window.matchMedia('(pointer: fine)').matches) return;

    if (overlayRef.current) {
      const rect = overlayRef.current.getBoundingClientRect();
      overlayRef.current.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      overlayRef.current.style.setProperty('--my', `${e.clientY - rect.top}px`);
    }

    if (buttonRef.current && !isFrosted) {
      const btnRect = buttonRef.current.getBoundingClientRect();
      const centerX = btnRect.left + btnRect.width / 2;
      const centerY = btnRect.top + btnRect.height / 2;
      const distX = e.clientX - centerX;
      const distY = e.clientY - centerY;
      const distance = Math.hypot(distX, distY);

      if (distance < 130) {
        setMagnetOffset({ x: distX * 0.22, y: distY * 0.28 });
      } else if (magnetOffset.x !== 0 || magnetOffset.y !== 0) {
        setMagnetOffset({ x: 0, y: 0 });
      }
    }
  };

  return (
    <AnimatePresence>
      {(isOpen || isExiting) && (
        <motion.div
          ref={overlayRef}
          onMouseMove={handleMouseMove}
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: {
              duration: 2.15,
              ease: 'linear',
            },
          }}
          style={
            {
              '--mx': '50%',
              '--my': '50%',
            } as React.CSSProperties
          }
          className={`fixed inset-0 z-[100] flex min-h-dvh items-center justify-center overflow-hidden text-white select-none ${
            isExiting ? 'pointer-events-none' : ''
          }`}
        >
          {/* Keyframes GPU murni untuk salju latar belakang */}
          <style>{`
            @keyframes overlaySnowFall {
              0% {
                transform: translate3d(0, -8vh, 0) rotate(0deg);
              }
              50% {
                transform: translate3d(var(--snow-drift, 14px), 50vh, 0) rotate(180deg);
              }
              100% {
                transform: translate3d(0, 108vh, 0) rotate(360deg);
              }
            }
          `}</style>

          {/* ================= KONTEN LAYAR PEMBUKA (Menghilang tepat di balik puncak whiteout) ================= */}
          <motion.div
            animate={{ opacity: isWhiteoutReached ? 0 : 1 }}
            transition={{ duration: 0.12 }}
            className="absolute inset-0 flex items-center justify-center bg-[#060913]"
          >
            {/* Dekorasi Latar Belakang */}
            <div className="pointer-events-none absolute inset-0">
              <div
                className="absolute inset-0 opacity-25"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, rgba(148, 163, 184, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(148, 163, 184, 0.08) 1px, transparent 1px)',
                  backgroundSize: '48px 48px',
                  WebkitMaskImage:
                    'radial-gradient(circle at center, black 35%, transparent 85%)',
                  maskImage:
                    'radial-gradient(circle at center, black 35%, transparent 85%)',
                }}
              />

              <div
                className="absolute inset-0 hidden md:block"
                style={{
                  background:
                    'radial-gradient(560px circle at var(--mx) var(--my), rgba(56, 189, 248, 0.14), rgba(37, 99, 235, 0.06) 40%, transparent 75%)',
                }}
              />

              <div
                className="absolute -top-24 left-1/4 h-80 w-80 rounded-full opacity-60"
                style={{
                  background:
                    'radial-gradient(circle, rgba(37,99,235,0.28) 0%, transparent 70%)',
                }}
              />
              <div
                className="absolute -bottom-24 right-1/4 h-80 w-80 rounded-full opacity-60"
                style={{
                  background:
                    'radial-gradient(circle, rgba(6,182,212,0.24) 0%, transparent 70%)',
                }}
              />
            </div>

            {/* Hujan Salju Ambient */}
            {!isExiting && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 overflow-hidden"
              >
                {ambientSnow.map((flake) => (
                  <span
                    key={`snow-${flake.id}`}
                    style={
                      {
                        left: `${flake.left}%`,
                        width: flake.size,
                        height: flake.size,
                        opacity: flake.opacity,
                        '--snow-drift': `${flake.drift}px`,
                        animation: `overlaySnowFall ${flake.duration}s linear ${flake.delay}s infinite`,
                      } as React.CSSProperties
                    }
                    className="absolute top-0 flex items-center justify-center will-change-transform"
                  >
                    {flake.kind === 'crystal' ? (
                      <span className="text-[13px] leading-none text-sky-100/90 drop-shadow-[0_0_4px_rgba(186,230,253,0.75)]">
                        ❄
                      </span>
                    ) : flake.kind === 'bokeh' ? (
                      <span
                        style={{
                          background:
                            'radial-gradient(circle, rgba(255,255,255,0.95) 0%, rgba(186,230,253,0.45) 65%, transparent 100%)',
                        }}
                        className="block h-full w-full rounded-full"
                      />
                    ) : (
                      <span className="block h-full w-full rounded-full bg-white shadow-[0_0_6px_rgba(255,255,255,0.8)]" />
                    )}
                  </span>
                ))}
              </div>
            )}

            {/* Floating Spatial Badges (Desktop) */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={
                isExiting
                  ? { opacity: 0, transition: { duration: 0.45 } }
                  : { opacity: 1, y: [0, -8, 0] }
              }
              transition={{
                opacity: { delay: 0.45, duration: 0.6 },
                y: { duration: 4.5, repeat: Infinity, ease: 'easeInOut' },
              }}
              className="hidden md:flex items-center gap-2 absolute top-10 left-10 z-20 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 backdrop-blur-md text-[11px] font-medium text-slate-300"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Bandung, Indonesia • 2026</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={
                isExiting
                  ? { opacity: 0, transition: { duration: 0.45 } }
                  : { opacity: 1, y: [0, 8, 0] }
              }
              transition={{
                opacity: { delay: 0.55, duration: 0.6 },
                y: { duration: 5.2, repeat: Infinity, ease: 'easeInOut' },
              }}
              className="hidden md:flex items-center gap-2 absolute bottom-10 right-10 z-20 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 backdrop-blur-md text-[11px] font-medium text-sky-300"
            >
              <Radio className="w-3.5 h-3.5 text-sky-400 animate-pulse" />
              <span>Spatial Audio &amp; Scrollytelling Ready</span>
            </motion.div>

            {/* Konten Utama di Tengah */}
            <motion.div
              animate={
                isExiting
                  ? {
                      opacity: 0,
                      scale: 0.96,
                      transition: { duration: 0.85, ease: 'easeInOut' },
                    }
                  : { opacity: 1, scale: 1 }
              }
              className="relative z-10 flex flex-col items-center text-center px-5 py-4 max-w-3xl mx-auto will-change-transform"
            >
              {/* Foto Profil Besar dengan Efek Bola Salju & Ikon Orbit */}
              <motion.div
                initial={{ opacity: 0, scale: 0.85, y: -12 }}
                animate={
                  isShakingAvatar
                    ? {
                        opacity: 1,
                        scale: [1, 1.05, 1],
                        rotate: [0, -7, 7, -5, 5, 0],
                        y: 0,
                      }
                    : { opacity: 1, scale: 1, rotate: 0, y: 0 }
                }
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                onClick={handleShakeAvatar}
                title="Ketuk untuk menggoyangkan salju"
                className="relative mb-5 sm:mb-6 cursor-pointer group"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-3 sm:-inset-4 rounded-full border border-fuchsia-500/45 transition-transform duration-500 group-hover:scale-105"
                />

                <motion.div
                  aria-hidden="true"
                  animate={{ y: [0, -4, 0] }}
                  transition={{
                    duration: 3.4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="pointer-events-none absolute -right-2.5 sm:-right-3.5 top-3 sm:top-4 z-20 flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-xl border-2 border-[#080d1a] bg-cyan-400 text-[#080d1a] shadow-[3px_3px_0px_#ec4899]"
                >
                  <Code2 className="h-4 w-4 sm:h-5 sm:w-5 stroke-[2.4]" />
                </motion.div>

                <motion.div
                  aria-hidden="true"
                  animate={{ y: [0, 4, 0] }}
                  transition={{
                    duration: 3.9,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: 0.35,
                  }}
                  className="pointer-events-none absolute -right-3 sm:-right-4 bottom-6 sm:bottom-8 z-20 flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-xl border-2 border-[#080d1a] bg-pink-500 text-[#080d1a] shadow-[3px_3px_0px_#22d3ee]"
                >
                  <Terminal className="h-4 w-4 sm:h-5 sm:w-5 stroke-[2.4]" />
                </motion.div>

                <motion.div
                  aria-hidden="true"
                  animate={{ y: [0, -3.5, 0] }}
                  transition={{
                    duration: 3.6,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: 0.65,
                  }}
                  className="pointer-events-none absolute -left-2.5 sm:-left-3.5 bottom-4 sm:bottom-6 z-20 flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-xl border-2 border-[#080d1a] bg-emerald-400 text-[#080d1a] shadow-[3px_3px_0px_#ec4899]"
                >
                  <Globe className="h-4 w-4 sm:h-5 sm:w-5 stroke-[2.4]" />
                </motion.div>

                <div className="relative w-36 h-36 sm:w-44 sm:h-44 md:w-52 md:h-52 rounded-full overflow-hidden ring-2 ring-cyan-400/85 shadow-[0_0_36px_rgba(34,211,238,0.36)] bg-slate-900">
                  <img
                    src="/assets/hero/foto-welcome.webp"
                    alt={PROFILE_DATA.fullName}
                    className="w-full h-full object-cover object-center scale-105 transition-transform duration-500 group-hover:scale-110"
                  />

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        'radial-gradient(circle at 30% 25%, rgba(255,255,255,0.24) 0%, transparent 48%), radial-gradient(circle at 50% 50%, transparent 62%, rgba(14,165,233,0.32) 100%)',
                    }}
                  />

                  {!isExiting && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 overflow-hidden"
                    >
                      {avatarSnow.map((flake) => (
                        <motion.span
                          key={`avatar-snow-${flake.id}`}
                          animate={
                            isShakingAvatar
                              ? {
                                  y: ['0%', '105%', '15%', '95%'],
                                  x: [0, flake.drift * 1.4, -flake.drift * 1.4, 0],
                                }
                              : {
                                  y: ['-10%', '110%'],
                                  x: [0, flake.drift * 0.45, 0],
                                }
                          }
                          transition={{
                            repeat: Infinity,
                            duration: isShakingAvatar ? 0.75 : flake.duration,
                            delay: isShakingAvatar ? 0 : flake.delay,
                            ease: isShakingAvatar ? 'easeInOut' : 'linear',
                          }}
                          style={{
                            left: `${flake.left}%`,
                            width: flake.size,
                            height: flake.size,
                            opacity: flake.opacity,
                          }}
                          className="absolute top-0 rounded-full bg-white shadow-[0_0_6px_rgba(255,255,255,0.9)] will-change-transform"
                        />
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>

              {/* Pill Status dengan Efek Scramble */}
              <motion.div
                initial={{ opacity: 0, y: -14, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-400/30 shadow-[0_0_20px_rgba(59,130,246,0.2)] mb-3 sm:mb-4"
              >
                <Sparkles className="w-3 h-3 text-sky-400 shrink-0" />
                <span className="text-[10px] sm:text-[11px] font-extrabold tracking-[0.18em] sm:tracking-[0.22em] text-sky-300 font-mono">
                  {badgeText}
                </span>
              </motion.div>

              {/* Judul Utama */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: 0.14,
                  duration: 0.65,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="text-2xl sm:text-4xl md:text-5xl font-black tracking-tight leading-[1.15] text-white"
              >
                Welcome To My{' '}
                <span className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-cyan-300">
                  Portofolio
                </span>
              </motion.h1>

              {/* Subjudul */}
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.28, duration: 0.5 }}
                className="mt-2 sm:mt-2.5 text-xs sm:text-base font-medium text-slate-300/90 tracking-wide"
              >
                Gas nihhhhhhhhhhhhh ????
              </motion.p>

              {/* Progress Bar Minimalis (0% - 100%) */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.35, duration: 0.45 }}
                className="mt-4 sm:mt-5 w-44 sm:w-60 flex flex-col items-center gap-1.5"
              >
                <div className="w-full h-1 rounded-full bg-white/10 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-blue-500 via-sky-400 to-cyan-300 transition-[width] duration-75"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400 tabular-nums">
                  {progress < 100
                    ? `Loading Experience... ${progress}%`
                    : 'Experience Ready • 100%'}
                </span>
              </motion.div>

              {/* Tombol Utama */}
              <motion.div
                initial={{ opacity: 0, y: 18, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: 0.42, duration: 0.5, ease: 'easeOut' }}
                className="mt-5 sm:mt-6 flex flex-col items-center gap-2.5"
              >
                <motion.button
                  ref={buttonRef}
                  type="button"
                  disabled={isExiting}
                  onClick={() => triggerSmoothExit(onEnterWithSound)}
                  onMouseEnter={() => setIsHoveringCta(true)}
                  onMouseLeave={() => {
                    setIsHoveringCta(false);
                    setMagnetOffset({ x: 0, y: 0 });
                  }}
                  animate={{ x: magnetOffset.x, y: magnetOffset.y }}
                  transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                  whileTap={{ scale: 0.94 }}
                  className="group relative inline-flex items-center gap-3 px-6 py-3 sm:px-7 sm:py-3.5 rounded-full bg-gradient-to-r from-blue-600 via-blue-500 to-sky-500 text-white font-bold text-xs sm:text-sm shadow-[0_0_30px_rgba(37,99,235,0.5)] transition-shadow duration-300 cursor-pointer overflow-hidden touch-manipulation"
                >
                  <motion.span
                    animate={{ x: ['-120%', '220%'] }}
                    transition={{
                      duration: 2.4,
                      repeat: Infinity,
                      repeatDelay: 1.4,
                      ease: 'easeInOut',
                    }}
                    className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                  />

                  <span className="relative z-10 flex items-end gap-[2.5px] h-3.5 w-3.5 justify-center">
                    {[0.5, 1, 0.7, 0.9].map((bar, i) => (
                      <motion.span
                        key={i}
                        animate={{
                          height: isHoveringCta
                            ? ['35%', '100%', '45%', '90%', '35%']
                            : ['30%', `${bar * 85}%`, '30%'],
                        }}
                        transition={{
                          duration: isHoveringCta ? 0.55 : 1.1,
                          repeat: Infinity,
                          delay: i * 0.12,
                          ease: 'easeInOut',
                        }}
                        className="w-[2.5px] rounded-full bg-white"
                      />
                    ))}
                  </span>

                  <span className="relative z-10 tracking-wide">
                    Enter Portfolio
                  </span>

                  <ArrowRight className="relative z-10 w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </motion.button>

                {/* Opsi Sekunder: Masuk Tanpa Suara (Silence) */}
                <button
                  type="button"
                  disabled={isExiting}
                  onClick={() => triggerSmoothExit(onEnterMuted)}
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-medium text-slate-400 hover:text-white active:text-white hover:bg-white/5 transition-colors cursor-pointer touch-manipulation"
                >
                  <VolumeX className="w-3.5 h-3.5" />
                  <span>Silence</span>
                </button>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Kanvas Percikan Salju Rontok Saat Mengusap Layar */}
          {!isExiting && (
            <canvas
              ref={burstCanvasRef}
              aria-hidden="true"
              className="pointer-events-none fixed inset-0 z-40"
            />
          )}

          {/* Kanvas Badai Salju Whiteout 4-Fase Saat Transisi Keluar */}
          {isExiting && (
            <canvas
              ref={blizzardCanvasRef}
              aria-hidden="true"
              className="pointer-events-none fixed inset-0 z-50"
            />
          )}

          {/* Layer 5: Kaca Embun Kristal Es ("Wipe the glass") */}
          <AnimatePresence>
            {isFrosted && !isExiting && (
              <motion.div
                initial={{ opacity: 1 }}
                exit={{
                  opacity: 0,
                  transition: { duration: 0.65, ease: 'easeOut' },
                }}
                className="fixed inset-0 z-30 touch-none"
              >
                <canvas
                  ref={frostCanvasRef}
                  onPointerDown={(e) => {
                    isPointerDownRef.current = true;
                    wipeFrostAt(e.clientX, e.clientY, true);
                  }}
                  onPointerMove={(e) => {
                    if (
                      e.pointerType === 'mouse' ||
                      isPointerDownRef.current
                    ) {
                      wipeFrostAt(e.clientX, e.clientY, false);
                    }
                  }}
                  onPointerUp={() => {
                    isPointerDownRef.current = false;
                    lastPointRef.current = null;
                  }}
                  onPointerLeave={() => {
                    lastPointRef.current = null;
                  }}
                  className="w-full h-full block cursor-crosshair"
                />

                <button
                  type="button"
                  onClick={() => setIsFrosted(false)}
                  className="absolute bottom-5 right-5 z-50 px-3.5 py-1.5 rounded-full bg-slate-900/80 hover:bg-slate-900 text-white text-xs font-semibold backdrop-blur-sm transition-colors cursor-pointer touch-manipulation"
                >
                  Lewati
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default WelcomeOverlay;