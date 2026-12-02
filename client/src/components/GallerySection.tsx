import React, { useRef } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { GALLERY_DATA } from '../data/portfolioData';
import type { GalleryPhoto } from '../types/portfolio';

interface FlightDirection {
  xEnd: number;
  yEnd: number;
  rotateStart: number;
  rotateEnd: number;
}

// 10 variasi arah sebaran foto meluncur mendekat ke layar
const FLIGHT_DIRECTIONS: FlightDirection[] = [
  { xEnd: -340, yEnd: -175, rotateStart: -6, rotateEnd: -14 },
  { xEnd: 335, yEnd: -165, rotateStart: 5, rotateEnd: 13 },
  { xEnd: -315, yEnd: 185, rotateStart: 4, rotateEnd: -11 },
  { xEnd: 340, yEnd: 175, rotateStart: -5, rotateEnd: 14 },
  { xEnd: -145, yEnd: -225, rotateStart: -3, rotateEnd: -8 },
  { xEnd: 165, yEnd: 215, rotateStart: 3, rotateEnd: 9 },
  { xEnd: -365, yEnd: 15, rotateStart: -4, rotateEnd: -12 },
  { xEnd: 365, yEnd: -20, rotateStart: 4, rotateEnd: 11 },
  { xEnd: 150, yEnd: -215, rotateStart: 5, rotateEnd: 10 },
  { xEnd: -160, yEnd: 215, rotateStart: -4, rotateEnd: -9 },
];

interface FlyingPhotoCardProps {
  item: GalleryPhoto;
  direction: FlightDirection;
  start: number;
  end: number;
  progress: MotionValue<number>;
  zIndex: number;
}

const FlyingPhotoCard: React.FC<FlyingPhotoCardProps> = ({
  item,
  direction,
  start,
  end,
  progress,
  zIndex,
}) => {
  const { xEnd, yEnd, rotateStart, rotateEnd } = direction;
  const mid = start + (end - start) * 0.65;

  const scale = useTransform(progress, [start, mid, end], [0.16, 0.88, 1.38]);
  const x = useTransform(progress, [start, end], [0, xEnd]);
  const y = useTransform(progress, [start, end], [0, yEnd]);
  const rotate = useTransform(progress, [start, end], [rotateStart, rotateEnd]);
  const opacity = useTransform(
    progress,
    [start, start + 0.07, end - 0.08, end],
    [0, 1, 1, 0]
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
      className="absolute will-change-transform pointer-events-none"
    >
      <div className="w-44 sm:w-64 md:w-72 bg-white p-2 sm:p-2.5 rounded-2xl shadow-[0_20px_50px_rgba(15,23,42,0.22)] border border-slate-200/80">
        <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-slate-100">
          <img
            src={item.src}
            alt={item.caption}
            className="w-full h-full object-cover"
          />
        </div>
        {item.caption && (
          <p className="mt-2 px-1 text-[11px] sm:text-xs font-bold text-slate-700 truncate text-center">
            {item.caption}
          </p>
        )}
      </div>
    </motion.div>
  );
};

export const GallerySection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const titleOpacity = useTransform(
    scrollYProgress,
    [0, 0.08, 0.9, 0.99],
    [0, 1, 1, 0]
  );
  const titleScale = useTransform(scrollYProgress, [0, 0.12], [0.92, 1]);

  const totalPhotos = GALLERY_DATA.length;
  const firstStart = 0.05;
  const lastEnd = 0.96;
  const flightSpan = 0.44;
  const travelRange = Math.max(0, lastEnd - firstStart - flightSpan);

  return (
    <section
      id="gallery"
      ref={containerRef}
      aria-label="Galeri Momen & Dokumentasi"
      className="relative h-[400vh] select-none"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        {/* Judul halus di tengah latar belakang */}
        <motion.div
          style={{ opacity: titleOpacity, scale: titleScale }}
          className="text-center px-4 z-0 pointer-events-none"
        >
          <span className="inline-block px-3.5 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-bold uppercase tracking-wider mb-2">
            Moments &amp; Activities
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900/85 tracking-tight">
            Dokumentasi &amp; Kegiatan
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1.5">
            Terus scroll untuk melihat momen kegiatan
          </p>
        </motion.div>

        {/* Foto-foto terbang mendekat ke layar secara bergantian */}
        {GALLERY_DATA.map((item, idx) => {
          const direction =
            FLIGHT_DIRECTIONS[idx % FLIGHT_DIRECTIONS.length];
          const start =
            totalPhotos > 1
              ? firstStart + (idx / (totalPhotos - 1)) * travelRange
              : firstStart;
          const end = start + flightSpan;

          return (
            <FlyingPhotoCard
              key={item.id ?? idx}
              item={item}
              direction={direction}
              start={start}
              end={end}
              progress={scrollYProgress}
              zIndex={idx + 1}
            />
          );
        })}
      </div>
    </section>
  );
};