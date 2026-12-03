import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FileText,
  ChevronRight,
  Download,
  X,
  Phone,
  Mail,
  MapPin,
  Globe,
} from 'lucide-react';
import { PROFILE_DATA } from '../data/portfolioData';

interface AboutSectionProps {
  onViewProjects: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onViewProjects }) => {
  const [isCvOpen, setIsCvOpen] = useState(false);
  const cvPath = PROFILE_DATA.cvUrl || '/assets/cv/cv-ilham.pdf';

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
            <div
              className="absolute inset-x-4 bottom-6 top-10 rounded-full pointer-events-none opacity-80"
              style={{
                background:
                  'radial-gradient(circle, rgba(37,99,235,0.34) 0%, transparent 70%)',
              }}
            />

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

      {/* Modal Preview & Unduh CV */}
      <AnimatePresence>
        {isCvOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCvOpen(false)}
            className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-3 sm:p-5"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-slate-900 border border-white/15 rounded-2xl w-full max-w-4xl h-[88vh] flex flex-col overflow-hidden shadow-2xl"
            >
              {/* Header Modal */}
              <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 border-b border-white/10 gap-2 shrink-0">
                <div className="flex items-center gap-2.5 min-w-0">
                  <FileText className="w-5 h-5 text-blue-400 shrink-0" />
                  <h4 className="font-bold text-white text-xs sm:text-base truncate">
                    CV — {PROFILE_DATA.shortName}
                  </h4>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={cvPath}
                    download="CV_Moch_Ilham_Elsauma_Putra_Pratama.pdf"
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

              {/* Lembar Preview Dokumen CV (Responsif Desktop & Mobile) */}
              <div className="flex-1 overflow-y-auto bg-slate-950 p-3 sm:p-6">
                <article className="mx-auto max-w-[780px] bg-white text-slate-800 rounded-xl shadow-xl p-5 sm:p-9 space-y-5 text-left">
                  {/* Header CV */}
                  <header className="border-b-2 border-slate-900 pb-4">
                    <h1 className="text-lg sm:text-2xl font-extrabold tracking-tight text-slate-900 uppercase">
                      Moch Ilham Elsauma Putra Pratama
                    </h1>
                    <p className="text-xs sm:text-sm font-semibold text-blue-700 mt-0.5">
                      Mahasiswa S1 Sistem Informasi • Full-Stack Web Developer
                    </p>
                    <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-[11px] sm:text-xs text-slate-600 mt-2.5">
                      <span className="inline-flex items-center gap-1">
                        <Phone className="w-3.5 h-3.5 text-slate-500" />
                        0819-1250-9343
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Mail className="w-3.5 h-3.5 text-slate-500" />
                        elsauma31@gmail.com
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-slate-500" />
                        Baleendah, Kabupaten Bandung
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Globe className="w-3.5 h-3.5 text-slate-500" />
                        github.com/ybham99
                      </span>
                    </div>
                  </header>

                  {/* Ringkasan Profesional */}
                  <section className="space-y-1.5">
                    <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-900 border-b border-slate-200 pb-1">
                      Profil Singkat
                    </h2>
                    <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed">
                      Mahasiswa S1 Sistem Informasi di Universitas Terbuka Bandung dengan pengalaman praktis dalam pengembangan aplikasi web full-stack (React, TypeScript, Node.js, MySQL/PostgreSQL), operasional inventaris, serta administrasi data. Terbiasa bekerja secara terstruktur, komunikatif dalam tim, dan bertanggung jawab menyelesaikan target tepat waktu.
                    </p>
                  </section>

                  {/* Pengalaman Kerja & Magang */}
                  <section className="space-y-3">
                    <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-900 border-b border-slate-200 pb-1">
                      Pengalaman Kerja &amp; Magang
                    </h2>

                    <div className="space-y-1">
                      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between">
                        <h3 className="text-xs sm:text-[13px] font-bold text-slate-900">
                          Web Developer Intern (On-the-Job Training) — PT Fast Indo Talenta
                        </h3>
                        <span className="text-[11px] font-medium text-slate-500">
                          Nov 2026
                        </span>
                      </div>
                      <ul className="list-disc pl-4 space-y-0.5 text-xs sm:text-[13px] text-slate-700">
                        <li>
                          Mengembangkan alur registrasi peserta, navigasi responsif mobile, dan galeri dokumentasi pada platform web FITALENTA menggunakan React dan TypeScript.
                        </li>
                        <li>
                          Berkolaborasi dalam integrasi backend, penggabungan kode Git, serta penyusunan dokumentasi alur sistem.
                        </li>
                      </ul>
                    </div>

                    <div className="space-y-1">
                      <h3 className="text-xs sm:text-[13px] font-bold text-slate-900">
                        Daily Worker (Grocery &amp; E-Commerce) — PT Lion Superindo
                      </h3>
                      <ul className="list-disc pl-4 space-y-0.5 text-xs sm:text-[13px] text-slate-700">
                        <li>
                          Mengelola penataan dan ketersediaan stok barang divisi Grocery serta memproses pesanan layanan E-Commerce secara akurat.
                        </li>
                      </ul>
                    </div>

                    <div className="space-y-1">
                      <h3 className="text-xs sm:text-[13px] font-bold text-slate-900">
                        Praktik Kerja Lapangan (Inventory &amp; Data Entry) — PT Sinar Sosro
                      </h3>
                      <ul className="list-disc pl-4 space-y-0.5 text-xs sm:text-[13px] text-slate-700">
                        <li>
                          Melakukan penginputan data transaksi dan stock opname barang secara berkala untuk menjaga akurasi catatan gudang.
                        </li>
                      </ul>
                    </div>
                  </section>

                  {/* Pendidikan */}
                  <section className="space-y-2">
                    <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-900 border-b border-slate-200 pb-1">
                      Pendidikan
                    </h2>
                    <div className="flex flex-col sm:flex-row sm:justify-between text-xs sm:text-[13px]">
                      <div>
                        <p className="font-bold text-slate-900">
                          Universitas Terbuka Bandung
                        </p>
                        <p className="text-slate-600">S1 Sistem Informasi</p>
                      </div>
                      <span className="text-[11px] font-medium text-slate-500">
                        2024 – Sekarang
                      </span>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:justify-between text-xs sm:text-[13px]">
                      <div>
                        <p className="font-bold text-slate-900">
                          SMK BPPI Baleendah
                        </p>
                        <p className="text-slate-600">Sekolah Menengah Kejuruan</p>
                      </div>
                      <span className="text-[11px] font-medium text-slate-500">
                        2020 – 2023
                      </span>
                    </div>
                  </section>

                  {/* Pelatihan & Keahlian */}
                  <section className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-0.5">
                    <div className="space-y-1.5">
                      <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-900 border-b border-slate-200 pb-1">
                        Pelatihan
                      </h2>
                      <ul className="list-disc pl-4 space-y-1 text-xs sm:text-[13px] text-slate-700">
                        <li>
                          Pengembangan Web dengan Node.js &amp; React — BBPVP Bandung
                        </li>
                        <li>
                          Pelatihan Digital Marketing — LKP Kanira
                        </li>
                      </ul>
                    </div>

                    <div className="space-y-1.5">
                      <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-900 border-b border-slate-200 pb-1">
                        Keahlian Teknis
                      </h2>
                      <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed">
                        <strong className="text-slate-900">Web &amp; Database:</strong> HTML, CSS, Tailwind CSS, JavaScript, TypeScript, React, Node.js, MySQL, PostgreSQL, Git/GitHub.
                        <br />
                        <strong className="text-slate-900">Tools &amp; Office:</strong> VS Code, NetBeans, Microsoft Excel (pembukuan kas &amp; olah data), Microsoft Word, Canva.
                      </p>
                    </div>
                  </section>
                </article>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};