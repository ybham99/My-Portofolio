import React from 'react';
import { motion } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';

export type NavSectionId = 'home' | 'about' | 'portfolio' | 'contact';

interface NavbarProps {
  activeSection: NavSectionId;
  isLightMode: boolean;
  onNavigate: (id: NavSectionId) => void;
  isPlayingMusic: boolean;
  onToggleMusic: () => void;
}

const NAV_ITEMS: { id: NavSectionId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'contact', label: 'Contact' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  isLightMode,
  onNavigate,
  isPlayingMusic,
  onToggleMusic,
}) => {
  return (
    <header className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-auto max-w-[95vw]">
      <nav
        aria-label="Navigasi Utama"
        className={`relative flex items-center gap-1 sm:gap-2 px-2.5 py-2 rounded-full border backdrop-blur-xl transition-all duration-500 ${
          isLightMode
            ? 'bg-white/85 border-slate-200/90 shadow-lg shadow-slate-900/10'
            : 'bg-slate-900/75 border-white/15 shadow-2xl shadow-black/50'
        }`}
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeSection === item.id;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`relative px-3.5 sm:px-5 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-colors duration-300 cursor-pointer ${
                isActive
                  ? 'text-white'
                  : isLightMode
                  ? 'text-slate-700 hover:text-blue-600'
                  : 'text-slate-200 hover:text-white'
              }`}
            >
              {/* Karakter Maskot Mengikuti Tab Aktif */}
              {isActive && (
                <motion.div
                  layoutId="navMascot"
                  transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                  className="absolute -top-6 left-1/2 -translate-x-1/2 pointer-events-none select-none"
                >
                  <div className="relative w-7 h-6 bg-white rounded-t-full rounded-b-lg shadow-md border border-slate-200 flex items-center justify-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-900 animate-pulse" />
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-900 animate-pulse" />
                  </div>
                </motion.div>
              )}

              {/* Pill Latar Biru Aktif */}
              {isActive && (
                <motion.span
                  layoutId="activeNavPill"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  className="absolute inset-0 rounded-full bg-blue-600 shadow-md shadow-blue-600/35 -z-10"
                />
              )}

              <span className="relative z-10">{item.label}</span>
            </button>
          );
        })}

        {/* Pemisah Tipis */}
        <span
          className={`h-5 w-px mx-0.5 sm:mx-1 ${
            isLightMode ? 'bg-slate-300' : 'bg-white/15'
          }`}
        />

        {/* Tombol Play / Pause Musik */}
        <button
          type="button"
          onClick={onToggleMusic}
          title={isPlayingMusic ? 'Jeda Musik' : 'Putar Musik'}
          aria-label={isPlayingMusic ? 'Jeda Musik' : 'Putar Musik'}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer shrink-0 ${
            isPlayingMusic
              ? 'bg-blue-600 text-white shadow-md shadow-blue-600/25'
              : isLightMode
              ? 'bg-slate-200/80 text-slate-700 hover:bg-slate-300/80'
              : 'bg-white/10 text-slate-200 hover:bg-white/20'
          }`}
        >
          {isPlayingMusic ? (
            <>
              <span className="flex items-end gap-0.5 h-3">
                <motion.span
                  animate={{ height: ['35%', '100%', '45%'] }}
                  transition={{ repeat: Infinity, duration: 0.6, ease: 'easeInOut' }}
                  className="w-0.5 bg-white rounded-full"
                />
                <motion.span
                  animate={{ height: ['90%', '30%', '100%'] }}
                  transition={{ repeat: Infinity, duration: 0.5, ease: 'easeInOut' }}
                  className="w-0.5 bg-white rounded-full"
                />
                <motion.span
                  animate={{ height: ['40%', '95%', '35%'] }}
                  transition={{ repeat: Infinity, duration: 0.7, ease: 'easeInOut' }}
                  className="w-0.5 bg-white rounded-full"
                />
              </span>
              <Volume2 className="w-3.5 h-3.5" />
            </>
          ) : (
            <VolumeX className="w-3.5 h-3.5" />
          )}
        </button>
      </nav>
    </header>
  );
};