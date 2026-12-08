import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Play,
  ExternalLink,
  CheckCircle2,
  X,
  ZoomIn,
  Calendar,
  Building2,
  Eye,
} from 'lucide-react';
import { PROJECTS_DATA, CREDENTIALS_DATA } from '../data/portfolioData';
import type { ProjectItem, CredentialItem } from '../types/portfolio';
import type { PortfolioTab } from './FolderSection';
import { TiltCard } from './TiltCard';

interface PortfolioSectionProps {
  activeTab: PortfolioTab;
  onTabChange: (tab: PortfolioTab) => void;
}

const GithubIcon: React.FC<{ className?: string }> = ({
  className = 'w-4 h-4',
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

const TABS: { id: PortfolioTab; label: string }[] = [
  { id: 'projects', label: 'Projects' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'awards', label: 'Awards & Competencies' },
];

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({
  activeTab,
  onTabChange,
}) => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [selectedCredential, setSelectedCredential] =
    useState<CredentialItem | null>(null);

  const filteredCredentials = CREDENTIALS_DATA.filter((item) =>
    activeTab === 'certificates'
      ? item.category === 'certificate'
      : item.category === 'award'
  );

  return (
    <section
      id="portfolio"
      className="pt-16 sm:pt-20 pb-16 px-4 sm:px-8 max-w-7xl mx-auto text-slate-900"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.55 }}
        className="text-center max-w-2xl mx-auto mb-8 sm:mb-10"
      >
        <span className="inline-block px-3.5 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-bold uppercase tracking-wider mb-3">
          Showcase
        </span>
        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
          Featured Works &amp; Credentials
        </h2>
        <p className="text-slate-600 text-sm sm:text-base mt-3">
          Kumpulan proyek pengembangan aplikasi web, sertifikasi pelatihan, serta
          pencapaian uji kompetensi.
        </p>
      </motion.div>

      <div className="flex justify-center mb-10 sm:mb-12">
        <div className="inline-flex flex-wrap justify-center gap-1.5 p-1.5 rounded-2xl bg-slate-200/80 border border-slate-300/70">
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onTabChange(tab.id)}
                className={`relative px-4 sm:px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                  isActive
                    ? 'text-white'
                    : 'text-slate-700 hover:text-blue-600'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="portfolioTabPill"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    className="absolute inset-0 rounded-xl bg-blue-600 shadow-md shadow-blue-600/25"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.22 }}
        >
          {activeTab === 'projects' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-7">
              {PROJECTS_DATA.map((project, idx) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: idx * 0.06 }}
                >
                  <TiltCard>
                    <article className="group h-full bg-white rounded-3xl border border-slate-200/90 overflow-hidden shadow-lg shadow-slate-900/5 hover:shadow-xl hover:border-blue-400/60 transition-all duration-300 flex flex-col">
                      <div
                        onClick={() => setSelectedProject(project)}
                        className="relative aspect-video bg-slate-900 overflow-hidden cursor-pointer"
                      >
                        {project.videoUrl ? (
                          <video
                            src={`${project.videoUrl}#t=0.5`}
                            muted
                            loop
                            playsInline
                            preload="metadata"
                            onMouseEnter={(e) => {
                              e.currentTarget.play().catch(() => {});
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.pause();
                              e.currentTarget.currentTime = 0.5;
                            }}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        ) : (
                          project.imageUrl && (
                            <img
                              src={project.imageUrl}
                              alt={project.title}
                              loading="lazy"
                              decoding="async"
                              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                          )
                        )}
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent flex items-end justify-between p-4">
                          <span className="text-[11px] font-semibold text-white/95 bg-black/60 px-2.5 py-1 rounded-lg">
                            {project.videoUrl
                              ? 'Klik untuk Demo Video'
                              : 'Klik untuk Detail Proyek'}
                          </span>
                          <span className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                            {project.videoUrl ? (
                              <Play className="w-4 h-4 fill-current ml-0.5" />
                            ) : (
                              <Eye className="w-4 h-4" />
                            )}
                          </span>
                        </div>
                      </div>

                      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                        <div>
                          <p className="text-xs font-bold text-blue-600 uppercase tracking-wider">
                            {project.subtitle}
                          </p>
                          <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 mt-1 leading-snug">
                            {project.title}
                          </h3>
                          <p className="text-slate-600 text-sm mt-2.5 line-clamp-3 leading-relaxed">
                            {project.description}
                          </p>

                          <div className="flex flex-wrap gap-1.5 mt-4">
                            {project.techStack.map((tech) => (
                              <span
                                key={tech}
                                className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-semibold border border-slate-200/80"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="pt-5 mt-5 border-t border-slate-100 flex items-center justify-between gap-3">
                          <button
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            className="inline-flex items-center gap-1.5 text-sm font-bold text-blue-600 hover:text-blue-700 cursor-pointer"
                          >
                            {project.videoUrl ? (
                              <>
                                <Play className="w-4 h-4" />
                                <span>Tonton Demo Lengkap</span>
                              </>
                            ) : (
                              <>
                                <Eye className="w-4 h-4" />
                                <span>Lihat Detail Proyek</span>
                              </>
                            )}
                          </button>

                          <div className="flex items-center gap-2">
                            {project.liveUrl && (
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="p-2 rounded-xl bg-blue-50 hover:bg-blue-600 text-blue-600 hover:text-white transition-colors"
                                aria-label="Buka Live Website"
                                title="Buka Live Website"
                              >
                                <ExternalLink className="w-4 h-4" />
                              </a>
                            )}

                            {project.githubUrl && (
                              <a
                                href={project.githubUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="p-2 rounded-xl bg-slate-100 hover:bg-slate-900 text-slate-700 hover:text-white transition-colors"
                                aria-label="Lihat GitHub"
                                title="Lihat GitHub"
                              >
                                <GithubIcon className="w-4 h-4" />
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </article>
                  </TiltCard>
                </motion.div>
              ))}
            </div>
          )}

          {(activeTab === 'certificates' || activeTab === 'awards') && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
              {filteredCredentials.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: idx * 0.06 }}
                >
                  <TiltCard>
                    <div
                      onClick={() => setSelectedCredential(item)}
                      className="group h-full bg-white rounded-3xl border border-slate-200/90 overflow-hidden shadow-md hover:shadow-xl hover:border-blue-400/60 transition-all duration-300 cursor-pointer flex flex-col"
                    >
                      <div className="relative h-52 sm:h-56 bg-slate-100 p-4 flex items-center justify-center overflow-hidden">
                        <img
                          src={item.imageUrl}
                          alt={item.title}
                          loading="lazy"
                          decoding="async"
                          className="max-h-full max-w-full object-contain rounded-lg shadow-sm transition-transform duration-300 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/20 transition-colors flex items-center justify-center">
                          <span className="opacity-0 group-hover:opacity-100 transition-opacity px-3.5 py-2 rounded-full bg-white text-slate-900 text-xs font-bold shadow-lg inline-flex items-center gap-1.5">
                            <ZoomIn className="w-4 h-4 text-blue-600" />
                            Perbesar Sertifikat
                          </span>
                        </div>
                      </div>

                      <div className="p-5 flex-1 flex flex-col justify-between">
                        <div>
                          <h3 className="text-base font-extrabold text-slate-900 leading-snug">
                            {item.title}
                          </h3>
                          <div className="mt-2.5 space-y-1 text-xs text-slate-600">
                            <p className="flex items-center gap-1.5 font-medium">
                              <Building2 className="w-3.5 h-3.5 text-blue-600 flex-shrink-0" />
                              <span>{item.issuer}</span>
                            </p>
                            <p className="flex items-center gap-1.5">
                              <Calendar className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                              <span>{item.date}</span>
                            </p>
                          </div>
                        </div>

                        {item.credentialNote && (
                          <div className="mt-4 pt-3 border-t border-slate-100">
                            <span className="inline-block text-[11px] font-bold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-lg">
                              {item.credentialNote}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </TiltCard>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 bg-slate-950/85 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200"
            >
              <div className="relative bg-slate-950 aspect-video overflow-hidden">
                {selectedProject.videoUrl ? (
                  <video
                    src={selectedProject.videoUrl}
                    controls
                    autoPlay
                    playsInline
                    className="w-full h-full object-contain"
                  />
                ) : (
                  selectedProject.imageUrl && (
                    <img
                      src={selectedProject.imageUrl}
                      alt={selectedProject.title}
                      className="w-full h-full object-cover"
                    />
                  )
                )}
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-3 right-3 sm:top-4 sm:right-4 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/75 hover:bg-black text-white flex items-center justify-center transition-colors cursor-pointer"
                  aria-label="Tutup modal proyek"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-5 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-blue-600">
                      {selectedProject.subtitle}
                    </p>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-1">
                      {selectedProject.title}
                    </h3>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    {selectedProject.liveUrl && (
                      <a
                        href={selectedProject.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-semibold transition-colors shadow-sm"
                      >
                        <span>Kunjungi Website</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}

                    {selectedProject.githubUrl && (
                      <a
                        href={selectedProject.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold transition-colors"
                      >
                        <GithubIcon className="w-4 h-4" />
                        <span>Repository GitHub</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>

                <p className="text-slate-600 text-sm sm:text-base mt-4 leading-relaxed">
                  {selectedProject.description}
                </p>

                <div className="mt-6">
                  <h4 className="text-sm font-bold text-slate-900 mb-3">
                    Fitur &amp; Kontribusi Utama:
                  </h4>
                  <ul className="space-y-2">
                    {selectedProject.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm text-slate-700"
                      >
                        <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-2 mt-6 pt-5 border-t border-slate-100">
                  {selectedProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-lg bg-blue-50 text-blue-700 text-xs font-bold"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {selectedCredential && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCredential(null)}
            className="fixed inset-0 z-50 bg-slate-950/85 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl max-w-3xl w-full p-4 sm:p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between gap-4 pb-3 sm:pb-4 border-b border-slate-100">
                <div>
                  <h3 className="text-sm sm:text-lg font-extrabold text-slate-900">
                    {selectedCredential.title}
                  </h3>
                  <p className="text-xs text-slate-500">
                    {selectedCredential.issuer} • {selectedCredential.date}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedCredential(null)}
                  className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="mt-4 bg-slate-100 rounded-2xl p-2 sm:p-3 flex items-center justify-center max-h-[72vh] overflow-hidden">
                <img
                  src={selectedCredential.imageUrl}
                  alt={selectedCredential.title}
                  className="max-h-[68vh] w-auto object-contain rounded-lg"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};