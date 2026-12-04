import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export const PortfolioTransition: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const captionOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const captionY = useTransform(scrollYProgress, [0, 0.2], [0, -14]);

  const sideLettersOpacity = useTransform(scrollYProgress, [0.06, 0.28], [1, 0]);

  const oScale = useTransform(scrollYProgress, [0.08, 0.85], [1, 38]);
  const oOpacity = useTransform(scrollYProgress, [0.76, 0.94], [1, 0]);

  const lightBgOpacity = useTransform(scrollYProgress, [0.55, 0.88], [0, 1]);

  return (
    <section
      ref={containerRef}
      className="relative z-20 h-[185vh] w-full bg-[#090d16] select-none"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col items-center justify-center bg-topo-dark">
        <motion.div
          style={{ opacity: lightBgOpacity }}
          className="pointer-events-none absolute inset-0 bg-topo-light z-0"
        />

        <motion.span
          style={{ opacity: captionOpacity, y: captionY }}
          className="relative z-10 mb-3 sm:mb-4 px-3.5 py-1 rounded-full bg-blue-500/15 border border-blue-400/30 text-blue-300 text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em]"
        >
          Explore My Works
        </motion.span>

        <div className="relative z-10 w-[94vw] max-w-5xl flex items-center justify-center pointer-events-none">
          <svg
            viewBox="0 0 1000 220"
            className="w-full h-auto overflow-visible"
            aria-label="PORTFOLIO"
          >
            <motion.text
              x="560"
              y="165"
              textAnchor="end"
              fill="#FFFFFF"
              style={{ opacity: sideLettersOpacity }}
              className="font-black tracking-tight"
              fontSize="148"
              fontWeight="900"
            >
              PORTF
            </motion.text>

            <motion.g
              style={{
                scale: oScale,
                opacity: oOpacity,
                transformOrigin: '620px 111px',
              }}
            >
              <text
                x="620"
                y="165"
                textAnchor="middle"
                fill="#FFFFFF"
                className="font-black"
                fontSize="148"
                fontWeight="900"
              >
                O
              </text>
            </motion.g>

            <motion.text
              x="680"
              y="165"
              textAnchor="start"
              fill="#FFFFFF"
              style={{ opacity: sideLettersOpacity }}
              className="font-black tracking-tight"
              fontSize="148"
              fontWeight="900"
            >
              LIO
            </motion.text>
          </svg>
        </div>

        <motion.p
          style={{ opacity: captionOpacity, y: captionY }}
          className="relative z-10 mt-3 sm:mt-5 text-xs sm:text-sm text-slate-400 font-medium"
        >
          Scroll perlahan untuk masuk ke showcase
        </motion.p>
      </div>
    </section>
  );
};