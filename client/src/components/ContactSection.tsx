import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Send,
  MapPin,
  Mail,
  MessageSquare,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
} from 'lucide-react';
import { PROFILE_DATA, SOCIAL_LINKS } from '../data/portfolioData';

const InstagramIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const GithubIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

interface GuestbookComment {
  id: string;
  name: string;
  role?: string;
  message: string;
  createdAt: string;
}

export const ContactSection: React.FC = () => {
  // State Contact Form
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [contactStatus, setContactStatus] = useState<{
    type: 'idle' | 'loading' | 'success' | 'error';
    text?: string;
  }>({ type: 'idle' });

  // State Guestbook / Komentar
  const [comments, setComments] = useState<GuestbookComment[]>([]);
  const [commentForm, setCommentForm] = useState({
    name: '',
    role: '',
    message: '',
  });
  const [isPostingComment, setIsPostingComment] = useState(false);

  useEffect(() => {
    fetch('/api/comments')
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data: GuestbookComment[]) => setComments(data))
      .catch(() => {
        // Fallback tampilan awal jika server backend belum dinyalakan
        setComments([
          {
            id: 'welcome-1',
            name: 'Ilham',
            role: 'Owner',
            message:
              'Halo! Terima kasih sudah berkunjung ke website portofolio saya. Silakan tinggalkan jejak atau masukan di sini!',
            createdAt: new Date().toISOString(),
          },
        ]);
      });
  }, []);

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setContactStatus({ type: 'loading' });

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(contactForm),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || 'Gagal mengirim pesan.');
      }

      setContactStatus({
        type: 'success',
        text: 'Pesan berhasil dikirim! Terima kasih telah menghubungi saya.',
      });
      setContactForm({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      setContactStatus({
        type: 'error',
        text:
          error instanceof Error
            ? error.message
            : 'Pastikan server backend Node.js berjalan.',
      });
    }
  };

  const handleCommentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentForm.name.trim() || !commentForm.message.trim()) return;

    setIsPostingComment(true);
    try {
      const res = await fetch('/api/comments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(commentForm),
      });

      if (res.ok) {
        const created: GuestbookComment = await res.json();
        setComments((prev) => [created, ...prev]);
        setCommentForm({ name: '', role: '', message: '' });
      }
    } finally {
      setIsPostingComment(false);
    }
  };

  return (
    <section
      id="contact"
      className="pt-16 pb-24 px-4 sm:px-8 max-w-7xl mx-auto text-slate-900"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-2xl mx-auto mb-14"
      >
        <span className="inline-block px-3.5 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-bold uppercase tracking-wider mb-3">
          Contact & Guestbook
        </span>
        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
          Let&apos;s Connect
        </h2>
        <p className="text-slate-600 text-sm sm:text-base mt-3">
          Tertarik berdiskusi seputar proyek web, peluang magang, atau
          kolaborasi? Kirim pesan langsung atau tinggalkan komentar di bawah.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Kolom Kiri: Form Kirim Pesan */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-6 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-xl shadow-slate-900/5"
        >
          <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900">
            Kirim Pesan Langsung
          </h3>
          <div className="flex flex-wrap gap-4 mt-2 mb-6 text-xs text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-blue-600" />
              {PROFILE_DATA.email}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-blue-600" />
              {PROFILE_DATA.location}
            </span>
          </div>

          <form onSubmit={handleContactSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Nama Lengkap *
                </label>
                <input
                  type="text"
                  required
                  value={contactForm.name}
                  onChange={(e) =>
                    setContactForm({ ...contactForm, name: e.target.value })
                  }
                  placeholder="Masukkan nama Anda"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-blue-600 focus:bg-white transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Alamat Email *
                </label>
                <input
                  type="email"
                  required
                  value={contactForm.email}
                  onChange={(e) =>
                    setContactForm({ ...contactForm, email: e.target.value })
                  }
                  placeholder="nama@email.com"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-blue-600 focus:bg-white transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Subjek
              </label>
              <input
                type="text"
                value={contactForm.subject}
                onChange={(e) =>
                  setContactForm({ ...contactForm, subject: e.target.value })
                }
                placeholder="Kolaborasi Proyek / Kesempatan Kerja"
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-blue-600 focus:bg-white transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Pesan *
              </label>
              <textarea
                rows={4}
                required
                value={contactForm.message}
                onChange={(e) =>
                  setContactForm({ ...contactForm, message: e.target.value })
                }
                placeholder="Tuliskan pesan Anda di sini..."
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-blue-600 focus:bg-white transition-colors resize-none"
              />
            </div>

            {contactStatus.type === 'success' && (
              <div className="flex items-center gap-2 p-3 rounded-xl bg-emerald-50 text-emerald-700 text-xs font-semibold">
                <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                <span>{contactStatus.text}</span>
              </div>
            )}

            {contactStatus.type === 'error' && (
              <div className="flex items-center gap-2 p-3 rounded-xl bg-rose-50 text-rose-700 text-xs font-semibold">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{contactStatus.text}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={contactStatus.type === 'loading'}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-60 text-white font-bold text-sm shadow-lg shadow-blue-600/25 transition-all cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>
                {contactStatus.type === 'loading'
                  ? 'Mengirim...'
                  : 'Kirim Pesan'}
              </span>
            </button>
          </form>
        </motion.div>

        {/* Kolom Kanan: Kartu Find Me + Guestbook */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-6 space-y-6"
        >
          {/* Kartu Find Me dengan Foto Kasual */}
          <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/90 shadow-xl shadow-slate-900/5 overflow-hidden">
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
              <div className="sm:col-span-7 space-y-4">
                <div>
                  <h3 className="text-xl font-extrabold text-slate-900">
                    Find Me On
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Ikuti perkembangan proyek kode dan aktivitas saya melalui
                    platform berikut:
                  </p>
                </div>

                <div className="space-y-3">
                  {SOCIAL_LINKS.map((soc) => (
                    <a
                      key={soc.id}
                      href={soc.url}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 hover:bg-blue-600 text-slate-800 hover:text-white border border-slate-200/80 hover:border-blue-600 transition-all group"
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-9 h-9 rounded-xl bg-white text-slate-900 flex items-center justify-center shadow-sm">
                          {soc.platform === 'Instagram' ? (
                            <InstagramIcon className="w-4 h-4 text-pink-600" />
                          ) : (
                            <GithubIcon className="w-4 h-4 text-slate-900" />
                          )}
                        </span>
                        <div>
                          <p className="text-sm font-bold leading-none">
                            {soc.platform}
                          </p>
                          <p className="text-xs text-slate-500 group-hover:text-blue-100 mt-1">
                            {soc.handle}
                          </p>
                        </div>
                      </div>
                      <ExternalLink className="w-4 h-4 opacity-60 group-hover:opacity-100" />
                    </a>
                  ))}
                </div>
              </div>

              {/* Foto Kasual Editorial */}
              <div className="sm:col-span-5">
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-md border-2 border-amber-100">
                  <img
                    src={PROFILE_DATA.casualPhoto}
                    alt="Ilham Casual Portrait"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
                </div>
              </div>
            </div>
          </div>

          {/* Kartu Guestbook / Komentar Pengunjung */}
          <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/90 shadow-xl shadow-slate-900/5">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-blue-600" />
                <h3 className="text-lg font-extrabold text-slate-900">
                  Guestbook ({comments.length})
                </h3>
              </div>
              <span className="text-[11px] font-semibold text-slate-400">
                Powered by Node.js API
              </span>
            </div>

            <form onSubmit={handleCommentSubmit} className="space-y-3 mb-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <input
                  type="text"
                  required
                  value={commentForm.name}
                  onChange={(e) =>
                    setCommentForm({ ...commentForm, name: e.target.value })
                  }
                  placeholder="Nama Anda *"
                  className="px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm focus:outline-none focus:border-blue-600"
                />
                <input
                  type="text"
                  value={commentForm.role}
                  onChange={(e) =>
                    setCommentForm({ ...commentForm, role: e.target.value })
                  }
                  placeholder="Peran (misal: Recruiter / Teman)"
                  className="px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm focus:outline-none focus:border-blue-600"
                />
              </div>

              <div className="flex gap-2">
                <input
                  type="text"
                  required
                  value={commentForm.message}
                  onChange={(e) =>
                    setCommentForm({ ...commentForm, message: e.target.value })
                  }
                  placeholder="Tulis ucapan atau feedback singkat..."
                  className="flex-1 px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm focus:outline-none focus:border-blue-600"
                />
                <button
                  type="submit"
                  disabled={isPostingComment}
                  className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-blue-600 text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap"
                >
                  {isPostingComment ? '...' : 'Kirim'}
                </button>
              </div>
            </form>

            {/* Daftar Komentar */}
            <div className="space-y-3 max-h-56 overflow-y-auto pr-1">
              {comments.map((c) => (
                <div
                  key={c.id}
                  className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-blue-600 text-white text-[11px] font-bold flex items-center justify-center uppercase">
                        {c.name.charAt(0)}
                      </span>
                      <span className="text-xs font-bold text-slate-900">
                        {c.name}
                      </span>
                      {c.role && (
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-blue-100 text-blue-700">
                          {c.role}
                        </span>
                      )}
                    </div>
                    <span className="text-[10px] text-slate-400">
                      {new Date(c.createdAt).toLocaleDateString('id-ID', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                    {c.message}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};