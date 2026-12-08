# Personal Portfolio — Moch Ilham Elsauma Putra Pratama

Website portofolio interaktif yang dibangun dengan fokus pada animasi sinematik, performa tinggi, serta pengalaman eksplorasi visual yang responsif baik di perangkat desktop maupun mobile.

![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-Animation-0055FF?style=flat-square&logo=framer&logoColor=white)
![Leaflet](https://img.shields.io/badge/Leaflet-Interactive_Map-199900?style=flat-square&logo=leaflet&logoColor=white)
![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?style=flat-square&logo=vercel&logoColor=white)

---

## Fitur Utama

- **Cinematic Welcome Overlay & Audio Controller**  
  Layar pembuka interaktif dengan animasi transisi partikel salju (*whiteout*) berbasis HTML5 Canvas serta kontrol musik latar (*background audio*) yang dapat diaktifkan atau dibisukan kapan saja.
- **Dual-Theme Dynamic Transition (Dark to Light Mode)**  
  Transisi tema otomatis dari zona gelap (*Midnight Navy*) ke zona terang (*Light Topographic*) melalui efek *scroll-driven zoom* menembus huruf **"O"** pada tipografi *PORTFOLIO*.
- **Interactive Experience Journey Map**  
  Peta perjalanan interaktif berbasis **Leaflet** dan **OpenStreetMap** dengan filter monokrom biru gelap yang menyatu dengan tema portofolio. Dilengkapi animasi rute lengkung, ikon pesawat bergerak, penghitung jarak tempuh (`km traveled`), dan indikator suhu wilayah untuk setiap rekam jejak pengalaman di kawasan Bandung Raya & Jawa Barat.
- **Interactive Portfolio Folders & CV Modal**  
  Navigasi kategori proyek dan sertifikat bergaya folder interaktif, serta modal pratinjau dan unduh CV langsung di dalam halaman.
- **Radial Speed-Line Gallery**  
  Galeri dokumentasi kegiatan dengan efek kedalaman (*parallax zoom*) dan garis kecepatan radial saat digulir.
- **Contact Form, Guestbook & Device-Split Visitor Counter**  
  Formulir kontak langsung, buku tamu pengunjung, serta penghitung total pengunjung *real-time* di bagian footer yang memisahkan statistik kunjungan dari **PC/Laptop** dan **HP/Mobile**.
- **Adaptive Smooth Scrolling**  
  Menggunakan **Lenis** untuk guliran halus khusus perangkat desktop berbasis *pointer*, serta *native touch scroll* yang ringan dan responsif di perangkat mobile.

---

## Tech Stack

- **Frontend:** React, TypeScript, Vite, Tailwind CSS v4
- **Animasi & Gestur:** Framer Motion, HTML5 Canvas, Lenis Smooth Scroll
- **Peta Interaktif:** Leaflet.js, OpenStreetMap Tiles
- **Ikon & Tipografi:** Lucide React, Plus Jakarta Sans
- **Backend & API:** Node.js, CounterAPI (Visitor Statistics)
- **Deployment:** Vercel

---

## Struktur Proyek

```text
portfolio-ilham/
├── client/
│   ├── public/
│   │   └── assets/
│   │       ├── audio/                  # Musik latar (BGM)
│   │       └── logos/                  # Logo instansi & pengalaman
│   └── src/
│       ├── components/
│       │   ├── AboutSection.tsx        # Profil singkat & modal pratinjau CV
│       │   ├── ContactSection.tsx      # Form kontak & guestbook pengunjung
│       │   ├── ExperienceJourneySection.tsx # Peta interaktif perjalanan Bandung Raya
│       │   ├── FolderSection.tsx       # Navigasi folder kategori portofolio
│       │   ├── GallerySection.tsx      # Galeri foto interaktif
│       │   ├── HeroSection.tsx         # Bagian pembuka utama
│       │   ├── Navbar.tsx              # Floating navbar adaptif Dark/Light mode
│       │   ├── PortfolioSection.tsx    # Daftar proyek & sertifikat
│       │   ├── PortfolioTransition.tsx # Efek zoom masuk huruf "O"
│       │   ├── ScrollProgress.tsx      # Indikator progres gulir halaman
│       │   ├── TechMarquee.tsx         # Marquee teknologi yang dikuasai
│       │   ├── TiltCard.tsx            # Kartu interaktif 3D tilt
│       │   ├── TimelineSection.tsx     # Lini masa pendidikan & pengalaman
│       │   ├── VisitorCounter.tsx      # Statistik pengunjung PC & Mobile
│       │   └── WelcomeOverlay.tsx      # Layar pembuka & efek whiteout
│       ├── data/
│       │   └── portfolioData.ts        # Data profil, proyek, & sertifikat
│       ├── hooks/
│       │   └── useBackgroundMusic.ts   # Custom hook pemutar musik latar
│       ├── App.tsx                     # Komponen utama & manajemen zona tema
│       ├── index.css                   # Konfigurasi Tailwind v4 & filter peta
│       └── main.tsx                    # Entry point aplikasi React
└── README.md
```

---

## Author

**Moch Ilham Elsauma Putra Pratama**  
Bandung, Jawa Barat, Indonesia
