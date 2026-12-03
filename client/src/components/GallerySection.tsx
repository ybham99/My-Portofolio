import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { X } from 'lucide-react';
import { GALLERY_DATA } from '../data/portfolioData';
import type { GalleryPhoto } from '../types/portfolio';

interface TunnelSlot {
  xDesktop: number;
  yDesktop: number;
  xMobile: number;
  yMobile: number;
  rotate: number;
}

// Koordinat zig-zag agar kartu landscape tetap utuh di dalam layar HP
const TUNNEL_SLOTS: TunnelSlot[] = [
  { xDesktop: -225, yDesktop: 115, xMobile: -62, yMobile: 115, rotate: -3 },
  { xDesktop: 15, yDesktop: -85, xMobile: 62, yMobile: -125, rotate: 2 },
  { xDesktop: 230, yDesktop: -20, xMobile: -60, yMobile: -35, rotate: 4 },
  { xDesktop: -20, yDesktop: 110, xMobile: 64, yMobile: 45, rotate: -2 },
  { xDesktop: 185, yDesktop: 130, xMobile: -58, yMobile: 165, rotate: 3 },
  { xDesktop: -205, yDesktop: -110, xMobile: 58, yMobile: -165, rotate: -4 },
  { xDesktop: 240, yDesktop: -105, xMobile: -56, yMobile: 40, rotate: 4 },
  { xDesktop: -240, yDesktop: 20, xMobile: 58, yMobile: 155, rotate: -3 },
];

// Sudut garis angin terowongan (radial speed lines) di latar belakang
const WIND_RAY_ANGLES = [12, 38, 68, 102, 134, 162, 194, 222, 254, 286, 316, 344];

interface TunnelWindLinesProps {
  progress: MotionValue<number>;
}

const TunnelWindLines: React.FC<TunnelWindLinesProps> = ({ progress }) => {
  // Gelombang angin 1 (bergerak keluar setiap kali di-scroll)
  const wave1Scale = useTransform(
    progress,
    [0, 0.12, 0.24, 0.25, 0.37, 0.49, 0.5, 0.62, 0.74, 0.75, 0.87, 1],
    [0.35, 0.9, 1.45, 0.35, 0.9, 1.45, 0.35, 0.9, 1.45, 0.35, 0.9, 1.45]
  );
  const wave1Opacity = useTransform(
    progress,
    [0, 0.12, 0.24, 0.25, 0.37, 0.49, 0.5, 0.62, 0.74, 0.75, 0.87, 1],
    [0, 0.65, 0, 0, 0.65, 0, 0, 0.65, 0, 0, 0.65, 0]
  );

  // Gelombang angin 2 (selang-seling agar hembusan angin terasa terus mengalir)
  const wave2Scale = useTransform(
    progress,
    [0, 0.12, 0.13, 0.25, 0.37, 0.38, 0.5, 0.62, 0.63, 0.75, 0.87, 0.88, 1],
    [0.9, 1.45, 0.35, 0.9, 1.45, 0.35, 0.9, 1.45, 0.35, 0.9, 1.45, 0.35, 0.9]
  );
  const wave2Opacity = useTransform(
    progress,
    [0, 0.12, 0.13, 0.25, 0.37, 0.38, 0.5, 0.62, 0.63, 0.75, 0.87, 0.88, 1],
    [0.65, 0, 0, 0.65, 0, 0, 0.65, 0, 0, 0.65, 0, 0, 0.65]
  );

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden z-0 flex items-center justify-center"
    >
      {/* Lapisan Garis Angin 1 */}
      <motion.div
        style={{ scale: wave1Scale, opacity: wave1Opacity }}
        className="absolute w-[140vmax] h-[140vmax] will-change-transform"
      >
        {WIND_RAY_ANGLES.map((angle, i) => (
          <div
            key={`w1-${angle}`}
            style={{ transform: `rotate(${angle}deg)` }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <div
              className={`translate-x-[18vmax] h-[1.5px] rounded-full bg-gradient-to-r from-transparent via-sky-400/55 to-blue-500/75 ${
                i % 2 === 0 ? 'w-[14vmax]' : 'w-[9vmax]'
              }`}
            />
          </div>
        ))}
      </motion.div>

      {/* Lapisan Garis Angin 2 */}
      <motion.div
        style={{ scale: wave2Scale, opacity: wave2Opacity }}
        className="absolute w-[140vmax] h-[140vmax] will-change-transform"
      >
        {WIND_RAY_ANGLES.map((angle, i) => (
          <div
            key={`w2-${angle}`}
            style={{ transform: `rotate(${angle + 15}deg)` }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <div
              className={`translate-x-[16vmax] h-[1.5px] rounded-full bg-gradient-to-r from-transparent via-blue-400/45 to-sky-500/70 ${
                i % 2 === 0 ? 'w-[10vmax]' : 'w-[15vmax]'
              }`}
            />
          </div>
        ))}
      </motion.div>
    </div>
  );
};

interface TunnelPhotoCardProps {
  item: GalleryPhoto;
  slot: TunnelSlot;
  start: number;
  end: number;
  progress: MotionValue<number>;
  zIndex: number;
  isMobile: boolean;
  onSelect: (photo: GalleryPhoto) => void;
}

const TunnelPhotoCard: React.FC<TunnelPhotoCardProps> = ({
  item,
  slot,
  start,
  end,
  progress,
  zIndex,
  isMobile,
  onSelect,
}) => {
  const baseX = isMobile ? slot.xMobile : slot.xDesktop;
  const baseY = isMobile ? slot.yMobile : slot.yDesktop;

  // Sudut arah terbang kartu dari titik tengah (0,0) agar ekor angin selalu mengarah ke belakang foto
  const flightAngleDeg = (Math.atan2(baseY, baseX) * 180) / Math.PI;

  const duration = end - start;
  const mid = start + duration * 0.65;
  const fadeInEnd = start + duration * 0.18;
  const fadeOutStart = end - duration * 0.16;

  const scale = useTransform(
    progress,
    [start, mid, end],
    isMobile ? [0.24, 0.92, 1.32] : [0.22, 0.96, 1.5]
  );

  const x = useTransform(
    progress,
    [start, mid, end],
    isMobile
      ? [baseX * 0.25, baseX * 0.95, baseX * 1.25]
      : [baseX * 0.3, baseX * 0.95, baseX * 1.45]
  );
  const y = useTransform(
    progress,
    [start, mid, end],
    [baseY * 0.3, baseY * 0.95, baseY * 1.42]
  );

  const rotate = useTransform(
    progress,
    [start, end],
    [slot.rotate * 0.5, slot.rotate * 1.25]
  );

  const opacity = useTransform(
    progress,
    [start, fadeInEnd, fadeOutStart, end],
    [0, 1, 1, 0]
  );

  // Ekor angin memanjang saat foto melesat maju
  const windTrailScaleX = useTransform(
    progress,
    [start, mid, end],
    [0.45, 1.15, 0.8]
  );
  const windTrailOpacity = useTransform(
    progress,
    [start, fadeInEnd, fadeOutStart, end],
    [0, 0.9, 0.65, 0]
  );

  return (
    <motion.div
      style={{
        scale,
        x,
        y,
        rotate,
        opacity,
        zIndex,
      }}
      onClick={() => onSelect(item)}
      className="absolute will-change-transform touch-pan-y cursor-pointer"
    >
      {/* Efek Ekor Angin di Belakang Foto */}
      <div
        aria-hidden="true"
        style={{ transform: `rotate(${flightAngleDeg}deg)` }}
        className="pointer-events-none absolute inset-0 flex items-center justify-center -z-10"
      >
        <motion.div
          style={{ scaleX: windTrailScaleX, opacity: windTrailOpacity }}
          className="origin-right -translate-x-10 sm:-translate-x-14 flex flex-col gap-3 sm:gap-4"
        >
          <span className="block w-24 sm:w-36 h-[2px] rounded-full bg-gradient-to-l from-blue-400/75 via-sky-300/40 to-transparent" />
          <span className="block w-32 sm:w-48 h-[2.5px] -translate-x-3 rounded-full bg-gradient-to-l from-sky-400/85 via-blue-300/45 to-transparent" />
          <span className="block w-20 sm:w-32 h-[2px] rounded-full bg-gradient-to-l from-blue-400/70 via-sky-300/35 to-transparent" />
        </motion.div>
      </div>

      {/* Kartu Foto Utuh Sesuai Rasio Asli */}
      <div className="relative w-44 sm:w-60 md:w-72 overflow-hidden rounded-2xl bg-slate-200 shadow-lg md:shadow-xl ring-1 ring-black/5 transition-transform active:scale-95">
        <img
          src={item.src}
          alt={item.caption || 'Dokumentasi kegiatan'}
          loading="eager"
          decoding="async"
          className="w-full h-auto block"
        />
      </div>
    </motion.div>
  );
};

export const GallerySection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryPhoto | null>(null);
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 767px)');
    const handleChange = (e: MediaQueryListEvent) => setIsMobile(e.matches);

    setIsMobile(mediaQuery.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const totalPhotos = GALLERY_DATA.length;
  const firstStart = 0.0;
  const lastEnd = 0.98;
  const totalSpan = lastEnd - firstStart;

  const overlapFactor = isMobile ? 3.0 : 3.4;

  const step =
    totalPhotos > 1
      ? totalSpan / (totalPhotos - 1 + overlapFactor)
      : totalSpan;
  const flightSpan = totalPhotos > 1 ? step * overlapFactor : totalSpan;

  return (
    <>
      <section
        id="gallery"
        aria-label="Galeri Momen & Dokumentasi"
        className="select-none"
      >
        <div className="pt-14 sm:pt-20 pb-4 px-4 text-center max-w-xl mx-auto">
          <span className="inline-block px-3.5 py-1 rounded-full bg-blue-100 text-blue-700 text-[11px] sm:text-xs font-bold uppercase tracking-wider mb-2">
            Moments &amp; Activities
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Dokumentasi &amp; Kegiatan
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1.5">
            Terus scroll untuk menjelajahi galeri • Ketuk foto untuk melihat detail
          </p>
        </div>

        <div
          ref={containerRef}
          className="relative h-[320vh] md:h-[400vh]"
        >
          <div className="sticky top-0 h-dvh w-full overflow-hidden flex items-center justify-center">
            {/* Garis angin perspektif di latar belakang */}
            <TunnelWindLines progress={scrollYProgress} />

            {/* Foto-foto melayang lengkap dengan ekor angin */}
            {GALLERY_DATA.map((item, idx) => {
              const slot = TUNNEL_SLOTS[idx % TUNNEL_SLOTS.length];
              const start = firstStart + idx * step;
              const end = start + flightSpan;

              return (
                <TunnelPhotoCard
                  key={item.id ?? idx}
                  item={item}
                  slot={slot}
                  start={start}
                  end={end}
                  progress={scrollYProgress}
                  zIndex={idx + 1}
                  isMobile={isMobile}
                  onSelect={setSelectedPhoto}
                />
              );
            })}
          </div>
        </div>
      </section>

      {/* Modal Preview Foto & Caption saat Diklik/Tap */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPhoto(null)}
            className="fixed inset-0 z-50 bg-slate-950/85 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative bg-white rounded-3xl max-w-2xl w-full p-3 sm:p-4 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedPhoto(null)}
                className="absolute top-5 right-5 z-10 w-9 h-9 rounded-full bg-black/70 hover:bg-black text-white flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Tutup pratinjau foto"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl bg-slate-100">
                <img
                  src={selectedPhoto.src}
                  alt={selectedPhoto.caption}
                  className="w-full h-full object-contain"
                />
              </div>

              {selectedPhoto.caption && (
                <p className="mt-3 px-2 pb-1 text-center text-xs sm:text-sm font-bold text-slate-800">
                  {selectedPhoto.caption}
                </p>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};