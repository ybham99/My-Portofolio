import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, ChevronRight, Download, ExternalLink, X } from 'lucide-react';
import { PROFILE_DATA } from '../data/portfolioData';

interface AboutSectionProps {
  onViewProjects: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onViewProjects }) => {
  const [isCvOpen, setIsCvOpen] = useState(false);

  return (
    <section
      id="about"
      className="relative pt-14 sm:pt-16 pb-16 sm:pb-20 px-4 sm:px-8 max-w-7xl mx-auto overflow-hidden"
    >
      {/* Judul Besar About Me */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.55 }}
        className="text-center mb-8 sm:mb-14"
      >
        <h2 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white">
          About Me
        </h2>
      </motion.div>

      {/* Grid 3 Kolom */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
        {/* Kolom Kiri: Sapaan, Nama Lengkap & Tombol View CV */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="lg:col-span-4 text-center lg:text-left space-y-4 sm:space-y-5 order-2 lg:order-1"
        >
          <div>
            <p className="text-lg sm:text-2xl font-bold text-blue-500 mb-1">
              {PROFILE_DATA.greeting}
            </p>
            <h3 className="text-2xl sm:text-4xl font-extrabold text-white leading-tight tracking-tight">
              {PROFILE_DATA.fullName}
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 mt-2 font-medium">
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

        {/* Kolom Tengah: Foto Profil Utama */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-4 flex justify-center order-1 lg:order-2"
        >
          <div className="relative w-64 sm:w-[360px] md:w-[420px] h-[310px] sm:h-[450px] md:h-[490px] flex items-end justify-center group">
            {/* Ambient Glow Ringan Tanpa CSS Blur Berat */}
            <div
              className="absolute inset-x-4 bottom-6 top-10 rounded-full pointer-events-none opacity-80"
              style={{
                background:
                  'radial-gradient(circle, rgba(37,99,235,0.34) 0%, transparent 70%)',
              }}
            />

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
                loading="lazy"
                decoding="async"
                className="w-[128%] max-w-none h-[148%] object-cover object-top -translate-y-3 sm:-translate-y-4 transition-transform duration-500 group-hover:scale-[1.03] drop-shadow-[0_12px_24px_rgba(0,0,0,0.7)] select-none"
              />
            </div>
          </div>
        </motion.div>

        {/* Kolom Kanan: Deskripsi Singkat & Tombol View Projects */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="lg:col-span-4 text-center lg:text-left space-y-5 sm:space-y-6 order-3"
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
            className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-slate-900 border border-white/15 rounded-2xl w-full max-w-4xl sm:h-[85vh] flex flex-col overflow-hidden shadow-2xl"
            >
              {/* Header Modal */}
              <div className="flex items-center justify-between px-4 sm:px-5 py-3.5 sm:py-4 border-b border-white/10 gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  <FileText className="w-5 h-5 text-blue-400 shrink-0" />
                  <h4 className="font-bold text-white text-xs sm:text-base truncate">
                    CV — {PROFILE_DATA.shortName}
                  </h4>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={PROFILE_DATA.cvUrl}
                    download="CV_MOCH_ILHAM_ELSAUMA_PUTRA_PRATAMA.pdf"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs sm:text-sm font-semibold transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download</span>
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

              {/* Tampilan Khusus Mobile (Karena iframe PDF sering blank di browser HP) */}
              <div className="flex sm:hidden flex-col items-center justify-center text-center p-8 space-y-4 bg-slate-950">
                <div className="w-14 h-14 rounded-2xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400">
                  <FileText className="w-7 h-7" />
                </div>
                <div>
                  <h5 className="text-base font-bold text-white">
                    Curriculum Vitae (PDF)
                  </h5>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                    Buka dokumen langsung di tab baru atau unduh file PDF untuk
                    melihat detail lengkap CV.
                  </p>
                </div>
                <div className="flex flex-col w-full gap-2.5 pt-2">
                  <a
                    href={PROFILE_DATA.cvUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-blue-600 text-white text-sm font-bold"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Buka CV di Browser</span>
                  </a>
                  <a
                    href={PROFILE_DATA.cvUrl}
                    download="CV_MOCH_ILHAM_ELSAUMA_PUTRA_PRATAMA.pdf"
                    className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-white/10 text-slate-200 text-sm font-semibold"
                  >
                    <Download className="w-4 h-4" />
                    <span>Unduh File PDF</span>
                  </a>
                </div>
              </div>

              {/* PDF Viewer untuk Tablet & Desktop */}
              <div className="hidden sm:block flex-1 bg-slate-950">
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