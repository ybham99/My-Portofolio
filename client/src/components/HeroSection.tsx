import React, { useRef } from 'react';
import { motion, useScroll, useTransform, type Variants } from 'framer-motion';
import { PROFILE_DATA } from '../data/portfolioData';

interface HeroSectionProps {
  hasEntered?: boolean;
}

const LINE_ONE_WORDS = ['WELCOME', 'TO', 'MY'];
const LINE_TWO_WORDS = ['PORTFOLIO'];

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.032,
      delayChildren: 0.22,
    },
  },
};

const letterVariants: Variants = {
  hidden: {
    y: '115%',
    opacity: 0,
    filter: 'blur(6px)',
  },
  visible: {
    y: '0%',
    opacity: 1,
    filter: 'blur(0px)',
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export const HeroSection: React.FC<HeroSectionProps> = ({
  hasEntered = true,
}) => {
  const containerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  // Efek parallax untuk background dan tipografi utama saat di-scroll
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.03, 1.12]);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '65%']);
  const textOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  const renderAnimatedLine = (words: string[]) =>
    words.map((word, wordIdx) => (
      <React.Fragment key={`${word}-${wordIdx}`}>
        <span className="inline-block whitespace-nowrap">
          {word.split('').map((char, charIdx) => (
            <span
              key={`${word}-${wordIdx}-${charIdx}`}
              className="inline-block overflow-hidden align-bottom py-1"
            >
              <motion.span
                variants={letterVariants}
                className="inline-block will-change-transform"
              >
                {char}
              </motion.span>
            </span>
          ))}
        </span>
        {wordIdx < words.length - 1 && ' '}
      </React.Fragment>
    ));

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative h-screen min-h-[640px] w-full overflow-hidden flex items-center justify-center bg-[#090d16]"
    >
      {/* Background Pemandangan dengan Zoom Halus saat Masuk & Parallax saat Scroll */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 w-full h-full pointer-events-none"
      >
        <motion.img
          src={PROFILE_DATA.heroBg}
          alt="Hero Scenic Background"
          initial={{ scale: 1.16 }}
          animate={{ scale: hasEntered ? 1.06 : 1.16 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="w-full h-full object-cover object-center"
        />
        {/* Overlay Gelap & Vignette Atas-Bawah */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/60 via-slate-950/30 to-[#090d16]" />
      </motion.div>

      {/* Tipografi Raksasa WELCOME TO MY PORTFOLIO dengan Animasi Per Huruf */}
      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        className="relative z-10 text-center px-4 max-w-6xl mx-auto -mt-20 sm:-mt-28 select-none"
      >
        <motion.h1
          variants={containerVariants}
          initial="hidden"
          animate={hasEntered ? 'visible' : 'hidden'}
          aria-label="WELCOME TO MY PORTFOLIO"
          className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tight text-white uppercase leading-[1.05] drop-shadow-[0_10px_30px_rgba(0,0,0,0.65)]"
        >
          <span className="block">{renderAnimatedLine(LINE_ONE_WORDS)}</span>
          <span className="block mt-1">{renderAnimatedLine(LINE_TWO_WORDS)}</span>
        </motion.h1>
      </motion.div>

      {/* Indikator Scroll Halus di Bawah */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={hasEntered ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
        transition={{ delay: 1.05, duration: 0.7, ease: 'easeOut' }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-slate-300/80 text-xs tracking-widest uppercase"
      >
        <span>Scroll</span>
        <div className="w-5 h-8 rounded-full border border-white/30 flex justify-center p-1">
          <motion.span
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
            className="w-1 h-2 rounded-full bg-white"
          />
        </div>
      </motion.div>
    </section>
  );
};