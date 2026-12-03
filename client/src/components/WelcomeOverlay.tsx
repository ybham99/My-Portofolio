import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, VolumeX, Sparkles, Radio } from 'lucide-react';

interface WelcomeOverlayProps {
  isOpen: boolean;
  onEnterWithSound: () => void;
  onEnterMuted: () => void;
}

const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/#*';

export const WelcomeOverlay: React.FC<WelcomeOverlayProps> = ({
  isOpen,
  onEnterWithSound,
  onEnterMuted,
}) => {
  const overlayRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const [progress, setProgress] = useState(0);
  const [badgeText, setBadgeText] = useState('INTERACTIVE PORTFOLIO');
  const [magnetOffset, setMagnetOffset] = useState({ x: 0, y: 0 });
  const [isHoveringCta, setIsHoveringCta] = useState(false);

  // 1. Simulasi preloader cepat (0% -> 100%)
  useEffect(() => {
    if (!isOpen) return;
    setProgress(0);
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

  // 3. Pelacak posisi kursor HANYA pada perangkat dengan mouse (desktop)
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!window.matchMedia('(pointer: fine)').matches) return;

    if (overlayRef.current) {
      const rect = overlayRef.current.getBoundingClientRect();
      overlayRef.current.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      overlayRef.current.style.setProperty('--my', `${e.clientY - rect.top}px`);
    }

    if (buttonRef.current) {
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
      {isOpen && (
        <motion.div
          ref={overlayRef}
          onMouseMove={handleMouseMove}
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.04,
            transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
          }}
          style={
            {
              '--mx': '50%',
              '--my': '50%',
            } as React.CSSProperties
          }
          className="fixed inset-0 z-[100] flex min-h-dvh items-center justify-center overflow-hidden bg-[#060913] text-white select-none"
        >
          {/* Layer 1: Latar Belakang Grid Arsitektural Halus */}
          <div
            className="pointer-events-none absolute inset-0 opacity-30"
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

          {/* Layer 2: Interactive Cursor Spotlight (Desktop) */}
          <div
            className="pointer-events-none absolute inset-0 hidden md:block transition-opacity duration-300"
            style={{
              background:
                'radial-gradient(560px circle at var(--mx) var(--my), rgba(56, 189, 248, 0.14), rgba(37, 99, 235, 0.06) 40%, transparent 75%)',
            }}
          />

          {/* Layer 3: Aurora Glow Ringan Tanpa CSS Blur Berat (Ramah GPU Mobile) */}
          <div
            className="pointer-events-none absolute -top-24 left-1/4 h-80 w-80 rounded-full opacity-60"
            style={{
              background:
                'radial-gradient(circle, rgba(37,99,235,0.28) 0%, transparent 70%)',
            }}
          />
          <div
            className="pointer-events-none absolute -bottom-24 right-1/4 h-80 w-80 rounded-full opacity-60"
            style={{
              background:
                'radial-gradient(circle, rgba(6,182,212,0.22) 0%, transparent 70%)',
            }}
          />

          {/* Floating Spatial Badges (Desktop) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: [0, -8, 0] }}
            transition={{
              opacity: { delay: 0.45, duration: 0.6 },
              y: { duration: 4.5, repeat: Infinity, ease: 'easeInOut' },
            }}
            className="hidden md:flex items-center gap-2 absolute top-12 left-12 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 backdrop-blur-md text-[11px] font-medium text-slate-300"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>Bandung, Indonesia • 2026</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: [0, 8, 0] }}
            transition={{
              opacity: { delay: 0.55, duration: 0.6 },
              y: { duration: 5.2, repeat: Infinity, ease: 'easeInOut' },
            }}
            className="hidden md:flex items-center gap-2 absolute bottom-12 right-12 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 backdrop-blur-md text-[11px] font-medium text-sky-300"
          >
            <Radio className="w-3.5 h-3.5 text-sky-400 animate-pulse" />
            <span>Spatial Audio &amp; Scrollytelling Ready</span>
          </motion.div>

          {/* ================= KONTEN UTAMA DI TENGAH ================= */}
          <div className="relative z-10 flex flex-col items-center text-center px-5 max-w-3xl mx-auto">
            {/* Pill Status dengan Efek Scramble */}
            <motion.div
              initial={{ opacity: 0, y: -14, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-400/30 shadow-[0_0_20px_rgba(59,130,246,0.2)] mb-5"
            >
              <Sparkles className="w-3.5 h-3.5 text-sky-400 shrink-0" />
              <span className="text-[10px] sm:text-xs font-extrabold tracking-[0.18em] sm:tracking-[0.22em] text-sky-300 font-mono">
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
              className="text-3xl sm:text-6xl md:text-7xl font-black tracking-tight leading-[1.12] text-white"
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
              className="mt-3.5 text-sm sm:text-lg font-medium text-slate-300/90 tracking-wide"
            >
              Gas nihhhhhhhhhhhhh ????
            </motion.p>

            {/* Progress Bar Minimalis (0% - 100%) */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35, duration: 0.45 }}
              className="mt-6 w-48 sm:w-64 flex flex-col items-center gap-1.5"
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
              className="mt-7 flex flex-col items-center gap-3.5"
            >
              <motion.button
                ref={buttonRef}
                type="button"
                onClick={onEnterWithSound}
                onMouseEnter={() => setIsHoveringCta(true)}
                onMouseLeave={() => {
                  setIsHoveringCta(false);
                  setMagnetOffset({ x: 0, y: 0 });
                }}
                animate={{ x: magnetOffset.x, y: magnetOffset.y }}
                transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                whileTap={{ scale: 0.95 }}
                className="group relative inline-flex items-center gap-3 px-7 py-3.5 sm:px-8 sm:py-4 rounded-full bg-gradient-to-r from-blue-600 via-blue-500 to-sky-500 text-white font-bold text-sm sm:text-base shadow-[0_0_30px_rgba(37,99,235,0.5)] transition-shadow duration-300 cursor-pointer overflow-hidden"
              >
                {/* Efek Cahaya Shimmer Menyapu Tombol */}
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

                {/* Ikon Mini Audio Equalizer Bergerak */}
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
                onClick={onEnterMuted}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-medium text-slate-400 hover:text-white hover:bg-white/5 transition-all cursor-pointer"
              >
                <VolumeX className="w-3.5 h-3.5" />
                <span>Silence</span>
              </button>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default WelcomeOverlay;