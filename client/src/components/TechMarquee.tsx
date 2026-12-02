import React from 'react';
import { motion } from 'framer-motion';

const TECH_ITEMS = [
  'React',
  'TypeScript',
  'Node.js',
  'Express.js',
  'Tailwind CSS v4',
  'Framer Motion',
  'Prisma ORM',
  'MySQL',
  'PostgreSQL',
  'Git & GitHub',
  'REST API',
  'Vite',
];

export const TechMarquee: React.FC = () => {
  return (
    <div className="py-8 overflow-hidden border-y border-white/10 bg-slate-950/50 backdrop-blur-sm select-none [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
      <motion.div
        animate={{ x: ['0%', '-50%'] }}
        transition={{
          repeat: Infinity,
          ease: 'linear',
          duration: 24,
        }}
        className="flex w-max gap-4 sm:gap-6"
      >
        {[...TECH_ITEMS, ...TECH_ITEMS].map((tech, idx) => (
          <div
            key={`${tech}-${idx}`}
            className="flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-white/5 border border-white/10 text-slate-200 text-sm sm:text-base font-semibold whitespace-nowrap hover:border-blue-500/50 hover:bg-blue-500/10 transition-colors"
          >
            <span className="w-2 h-2 rounded-full bg-blue-500" />
            <span>{tech}</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
};