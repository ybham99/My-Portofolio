import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, ChevronRight, Download, X } from 'lucide-react';
import { PROFILE_DATA } from '../data/portfolioData';

interface AboutSectionProps {
  onViewProjects: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onViewProjects }) => {
  const [isCvOpen, setIsCvOpen] = useState(false);

  return (
    <section
      id="about"
      className="relative pt-16 pb-20 px-4 sm:px-8 max-w-7xl mx-auto overflow-hidden"
    >
      {/* Judul Besar About Me */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-10 sm:mb-14"
      >
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white">
          About Me
        </h2>
      </motion.div>

      {/* Grid 3 Kolom */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
        {/* Kolom Kiri: Sapaan, Nama Lengkap & Tombol View CV */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
          className="lg:col-span-4 text-center lg:text-left space-y-5 order-2 lg:order-1"
        >
          <div>
            <p className="text-xl sm:text-2xl font-bold text-blue-500 mb-1">
              {PROFILE_DATA.greeting}
            </p>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight tracking-tight">
              {PROFILE_DATA.fullName}
            </h3>
            <p className="text-sm text-slate-400 mt-2 font-medium">
              {PROFILE_DATA.role}
            </p>
          </div>

          <div className="pt-1 flex justify-center lg:justify-start">
            <button
              type="button"
              onClick={() => setIsCvOpen(true)}
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 active:scale-[0.98] text-white font-semibold text-sm shadow-lg shadow-blue-600/30 transition-all cursor-pointer"
            >
              <FileText className="w-4 h-4" />
              <span>View CV</span>
            </button>
          </div>
        </motion.div>

        {/* Kolom Tengah: Foto Profil Utama (Diperbesar & Tanpa Ruang Kosong Berlebih) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-4 flex justify-center order-1 lg:order-2"
        >
          <div className="relative w-80 sm:w-[370px] md:w-[430px] h-[410px] sm:h-[465px] md:h-[495px] flex items-end justify-center group">
            {/* Ambient Glow di Belakang Foto */}
            <div className="absolute inset-x-6 bottom-8 top-12 rounded-full bg-blue-600/25 blur-3xl group-hover:bg-blue-500/35 transition-colors duration-500 pointer-events-none" />

            {/* Wadah Crop Proporsional dengan Pudar Transparan di Bagian Bawah */}
            <div
              style={{
                WebkitMaskImage:
                  'linear-gradient(to bottom, #000000 76%, transparent 100%)',
                maskImage:
                  'linear-gradient(to bottom, #000000 76%, transparent 100%)',
              }}
              className="relative w-full h-full overflow-hidden flex items-end justify-center"
            >
              <img
                src={PROFILE_DATA.profileMain}
                alt={PROFILE_DATA.fullName}
                className="w-[130%] max-w-none h-[150%] object-cover object-top -translate-y-4 transition-transform duration-500 group-hover:scale-[1.03] drop-shadow-[0_14px_28px_rgba(0,0,0,0.75)] select-none"
              />
            </div>
          </div>
        </motion.div>

        {/* Kolom Kanan: Deskripsi Singkat & Tombol View Projects */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
          className="lg:col-span-4 text-center lg:text-left space-y-6 order-3"
        >
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            {PROFILE_DATA.bio}
          </p>

          <div className="flex justify-center lg:justify-start">
            <button
              type="button"
              onClick={onViewProjects}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 active:scale-[0.98] text-white font-semibold text-sm shadow-lg shadow-blue-600/30 transition-all cursor-pointer group"
            >
              <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              <span>View Projects</span>
            </button>
          </div>
        </motion.div>
      </div>

      {/* Modal Preview & Unduh CV PDF */}
      <AnimatePresence>
        {isCvOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCvOpen(false)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-slate-900 border border-white/15 rounded-2xl w-full max-w-4xl h-[85vh] flex flex-col overflow-hidden shadow-2xl"
            >
              {/* Header Modal */}
              <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
                <div className="flex items-center gap-2.5">
                  <FileText className="w-5 h-5 text-blue-400" />
                  <h4 className="font-bold text-white text-sm sm:text-base">
                    Curriculum Vitae — {PROFILE_DATA.shortName}
                  </h4>
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href={PROFILE_DATA.cvUrl}
                    download="CV_MOCH_ILHAM_ELSAUMA_PUTRA_PRATAMA.pdf"
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs sm:text-sm font-semibold transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download PDF</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setIsCvOpen(false)}
                    className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                    aria-label="Tutup modal CV"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* PDF Viewer */}
              <div className="flex-1 bg-slate-950">
                <iframe
                  src={PROFILE_DATA.cvUrl}
                  title="Preview CV Moch Ilham Elsauma Putra Pratama"
                  className="w-full h-full border-0"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};