import type {
  TimelineItem,
  ProjectItem,
  CredentialItem,
  GalleryPhoto,
  SocialLink,
} from '../types/portfolio';

export const PROFILE_DATA = {
  greeting: "Hi, I'm",
  fullName: 'Moch Ilham Elsauma Putra Pratama',
  shortName: 'Ilham',
  role: 'Information Systems Student & Full-Stack Web Developer',
  location: 'Baleendah, Kabupaten Bandung',
  email: 'elsauma31@gmail.com',
  bio: 'Sebagai mahasiswa S1 Sistem Informasi di Universitas Terbuka, saya berfokus pada pengembangan aplikasi web modern menggunakan React, TypeScript, dan Node.js yang tidak hanya fungsional, tetapi juga menghadirkan antarmuka responsif dan interaktif.',
  heroBg: '/assets/hero/hero-bg.png',
  profileMain: '/assets/hero/profile-main.png',
  casualPhoto: '/assets/hero/casual-findme.png',
  cvUrl: '/assets/cv/cv-ilham.pdf',
};

export const EDUCATION_DATA: TimelineItem[] = [
  {
    id: 'edu-ut',
    institution: 'Universitas Terbuka Bandung',
    role: 'S1 Sistem Informasi',
    period: '2024 – Sekarang',
    category: 'Undergraduate',
    logo: '/assets/logos/ut.webp',
  },
  {
    id: 'edu-smk',
    institution: 'SMK BPPI Baleendah',
    role: 'Rekayasa Perangkat Lunak (RPL)',
    period: '2020 – 2023',
    category: 'Vocational High School',
    logo: '/assets/logos/smk-bppi.png',
  },
];

export const EXPERIENCE_DATA: TimelineItem[] = [
  {
    id: 'exp-fitalenta',
    institution: 'PT Fast Indo Talenta',
    role: 'Web Development Intern (OJT)',
    period: 'Nov 2026',
    category: 'Internship',
    logo: '/assets/logos/fitalenta.jpg',
  },
  {
    id: 'exp-hima',
    institution: 'HIMA Prodi Sistem Informasi UT Bandung',
    role: 'Pengurus (Board Member)',
    period: '2026 – Sekarang',
    category: 'Organization',
    logo: '/assets/logos/hima.jpg',
  },
  {
    id: 'exp-bbpvp',
    institution: 'BBPVP Bandung (Kemnaker RI)',
    role: 'Pelatihan Pengembangan Web Node.js & React',
    period: 'Sep – Okt 2026',
    category: 'Vocational Training',
    logo: '/assets/logos/bbpvp.png',
  },
  {
    id: 'exp-superindo',
    institution: 'PT Lion Superindo',
    role: 'Daily Worker — Grocery & E-Commerce',
    period: '2025',
    category: 'Work Experience',
    logo: '/assets/logos/superindo.webp',
  },
  {
    id: 'exp-kanira',
    institution: 'Disnaker Kab. Bandung & LKP Kanira',
    role: 'Pelatihan Kejuruan Digital Marketing',
    period: 'Jul – Agu 2024',
    category: 'Training',
    logo: '/assets/logos/kanira.png',
  },
  {
    id: 'exp-sosro',
    institution: 'PT Sinar Sosro',
    role: 'Praktek Kerja Lapangan — Input & Opname Barang',
    period: 'Okt – Des 2022',
    category: 'Internship',
    logo: '/assets/logos/sosro.jfif',
  },
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'proj-kidowear',
    title: 'Kidowear — E-Commerce Pakaian Anak',
    subtitle: 'Front-End E-Commerce Web Prototype',
    description:
      'Kidowear adalah prototipe aplikasi web e-commerce pakaian anak usia 0–12 tahun berbasis front-end yang dirancang untuk memberikan pengalaman belanja yang ramah orang tua, responsif di perangkat seluler maupun desktop, serta dilengkapi fitur eksplorasi rak baju interaktif dan panduan ukuran yang jelas.',
    imageUrl: '/assets/projects/toko-baju.png',
    techStack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
    highlights: [
      'Eksplorasi katalog & rak baju anak usia 0–12 tahun secara interaktif',
      'Panduan ukuran (size guide) yang jelas dan ramah bagi orang tua',
      'Tampilan responsif optimal di perangkat mobile maupun desktop',
    ],
    liveUrl: 'https://kidowear-proyek-toko-baju.vercel.app/',
    githubUrl: 'https://github.com/ybham99',
  },
  {
    id: 'proj-pdwk',
    title: 'PDWK — Pendataan Warga Komplek',
    subtitle: 'Residential Population Data Platform',
    description:
      'Platform aplikasi web untuk mendigitalisasi proses pencatatan, pembaruan, dan verifikasi data kependudukan rumah tangga secara berkala (triwulanan) di lingkungan komplek perumahan / tingkat RW.',
    imageUrl: '/assets/projects/pdwk.png',
    techStack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'MySQL'],
    highlights: [
      'Digitalisasi pencatatan dan pembaruan data rumah tangga per triwulan',
      'Alur verifikasi data kependudukan terstruktur untuk pengurus tingkat RW',
      'Antarmuka modern dan responsif untuk kemudahan akses warga maupun admin',
    ],
    liveUrl: 'https://pdwk-pendataan-warga-komplek.vercel.app',
    githubUrl: 'https://github.com/ybham99',
  },
  {
    id: 'proj-fitalenta-portal',
    title: 'FITALENTA Corporate & Talent Portal',
    subtitle: 'Full-Stack Web Platform',
    description:
      'Pengembangan antarmuka utama platform FITALENTA yang mencakup Hero Banner dinamis, statistik dampak, katalog program karier Jepang (Reguler, Asrama, Hybrid, Fast Track, Gijinkoku), rincian biaya, serta modul Blog, Galeri, dan Events.',
    videoUrl: '/assets/projects/fitalenta-desktop.mp4',
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Prisma', 'Git'],
    highlights: [
      'Katalog program karier lengkap dengan simulasi rincian biaya & timeline',
      'Pencarian & paginasi katalog Events dan artikel Blog',
      'Kolaborasi pengembangan tim melalui alur Git branching',
    ],
    githubUrl: 'https://github.com/ybham99',
  },
  {
    id: 'proj-fitalenta-stepper',
    title: 'FITALENTA Multi-Step Registration & Dashboard',
    subtitle: 'Interactive Onboarding & Status Tracker',
    description:
      'Sistem alur pendaftaran peserta bertahap (step-by-step wizard) dengan validasi formulir, unggah foto profil, dan dashboard pemantauan progres 6 tahap keberangkatan peserta.',
    videoUrl: '/assets/projects/fitalenta-stepper.mp4',
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Form Validation'],
    highlights: [
      'Panduan alur registrasi interaktif dengan indikator langkah real-time',
      'Upload & preview foto profil peserta langsung di browser',
      'Simulasi progres 6 tahap dari Registrasi hingga Take Off',
    ],
    githubUrl: 'https://github.com/ybham99',
  },
  {
    id: 'proj-fitalenta-mobile',
    title: 'FITALENTA Mobile-First Responsive UI',
    subtitle: 'Adaptive Mobile Navigation & Drawer',
    description:
      'Optimalisasi pengalaman pengguna perangkat mobile pada platform FITALENTA menggunakan floating bottom navigation bar, bottom-sheet program selector, dan mobile drawer menu.',
    videoUrl: '/assets/projects/fitalenta-mobile.mp4',
    techStack: ['React', 'Tailwind CSS', 'Responsive Design', 'UI/UX'],
    highlights: [
      'Floating bottom navigation bar untuk akses cepat di layar sentuh',
      'Komponen bottom-sheet interaktif untuk pemilihan program',
      'Tata letak adaptif lintas ukuran layar smartphone dan tablet',
    ],
    githubUrl: 'https://github.com/ybham99',
  },
];

export const CREDENTIALS_DATA: CredentialItem[] = [
  {
    id: 'cert-ojt',
    title: 'Sertifikat Internship Web Development (OJT Batch 5)',
    issuer: 'PT Fast Indo Talenta',
    date: 'November 2026',
    category: 'certificate',
    imageUrl: '/assets/certificates/ojt-fitalenta.webp',
    credentialNote: 'Predikat: Baik (20 Hari Kerja)',
  },
  {
    id: 'cert-dm',
    title: 'Pelatihan Kejuruan Digital Marketing',
    issuer: 'Dinas Ketenagakerjaan Kab. Bandung & LKP Kanira',
    date: '31 Agustus 2024',
    category: 'certificate',
    imageUrl: '/assets/certificates/digital-marketing.webp',
    credentialNote: 'Nomor: 500.15.4/656-Lattas/2024',
  },
  {
    id: 'cert-prakerin',
    title: 'Sertifikat Praktek Kerja Industri (PRAKERIN)',
    issuer: 'PT Sinar Sosro & SMK BPPI Baleendah',
    date: '16 Juni 2023',
    category: 'certificate',
    imageUrl: '/assets/certificates/prakerin-sosro.jpg',
    credentialNote: 'Predikat: Sangat Baik (Nilai Sidang: 89,50)',
  },
  {
    id: 'award-sanubari',
    title: 'Sertifikat Penghargaan Divisi Acara — SANUBARI 2026',
    issuer: 'Universitas Terbuka Bandung',
    date: '26 September 2026',
    category: 'award',
    imageUrl: '/assets/certificates/sanubari.webp',
    credentialNote: 'Panitia Kegiatan SANUBARI 2026',
  },
  {
    id: 'award-ukk',
    title: 'Sertifikat Uji Kompetensi Keahlian — Rekayasa Perangkat Lunak',
    issuer: 'Axioo Class Program (PT Mabito Karya)',
    date: '5 April 2023',
    category: 'award',
    imageUrl: '/assets/certificates/ukk-axioo.jpg',
    credentialNote: 'Predikat: Istimewa — Aplikasi Pelaporan Pengaduan Masyarakat',
  },
  {
    id: 'award-transkrip',
    title: 'Daftar Kompetensi & Transkrip Nilai Axioo Class Program',
    issuer: 'Axioo Class Program',
    date: 'April 2023',
    category: 'award',
    imageUrl: '/assets/certificates/transkrip-axioo.webp',
    credentialNote: 'Nilai Akhir: 92,10 (Istimewa — 13 Unit Kompetensi)',
  },
  {
    id: 'sanubari-2025-divisi-acara',
    title:
      'Panitia Divisi Acara — SANUBARI 2025 (Silaturahmi, Kolaborasi, dan Inspirasi)',
    issuer: 'Sistem Informasi — Universitas Terbuka Bandung',
    date: '14 September 2025',
    category: 'certificate',
    imageUrl: '/assets/certificates/sanubaridivacara.webp',
    credentialNote:
      'Sertifikat penghargaan sebagai Divisi Acara pada kegiatan SANUBARI 2025 (Silaturahmi, Kolaborasi, dan Inspirasi) yang diselenggarakan oleh Program Studi Sistem Informasi Universitas Terbuka Bandung.',
  },
];

export const GALLERY_DATA: GalleryPhoto[] = [
  {
    id: 'gal-1',
    src: '/assets/gallery/dok1.jpg',
    caption: 'Pelatihan Web Development Node.js & React — BBPVP Bandung',
    rotation: -2.5,
  },
  {
    id: 'gal-2',
    src: '/assets/gallery/dok2.jpg',
    caption: 'Tim OJT Web Development — PT Fast Indo Talenta',
    rotation: 2,
  },
  {
    id: 'gal-3',
    src: '/assets/gallery/dok4.jpg',
    caption: 'Kebersamaan Peserta Pelatihan BBPVP Bandung',
    rotation: -1.5,
  },
  {
    id: 'gal-4',
    src: '/assets/gallery/dok6.webp',
    caption: 'Sesi Kolaborasi & Review Fitur FITALENTA',
    rotation: 2.5,
  },
  {
    id: 'gal-5',
    src: '/assets/gallery/dok9.webp',
    caption: 'Sesi Foto Bersama Instruktur BBPVP Bandung',
    rotation: -2,
  },
  {
    id: 'gal-6',
    src: '/assets/gallery/dok10.webp',
    caption: 'Diskusi Pengembangan Frontend & Backend OJT',
    rotation: 1.5,
  },
  {
    id: 'gal-7',
    src: '/assets/gallery/dok12.webp',
    caption: 'Momen Penutupan Kelas Web Development BBPVP',
    rotation: -1.5,
  },
  {
    id: 'gal-logics-sanubari',
    src: '/assets/gallery/Dem (1).webp',
    caption: 'Logics Series 2 — Sanubari SI HIMA Sistem Informasi UT Bandung',
  },
  {
    id: 'gal-kewirausahaan-ut',
    src: '/assets/gallery/Dem.webp',
    caption: 'Pelatihan Kewirausahaan Mahasiswa — Universitas Terbuka Bandung',
  },
  {
    id: 'gal-pkl-sosro-1',
    src: '/assets/gallery/IMG-20221003-WA0043.jpg',
    caption: 'Praktik Kerja Lapangan (PKL) — PT Sinar Sosro KPW Jabar',
  },
  {
    id: 'gal-pkl-sosro-2',
    src: '/assets/gallery/IMG-20221018-WA0003.jpg',
    caption: 'Kebersamaan Tim PKL SMK BPPI Baleendah di PT Sinar Sosro',
  },
  {
    id: 'gal-wisuda-smk',
    src: '/assets/gallery/IMG-20230621-WA0009.jpg',
    caption: 'Wisuda Kelulusan Jurusan RPL — SMK BPPI Baleendah',
  },
  {
    id: 'gal-sandyakala-1',
    src: '/assets/gallery/IMG-20250217-WA0004.jpg',
    caption: 'Panitia Event Sandyakala — Universitas Terbuka Bandung',
  },
  {
    id: 'gal-sandyakala-2',
    src: '/assets/gallery/IMG-20250217-WA0016.jpg',
    caption: 'Dokumentasi Tim Sandyakala — Universitas Terbuka Bandung',
  },
  {
    id: 'gal-sanubari-1',
    src: '/assets/gallery/sanubari1.webp',
    caption: 'Momen Kegiatan Sanubari SI — HIMA Sistem Informasi UT Bandung',
  },
  {
    id: 'gal-sanubari-2',
    src: '/assets/gallery/sanubari2.webp',
    caption: 'Kebersamaan Panitia & Peserta Sanubari SI UT Bandung',
  },
  {
    id: 'gal-sanubari-3',
    src: '/assets/gallery/sanubari3.webp',
    caption: 'Semangat Kolaborasi Sanubari SI — HIMA SI UT Bandung',
  },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'soc-ig',
    platform: 'Instagram',
    handle: '@_ybham',
    url: 'https://www.instagram.com/_ybham/',
  },
  {
    id: 'soc-gh',
    platform: 'GitHub',
    handle: 'github.com/ybham99',
    url: 'https://github.com/ybham99',
  },
];