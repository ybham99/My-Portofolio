import React from 'react';
import { motion } from 'framer-motion';
import { EDUCATION_DATA, EXPERIENCE_DATA } from '../data/portfolioData';
import type { TimelineItem } from '../types/portfolio';

interface TimelineColumnProps {
  title: string;
  items: TimelineItem[];
}

const TimelineColumn: React.FC<TimelineColumnProps> = ({ title, items }) => {
  return (
    <div>
      <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-7 tracking-tight">
        {title}
      </h3>

      <div className="space-y-5">
        {items.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: idx * 0.06 }}
            className="group relative flex items-start gap-4 sm:gap-5 p-5 sm:p-6 rounded-2xl bg-slate-900/70 border border-white/10 hover:border-blue-500/50 hover:bg-slate-900/95 transition-all duration-300"
          >
            {/* Nomor Urut */}
            <span className="flex-shrink-0 w-8 h-8 rounded-lg bg-white/10 border border-white/10 flex items-center justify-center text-sm font-bold text-slate-300 group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-500 transition-colors mt-1.5">
              {idx + 1}
            </span>

            {/* Wadah Logo Diperbesar */}
            <div className="flex-shrink-0 w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white p-2 flex items-center justify-center overflow-hidden shadow-md">
              <img
                src={item.logo}
                alt={`Logo ${item.institution}`}
                className="w-full h-full object-contain"
              />
            </div>

            {/* Detail Institusi & Peran */}
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="text-base sm:text-lg font-bold text-white leading-snug">
                  {item.institution}
                </h4>
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-white/5 border border-white/10 text-slate-300 whitespace-nowrap">
                  {item.period}
                </span>
              </div>

              <p className="text-sm sm:text-base font-semibold text-slate-200 mt-1.5">
                {item.role}
              </p>

              <p className="text-xs sm:text-sm text-slate-400 mt-1">
                {item.category}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export const TimelineSection: React.FC = () => {
  return (
    <section className="py-20 px-4 sm:px-8 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-start">
        <TimelineColumn title="Education" items={EDUCATION_DATA} />
        <TimelineColumn title="Experience" items={EXPERIENCE_DATA} />
      </div>
    </section>
  );
};