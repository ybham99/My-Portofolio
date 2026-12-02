import React from 'react';
import { motion } from 'framer-motion';
import { FolderCode, Award, BadgeCheck, ArrowUpRight } from 'lucide-react';
import { PROJECTS_DATA, CREDENTIALS_DATA } from '../data/portfolioData';

export type PortfolioTab = 'projects' | 'certificates' | 'awards';

interface FolderSectionProps {
  onSelectFolder: (tab: PortfolioTab) => void;
}

export const FolderSection: React.FC<FolderSectionProps> = ({
  onSelectFolder,
}) => {
  const certCount = CREDENTIALS_DATA.filter(
    (item) => item.category === 'certificate'
  ).length;
  const awardCount = CREDENTIALS_DATA.filter(
    (item) => item.category === 'award'
  ).length;

  const folders: {
    id: PortfolioTab;
    title: string;
    subtitle: string;
    count: number;
    accent: string;
    tabColor: string;
    icon: React.ReactNode;
    previewLabels: string[];
  }[] = [
    {
      id: 'projects',
      title: 'Projects',
      subtitle: 'Web Apps & UI Systems',
      count: PROJECTS_DATA.length,
      accent: 'from-blue-600 to-indigo-600',
      tabColor: 'bg-blue-700',
      icon: <FolderCode className="w-7 h-7 sm:w-8 sm:h-8 text-white" />,
      previewLabels: ['FITALENTA Portal', 'Stepper Wizard', 'Mobile UI'],
    },
    {
      id: 'certificates',
      title: 'Certificates',
      subtitle: 'Training & Internship',
      count: certCount,
      accent: 'from-sky-500 to-blue-600',
      tabColor: 'bg-sky-600',
      icon: <BadgeCheck className="w-7 h-7 sm:w-8 sm:h-8 text-white" />,
      previewLabels: ['OJT Batch 5', 'Digital Marketing', 'PRAKERIN'],
    },
    {
      id: 'awards',
      title: 'Awards',
      subtitle: 'Competencies & Honors',
      count: awardCount,
      accent: 'from-indigo-500 to-purple-600',
      tabColor: 'bg-indigo-600',
      icon: <Award className="w-7 h-7 sm:w-8 sm:h-8 text-white" />,
      previewLabels: ['SANUBARI 2026', 'UKK Istimewa', 'Nilai 92,10'],
    },
  ];

  return (
    <section className="py-20 sm:py-28 px-4 sm:px-8 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16 sm:mb-20"
      >
        <p className="text-sm sm:text-base font-bold uppercase tracking-[0.22em] text-blue-400 mb-3">
          Explore Archive
        </p>
        <h2 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
          Pilih Folder Portofolio
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10 lg:gap-12">
        {folders.map((folder, index) => (
          <motion.button
            key={folder.id}
            type="button"
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            onClick={() => onSelectFolder(folder.id)}
            className="group relative pt-10 text-left focus:outline-none cursor-pointer"
          >
            {/* Tab Atas Folder Diperbesar */}
            <div
              className={`w-36 sm:w-40 h-7 sm:h-8 rounded-t-2xl ${folder.tabColor} transition-transform duration-300 group-hover:-translate-y-1.5`}
            />

            {/* Badan Belakang Folder Diperbesar */}
            <div className="relative h-64 sm:h-72 rounded-b-3xl rounded-tr-3xl bg-slate-900 border border-white/15 p-6 sm:p-7 shadow-2xl transition-all duration-300 group-hover:border-blue-400/60 group-hover:shadow-blue-600/25">
              {/* Kartu-Kartu Kertas yang Menyembul Saat Hover */}
              <div className="absolute inset-x-5 sm:inset-x-6 top-4 flex justify-center gap-2.5 pointer-events-none">
                {folder.previewLabels.map((label, i) => (
                  <div
                    key={label}
                    style={{
                      transform: `rotate(${(i - 1) * 5}deg)`,
                    }}
                    className="w-1/3 h-32 sm:h-36 rounded-2xl bg-white/95 text-slate-800 p-2.5 sm:p-3 shadow-lg border border-slate-200 transition-all duration-300 group-hover:-translate-y-10 group-hover:shadow-xl"
                  >
                    <div className="w-8 h-2 rounded-full bg-blue-500 mb-2" />
                    <p className="text-xs sm:text-sm font-bold leading-snug line-clamp-2">
                      {label}
                    </p>
                  </div>
                ))}
              </div>

              {/* Flap Depan Folder Diperbesar */}
              <div
                className={`absolute inset-x-0 bottom-0 h-44 sm:h-48 rounded-3xl bg-gradient-to-br ${folder.accent} p-6 sm:p-7 flex flex-col justify-between shadow-xl transition-transform duration-300 origin-bottom group-hover:[transform:perspective(800px)_rotateX(-14deg)]`}
              >
                <div className="flex items-center justify-between">
                  <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center">
                    {folder.icon}
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-black/25 text-white text-xs sm:text-sm font-bold">
                    {folder.count} Items
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>

                <div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                    {folder.title}
                  </h3>
                  <p className="text-sm sm:text-base text-white/90 font-medium mt-1">
                    {folder.subtitle}
                  </p>
                </div>
              </div>
            </div>
          </motion.button>
        ))}
      </div>
    </section>
  );
};