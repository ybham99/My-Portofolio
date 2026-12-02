import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useMotionValueEvent,
} from 'framer-motion';
import { ArrowDown, MapPin, ExternalLink, Navigation } from 'lucide-react';

export interface ExperienceChapter {
  id: string;
  cityLabel: string;
  districtSubtitle: string;
  address: string;
  mapsUrl: string;
  period: string;
  organization: string;
  role: string;
  description: string;
  tags: string[];
  accentColor: string;
  /** Koordinat GPS asli [latitude, longitude] */
  coords: [number, number];
  /** Tingkat zoom kamera peta saat menyorot lokasi ini */
  zoom: number;
  /** Path opsional jika menyimpan file logo gambar di client/public/assets/logos/ */
  logoImage?: string;
  /** Jarak tempuh kumulatif (km) */
  cumulativeKm: number;
  /** Suhu rata-rata wilayah (°C) */
  tempC: number;
}

const EXPERIENCE_CHAPTERS: ExperienceChapter[] = [
  {
    id: 'kanira',
    cityLabel: 'Ciparay',
    districtSubtitle: 'Pelatihan & Administrasi — Kec. Ciparay, Kab. Bandung',
    address:
      'Jl. Ciparay Indah No. 5a, Serangmekar, Kec. Ciparay, Kab. Bandung 40381',
    mapsUrl: 'https://maps.app.goo.gl/d7jp64zKzn2UYa6MA',
    period: '2022 – 2023',
    organization: 'LKP Kanira',
    role: 'Administrasi & Operasional Komputer',
    description:
      'Mengawali pengalaman praktis di bidang perkantoran digital, pengelolaan dokumen terstruktur, serta penguasaan perangkat lunak produktivitas di wilayah Ciparay.',
    tags: ['Office Administration', 'Data Entry', 'Ciparay'],
    accentColor: '#6366F1',
    coords: [-7.0355, 107.7082],
    zoom: 14,
    logoImage: '/assets/logos/kanira.png',
    cumulativeKm: 0,
    tempC: 25,
  },
  {
    id: 'sosro',
    cityLabel: 'Bojongloa Kidul',
    districtSubtitle: 'Operasional & Distribusi — Soekarno-Hatta, Bandung',
    address:
      'Jl. Soekarno-Hatta No. 325-327, Kb. Lega, Kec. Bojongloa Kidul, Kota Bandung 40235',
    mapsUrl: 'https://maps.app.goo.gl/6Rh3PprYpe9e1BxW7',
    period: '2023 – 2024',
    organization: 'PT Sinar Sosro',
    role: 'Staf Operasional & Logistik',
    description:
      'Terlibat dalam alur kerja distribusi, pengecekan stok barang, serta ketepatan pencatatan pengiriman harian dengan standar kedisiplinan industri.',
    tags: ['Supply Chain', 'Stock Control', 'Teamwork'],
    accentColor: '#EC4899',
    coords: [-6.9469, 107.5964],
    zoom: 14,
    logoImage: '/assets/logos/sosro.jfif',
    cumulativeKm: 20,
    tempC: 24,
  },
  {
    id: 'superindo',
    cityLabel: 'Dago',
    districtSubtitle: 'Retail & E-Commerce — Kec. Bandung Wetan, Bandung',
    address:
      'Jl. Ir. H. Juanda No. 40-42, Dago, Kec. Bandung Wetan, Kota Bandung 40115',
    mapsUrl: 'https://maps.app.goo.gl/tF8SXYyJtxfyfb2Z7',
    period: '2024 – 2025',
    organization: 'Super Indo Dago',
    role: 'Daily Worker & E-Commerce Fulfillment',
    description:
      'Menangani picking, packing pesanan online, pencetakan resi pengiriman, serta menjaga ketersediaan dan kerapian display produk di area operasional.',
    tags: ['Order Fulfillment', 'Retail Ops', 'Fast-Paced'],
    accentColor: '#0EA5E9',
    coords: [-6.9008, 107.6124],
    zoom: 15,
    logoImage: '/assets/logos/superindo.webp',
    cumulativeKm: 27,
    tempC: 22,
  },
  {
    id: 'bbpvp',
    cityLabel: 'Gatot Subroto',
    districtSubtitle: 'Pelatihan Vokasi — Kec. Batununggal, Kota Bandung',
    address:
      'Jl. Gatot Subroto No. 170, Gumuruh, Kec. Batununggal, Kota Bandung 40275',
    mapsUrl: 'https://maps.app.goo.gl/kj1PgUXMdBW3wyjYA',
    period: 'Sep – Okt 2026',
    organization: 'BBPVP Bandung (Kemnaker RI)',
    role: 'Pengembangan Web dengan Node.js & React',
    description:
      'Mengikuti pelatihan intensif full-stack web development mencakup React, Tailwind CSS, Node.js, REST API, MySQL, serta deployment ke VPS Linux Ubuntu.',
    tags: ['React', 'Node.js', 'MySQL', 'Ubuntu VPS'],
    accentColor: '#3B82F6',
    coords: [-6.9268, 107.6373],
    zoom: 15,
    logoImage: '/assets/logos/bbpvp.png',
    cumulativeKm: 32,
    tempC: 23,
  },
  {
    id: 'hima-ut',
    cityLabel: 'Panyileukan',
    districtSubtitle: 'Organisasi Kampus — Kec. Panyileukan, Bandung Timur',
    address:
      'Jl. Raya Panyileukan No. 1A, Cipadung Kidul, Kec. Panyileukan, Kota Bandung 40614',
    mapsUrl: 'https://maps.app.goo.gl/AqP9oKYAhz6YYp8Q8',
    period: '2026 – Sekarang',
    organization: 'HIMA Prodi Sistem Informasi UT Bandung',
    role: 'Pengurus Himpunan Mahasiswa',
    description:
      'Aktif dalam kepengurusan HIMA FST Universitas Terbuka Bandung, berkolaborasi merancang program kerja kemahasiswaan, kaderisasi, dan kegiatan akademik.',
    tags: ['Leadership', 'Event Management', 'UT Bandung'],
    accentColor: '#8B5CF6',
    coords: [-6.9351, 107.7118],
    zoom: 15,
    logoImage: '/assets/logos/hima.jpg',
    cumulativeKm: 43,
    tempC: 23,
  },
  {
    id: 'fitalenta',
    cityLabel: 'Coblong (ITB)',
    districtSubtitle: 'Magang / OJT Web Developer — Jl. Ganesha, Bandung',
    address:
      'Gedung Science and Techno Park ITB, Jl. Ganesha No. 15E, Lebak Siliwangi, Coblong, Kota Bandung 40132',
    mapsUrl: 'https://maps.app.goo.gl/8NHsCEzEP7PgstXW7',
    period: 'Nov 2026',
    organization: 'PT Fast Indo Talenta',
    role: 'Frontend Web Developer Intern (OJT)',
    description:
      'Mengembangkan antarmuka platform web FITALENTA menggunakan React, Tailwind CSS, TypeScript, dan Git workflow bersama tim developer secara kolaboratif.',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Git'],
    accentColor: '#06B6D4',
    coords: [-6.8896, 107.6105],
    zoom: 15,
    logoImage: '/assets/logos/fitalenta.jpg',
    cumulativeKm: 58,
    tempC: 21,
  },
];

// Menghasilkan titik lengkungan halus di antara dua koordinat GPS asli
function createCurvedLatLngs(
  start: [number, number],
  end: [number, number],
  segments = 60
): [number, number][] {
  const lat1 = start[0];
  const lng1 = start[1];
  const lat2 = end[0];
  const lng2 = end[1];

  const midLat = (lat1 + lat2) / 2;
  const midLng = (lng1 + lng2) / 2;

  const dLat = lat2 - lat1;
  const dLng = lng2 - lng1;

  // Offset tegak lurus agar rute melengkung elegan
  const ctrlLat = midLat - dLng * 0.18;
  const ctrlLng = midLng + dLat * 0.18;

  const points: [number, number][] = [];
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const inv = 1 - t;
    const lat = inv * inv * lat1 + 2 * inv * t * ctrlLat + t * t * lat2;
    const lng = inv * inv * lng1 + 2 * inv * t * ctrlLng + t * t * lng2;
    points.push([lat, lng]);
  }
  return points;
}

// Menghitung sudut rotasi pesawat berdasarkan posisi piksel layar
function getScreenBearing(
  map: L.Map,
  from: [number, number],
  to: [number, number]
): number {
  const p1 = map.latLngToContainerPoint(from);
  const p2 = map.latLngToContainerPoint(to);
  const dx = p2.x - p1.x;
  const dy = p2.y - p1.y;
  if (Math.abs(dx) < 0.001 && Math.abs(dy) < 0.001) return 0;
  return (Math.atan2(dy, dx) * 180) / Math.PI;
}

// Komponen Logo Instansi / Perusahaan
const ExperienceLogo: React.FC<{ chapter: ExperienceChapter }> = ({
  chapter,
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (chapter.logoImage && !imgFailed) {
    return (
      <img
        src={chapter.logoImage}
        alt={`Logo ${chapter.organization}`}
        onError={() => setImgFailed(true)}
        className="w-full h-full object-contain"
      />
    );
  }

  switch (chapter.id) {
    case 'kanira':
      return (
        <svg viewBox="0 0 64 64" className="w-full h-full">
          <rect width="64" height="64" rx="14" fill="#EEF2FF" />
          <path
            d="M18 16H25V30L39 16H47L32 31L48 48H39L25 33V48H18V16Z"
            fill="#4338CA"
          />
          <circle cx="44" cy="18" r="4" fill="#3B82F6" />
        </svg>
      );
    case 'sosro':
      return (
        <svg viewBox="0 0 64 64" className="w-full h-full">
          <rect width="64" height="64" rx="14" fill="#FEF2F2" />
          <circle
            cx="32"
            cy="32"
            r="22"
            fill="#DC2626"
            stroke="#F59E0B"
            strokeWidth="2.5"
          />
          <text
            x="32"
            y="36"
            textAnchor="middle"
            fontSize="11"
            fontWeight="900"
            fill="#FEF08A"
            fontFamily="sans-serif"
          >
            SOSRO
          </text>
        </svg>
      );
    case 'superindo':
      return (
        <svg viewBox="0 0 64 64" className="w-full h-full">
          <rect width="64" height="64" rx="14" fill="#EFF6FF" />
          <rect
            x="8"
            y="14"
            width="48"
            height="36"
            rx="9"
            fill="#E11D48"
            stroke="#FACC15"
            strokeWidth="2.5"
          />
          <text
            x="32"
            y="31"
            textAnchor="middle"
            fontSize="8.5"
            fontWeight="900"
            fill="#FFFFFF"
            fontFamily="sans-serif"
          >
            SUPER
          </text>
          <text
            x="32"
            y="42"
            textAnchor="middle"
            fontSize="9"
            fontWeight="900"
            fill="#FEF08A"
            fontFamily="sans-serif"
          >
            INDO
          </text>
        </svg>
      );
    case 'bbpvp':
      return (
        <svg viewBox="0 0 64 64" className="w-full h-full">
          <rect width="64" height="64" rx="14" fill="#EFF6FF" />
          <circle
            cx="32"
            cy="30"
            r="16"
            fill="#1E3A8A"
            stroke="#F59E0B"
            strokeWidth="2.5"
          />
          <path
            d="M22 44L32 38L42 44"
            stroke="#1D4ED8"
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
          />
          <text
            x="32"
            y="33"
            textAnchor="middle"
            fontSize="8.5"
            fontWeight="900"
            fill="#FFFFFF"
            fontFamily="sans-serif"
          >
            BBPVP
          </text>
        </svg>
      );
    case 'hima-ut':
      return (
        <svg viewBox="0 0 64 64" className="w-full h-full">
          <rect width="64" height="64" rx="14" fill="#EFF6FF" />
          <polygon
            points="32,10 52,22 52,42 32,54 12,42 12,22"
            fill="#1D4ED8"
            stroke="#FACC15"
            strokeWidth="2.2"
          />
          <text
            x="32"
            y="30"
            textAnchor="middle"
            fontSize="8.5"
            fontWeight="900"
            fill="#FEF08A"
            fontFamily="sans-serif"
          >
            HIMA SI
          </text>
          <text
            x="32"
            y="41"
            textAnchor="middle"
            fontSize="8"
            fontWeight="800"
            fill="#FFFFFF"
            fontFamily="sans-serif"
          >
            UT
          </text>
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 64 64" className="w-full h-full">
          <rect width="64" height="64" rx="14" fill="#ECFEFF" />
          <path d="M18 18H46V25H26V30H42V37H26V48H18V18Z" fill="#0284C7" />
          <circle cx="44" cy="44" r="5" fill="#06B6D4" />
        </svg>
      );
  }
};

export const ExperienceJourneySection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersRef = useRef<L.Marker[]>([]);
  const activeRouteLayerRef = useRef<L.LayerGroup | null>(null);
  const planeMarkerRef = useRef<L.Marker | null>(null);
  const planeAnimFrameRef = useRef<number | null>(null);
  const lastCameraIndexRef = useRef<number>(-1);

  const [activeIndex, setActiveIndex] = useState<number>(-1);
  const [kmDisplay, setKmDisplay] = useState<number>(0);
  const [tempDisplay, setTempDisplay] = useState<number>(25);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    restDelta: 0.0005,
  });

  // 1. Inisialisasi Peta Asli (OpenStreetMap + Dark Mode Filter)
  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: [-6.95, 107.65],
      zoom: 10,
      zoomControl: false,
      scrollWheelZoom: false,
      dragging: false,
      doubleClickZoom: false,
      boxZoom: false,
      keyboard: false,
      attributionControl: false,
    });

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      className: 'portfolio-dark-map-tiles',
    }).addTo(map);

    // Garis rute keseluruhan (putus-putus redup)
    for (let i = 1; i < EXPERIENCE_CHAPTERS.length; i++) {
      const prev = EXPERIENCE_CHAPTERS[i - 1];
      const curr = EXPERIENCE_CHAPTERS[i];
      const curvePoints = createCurvedLatLngs(prev.coords, curr.coords);

      L.polyline(curvePoints, {
        color: '#475569',
        weight: 2,
        opacity: 0.45,
        dashArray: '5, 7',
      }).addTo(map);
    }

    // Layer untuk garis rute aktif yang menyala saat di-scroll
    const activeRouteGroup = L.layerGroup().addTo(map);
    activeRouteLayerRef.current = activeRouteGroup;

    // Buat Marker Pin untuk setiap lokasi
    const createdMarkers = EXPERIENCE_CHAPTERS.map((chap) => {
      const icon = L.divIcon({
        className: 'custom-exp-map-pin',
        html: `
          <div style="position:relative;display:flex;align-items:center;justify-content:center;">
            <span style="width:14px;height:14px;border-radius:9999px;background:${chap.accentColor};border:2.5px solid #ffffff;box-shadow:0 0 14px ${chap.accentColor};display:block;"></span>
            <span style="position:absolute;top:-26px;white-space:nowrap;background:rgba(15,23,42,0.92);color:#f8fafc;border:1px solid rgba(148,163,184,0.35);padding:2px 8px;border-radius:9999px;font-size:10px;font-weight:700;box-shadow:0 4px 12px rgba(0,0,0,0.45);">
              ${chap.cityLabel}
            </span>
          </div>
        `,
        iconSize: [20, 20],
        iconAnchor: [10, 10],
      });

      return L.marker(chap.coords, { icon }).addTo(map);
    });

    markersRef.current = createdMarkers;

    // Buat Marker Ikon Pesawat yang Akan Terbang Berpindah Lokasi
    const planeIcon = L.divIcon({
      className: 'custom-exp-plane-marker',
      html: `
        <div class="exp-plane-rotator" style="width:34px;height:34px;border-radius:9999px;background:rgba(15,23,42,0.94);border:2px solid #38bdf8;box-shadow:0 0 20px rgba(56,189,248,0.85);display:flex;align-items:center;justify-content:center;transition:transform 0.06s linear;">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="#38bdf8" xmlns="http://www.w3.org/2000/svg">
            <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" transform="rotate(90 12 12)" />
          </svg>
        </div>
      `,
      iconSize: [34, 34],
      iconAnchor: [17, 17],
    });

    const planeMarker = L.marker(EXPERIENCE_CHAPTERS[0].coords, {
      icon: planeIcon,
      zIndexOffset: 1000,
      opacity: 0,
    }).addTo(map);

    planeMarkerRef.current = planeMarker;
    mapInstanceRef.current = map;

    return () => {
      if (planeAnimFrameRef.current) {
        cancelAnimationFrame(planeAnimFrameRef.current);
      }
      map.remove();
      mapInstanceRef.current = null;
      markersRef.current = [];
      activeRouteLayerRef.current = null;
      planeMarkerRef.current = null;
    };
  }, []);

  // 2. Sinkronisasi Kamera Peta, Animasi Pesawat Terbang & Garis Rute Aktif
  useEffect(() => {
    const map = mapInstanceRef.current;
    const routeGroup = activeRouteLayerRef.current;
    const planeMarker = planeMarkerRef.current;
    if (!map || !routeGroup || !planeMarker) return;

    const prevIndex = lastCameraIndexRef.current;
    if (prevIndex === activeIndex) return;
    lastCameraIndexRef.current = activeIndex;

    // Hentikan animasi pesawat sebelumnya jika masih berjalan
    if (planeAnimFrameRef.current) {
      cancelAnimationFrame(planeAnimFrameRef.current);
      planeAnimFrameRef.current = null;
    }

    // Perbarui tampilan marker aktif (efek denyut radar)
    markersRef.current.forEach((marker, idx) => {
      const chap = EXPERIENCE_CHAPTERS[idx];
      const isCurrent = idx === activeIndex;
      const isVisited = idx <= activeIndex || activeIndex === -1;

      const updatedIcon = L.divIcon({
        className: 'custom-exp-map-pin',
        html: `
          <div style="position:relative;display:flex;align-items:center;justify-content:center;opacity:${
            isVisited ? '1' : '0.45'
          };transition:opacity 0.3s;">
            ${
              isCurrent
                ? `<span class="animate-ping" style="position:absolute;width:30px;height:30px;border-radius:9999px;background:${chap.accentColor};opacity:0.45;"></span>`
                : ''
            }
            <span style="width:${isCurrent ? '16px' : '12px'};height:${
          isCurrent ? '16px' : '12px'
        };border-radius:9999px;background:${
          isCurrent ? chap.accentColor : '#0f172a'
        };border:2.5px solid ${
          isCurrent ? '#ffffff' : chap.accentColor
        };box-shadow:0 0 16px ${chap.accentColor};display:block;"></span>
            <span style="position:absolute;top:-28px;white-space:nowrap;background:${
              isCurrent ? '#2563eb' : 'rgba(15,23,42,0.92)'
            };color:#ffffff;border:1px solid ${
          isCurrent ? '#93c5fd' : 'rgba(148,163,184,0.3)'
        };padding:2px 9px;border-radius:9999px;font-size:10.5px;font-weight:700;box-shadow:0 4px 14px rgba(0,0,0,0.5);">
              ${chap.cityLabel}
            </span>
          </div>
        `,
        iconSize: [24, 24],
        iconAnchor: [12, 12],
      });

      marker.setIcon(updatedIcon);
    });

    // Helper memutar sudut hidung pesawat
    const setPlaneRotation = (deg: number) => {
      const el = planeMarker
        .getElement()
        ?.querySelector('.exp-plane-rotator') as HTMLElement | null;
      if (el) {
        el.style.transform = `rotate(${deg}deg)`;
      }
    };

    // Jika kembali ke tampilan awal (Intro Jawa Barat)
    if (activeIndex === -1) {
      planeMarker.setOpacity(0);
      routeGroup.clearLayers();
      map.flyTo([-6.94, 107.65], 10, {
        duration: 1.2,
        easeLinearity: 0.25,
      });
      return;
    }

    const targetChapter = EXPERIENCE_CHAPTERS[activeIndex];
    map.flyTo(targetChapter.coords, targetChapter.zoom, {
      duration: 1.35,
      easeLinearity: 0.25,
    });

    // Jika baru masuk titik pertama (Ciparay), munculkan pesawat siap lepas landas
    if (prevIndex < 0 || prevIndex === activeIndex) {
      routeGroup.clearLayers();
      if (activeIndex >= 1) {
        for (let i = 1; i <= activeIndex; i++) {
          const prev = EXPERIENCE_CHAPTERS[i - 1];
          const curr = EXPERIENCE_CHAPTERS[i];
          const pts = createCurvedLatLngs(prev.coords, curr.coords);
          const isLatest = i === activeIndex;

          L.polyline(pts, {
            color: curr.accentColor,
            weight: isLatest ? 7 : 4,
            opacity: isLatest ? 0.25 : 0.12,
          }).addTo(routeGroup);

          L.polyline(pts, {
            color: isLatest ? '#38BDF8' : curr.accentColor,
            weight: isLatest ? 3 : 2,
            opacity: isLatest ? 0.95 : 0.65,
            dashArray: isLatest ? undefined : '6, 6',
          }).addTo(routeGroup);
        }
      }

      planeMarker.setLatLng(targetChapter.coords);
      planeMarker.setOpacity(1);
      const nextChapter =
        EXPERIENCE_CHAPTERS[
          Math.min(EXPERIENCE_CHAPTERS.length - 1, activeIndex + 1)
        ];
      const initialAngle = getScreenBearing(
        map,
        targetChapter.coords,
        nextChapter.coords
      );
      setPlaneRotation(initialAngle);
      return;
    }

    // Terbangkan pesawat secara halus dari lokasi sebelumnya ke lokasi baru
    const fromChapter = EXPERIENCE_CHAPTERS[prevIndex];
    const isMovingForward = activeIndex > prevIndex;
    const curvePoints = createCurvedLatLngs(
      fromChapter.coords,
      targetChapter.coords,
      70
    );

    // Gambar rute yang sudah dilewati sebelumnya
    routeGroup.clearLayers();
    const completedUpperIndex = isMovingForward
      ? activeIndex - 1
      : activeIndex;

    for (let i = 1; i <= completedUpperIndex; i++) {
      const p0 = EXPERIENCE_CHAPTERS[i - 1];
      const p1 = EXPERIENCE_CHAPTERS[i];
      const pts = createCurvedLatLngs(p0.coords, p1.coords);

      L.polyline(pts, {
        color: p1.accentColor,
        weight: 4,
        opacity: 0.14,
      }).addTo(routeGroup);

      L.polyline(pts, {
        color: p1.accentColor,
        weight: 2,
        opacity: 0.65,
        dashArray: '6, 6',
      }).addTo(routeGroup);
    }

    // Garis aktif yang tumbuh mengikuti ekor pesawat saat maju
    const activeGlowLine = isMovingForward
      ? L.polyline([fromChapter.coords], {
          color: targetChapter.accentColor,
          weight: 7,
          opacity: 0.25,
        }).addTo(routeGroup)
      : null;

    const activeCoreLine = isMovingForward
      ? L.polyline([fromChapter.coords], {
          color: '#38BDF8',
          weight: 3,
          opacity: 0.95,
        }).addTo(routeGroup)
      : null;

    planeMarker.setLatLng(fromChapter.coords);
    planeMarker.setOpacity(1);

    const flightDuration = 1250; // ms (sinkron dengan flyTo kamera peta)
    const startTime = performance.now();

    const animateFlight = (now: number) => {
      const elapsed = now - startTime;
      const rawT = Math.min(1, elapsed / flightDuration);
      // Easing cubic in-out agar lepas landas dan mendarat terasa mulus
      const easedT =
        rawT < 0.5
          ? 4 * rawT * rawT * rawT
          : 1 - Math.pow(-2 * rawT + 2, 3) / 2;

      const maxIdx = curvePoints.length - 1;
      const exactIdx = easedT * maxIdx;
      const lowIdx = Math.floor(exactIdx);
      const highIdx = Math.min(maxIdx, lowIdx + 1);
      const frac = exactIdx - lowIdx;

      const pLow = curvePoints[lowIdx];
      const pHigh = curvePoints[highIdx];
      const currentLat = pLow[0] + (pHigh[0] - pLow[0]) * frac;
      const currentLng = pLow[1] + (pHigh[1] - pLow[1]) * frac;
      const currentPos: [number, number] = [currentLat, currentLng];

      planeMarker.setLatLng(currentPos);

      // Hitung arah hadap pesawat pada kurva
      const lookAheadIdx = Math.min(maxIdx, lowIdx + 2);
      const lookAheadPos =
        lookAheadIdx > lowIdx ? curvePoints[lookAheadIdx] : targetChapter.coords;
      const angle = getScreenBearing(map, currentPos, lookAheadPos);
      setPlaneRotation(angle);

      // Perpanjang garis rute bercahaya di belakang pesawat
      if (activeGlowLine && activeCoreLine) {
        const traveled = [...curvePoints.slice(0, lowIdx + 1), currentPos];
        activeGlowLine.setLatLngs(traveled);
        activeCoreLine.setLatLngs(traveled);
      }

      if (rawT < 1) {
        planeAnimFrameRef.current = requestAnimationFrame(animateFlight);
      } else {
        planeMarker.setLatLng(targetChapter.coords);
        if (activeGlowLine && activeCoreLine) {
          activeGlowLine.setLatLngs(curvePoints);
          activeCoreLine.setLatLngs(curvePoints);
        }
        planeAnimFrameRef.current = null;
      }
    };

    planeAnimFrameRef.current = requestAnimationFrame(animateFlight);
  }, [activeIndex]);

  // 3. Hitung Progres Scroll -> Babak Aktif, Jarak (km), dan Suhu
  useMotionValueEvent(smoothProgress, 'change', (v) => {
    if (v < 0.12) {
      setActiveIndex(-1);
      setKmDisplay(0);
      setTempDisplay(25);
      return;
    }

    const normalized = (v - 0.12) / 0.88;
    const stepSize = 1 / EXPERIENCE_CHAPTERS.length;
    const idx = Math.min(
      EXPERIENCE_CHAPTERS.length - 1,
      Math.max(0, Math.floor(normalized / stepSize))
    );

    setActiveIndex(idx);

    const currentChapter = EXPERIENCE_CHAPTERS[idx];
    const prevChapter = idx > 0 ? EXPERIENCE_CHAPTERS[idx - 1] : currentChapter;
    const localT = Math.min(
      1,
      (normalized - idx * stepSize) / (stepSize * 0.55)
    );

    const interpolatedKm = Math.round(
      prevChapter.cumulativeKm +
        (currentChapter.cumulativeKm - prevChapter.cumulativeKm) * localT
    );
    const interpolatedTemp = Math.round(
      prevChapter.tempC + (currentChapter.tempC - prevChapter.tempC) * localT
    );

    setKmDisplay(interpolatedKm);
    setTempDisplay(interpolatedTemp);
  });

  const handleSkipJourney = () => {
    if (!containerRef.current) return;
    const bottom =
      containerRef.current.offsetTop + containerRef.current.offsetHeight;
    window.scrollTo({ top: bottom, behavior: 'smooth' });
  };

  const activeChapter =
    activeIndex >= 0 ? EXPERIENCE_CHAPTERS[activeIndex] : null;

  return (
    <section
      id="experience-journey"
      ref={containerRef}
      className="relative h-[480vh] w-full bg-topo-dark text-white select-none border-t border-white/5"
    >
      {/* Viewport Sticky Penuh */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col lg:flex-row">
        {/* Pendar Cahaya Latar Belakang */}
        <div className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-blue-600/15 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 right-1/3 w-80 h-80 rounded-full bg-cyan-500/10 blur-3xl" />

        {/* Tombol Skip di Kanan Atas */}
        <button
          type="button"
          onClick={handleSkipJourney}
          className="absolute top-24 right-6 sm:right-10 z-30 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-slate-900/85 hover:bg-slate-800 text-slate-200 text-xs font-bold border border-white/15 backdrop-blur-md shadow-xl transition-all cursor-pointer active:scale-95"
        >
          <span>Skip the journey</span>
          <ArrowDown className="w-3.5 h-3.5 text-sky-400" />
        </button>

        {/* ================= KOLOM KIRI: KARTU EXPERIENCE ================= */}
        <div className="relative z-20 w-full lg:w-[46%] h-[55%] lg:h-full flex flex-col justify-between px-6 sm:px-12 lg:pl-16 lg:pr-6 pt-24 pb-6 lg:pb-10">
          {/* Odometer Jarak Perjalanan */}
          <div className="flex items-center gap-3">
            <div className="flex items-baseline gap-2">
              <span className="text-3xl sm:text-4xl font-black tracking-tight text-white tabular-nums">
                {kmDisplay}
              </span>
              <span className="text-xs sm:text-sm font-semibold text-slate-400">
                km traveled
              </span>
            </div>
            <span className="h-4 w-px bg-white/15" />
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-400">
              <Navigation className="w-3.5 h-3.5" />
              Jawa Barat
            </span>
          </div>

          {/* Area Transisi Kartu Babak Experience */}
          <div className="my-auto max-w-lg">
            <AnimatePresence mode="wait">
              {!activeChapter ? (
                <motion.div
                  key="intro"
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -18 }}
                  transition={{ duration: 0.4 }}
                  className="rounded-3xl bg-slate-900/75 border border-white/10 backdrop-blur-xl p-6 sm:p-8 shadow-2xl"
                >
                  <span className="inline-block px-3 py-1 rounded-full bg-blue-500/15 border border-blue-400/30 text-blue-300 text-xs font-bold uppercase tracking-widest mb-4">
                    Experience Journey Map
                  </span>
                  <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-[1.12]">
                    Jawa Barat,
                    <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
                      six chapters
                    </span>
                  </h2>
                  <p className="mt-3 text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Jejak pengalaman kerja, pelatihan vokasi, organisasi kampus,
                    dan magang di kawasan Bandung &amp; Jawa Barat — scroll
                    perlahan untuk menelusuri titik lokasinya di peta.
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key={activeChapter.id}
                  initial={{ opacity: 0, y: 22 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -22 }}
                  transition={{ duration: 0.38, ease: 'easeOut' }}
                  className="rounded-3xl bg-slate-900/80 border border-white/10 backdrop-blur-xl p-5 sm:p-7 shadow-2xl space-y-2.5 sm:space-y-3"
                >
                  {/* Baris Atas: Logo Instansi/Perusahaan + Lokasi */}
                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-white p-1.5 shadow-lg shadow-blue-500/15 border border-white/20 shrink-0 overflow-hidden">
                      <ExperienceLogo chapter={activeChapter} />
                    </div>
                    <div>
                      <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-sky-400">
                        Chapter 0{activeIndex + 1} / 0{EXPERIENCE_CHAPTERS.length}
                      </span>
                      <p className="text-xs sm:text-sm font-semibold text-slate-300">
                        {activeChapter.districtSubtitle}
                      </p>
                    </div>
                  </div>

                  {/* Rentang Tahun Besar */}
                  <h3 className="text-2xl sm:text-4xl font-black tracking-tight text-white leading-none pt-1">
                    {activeChapter.period}
                  </h3>

                  {/* Nama Institusi / Perusahaan & Jabatan */}
                  <div>
                    <h4 className="text-base sm:text-lg font-extrabold text-white">
                      {activeChapter.organization}
                    </h4>
                    <p className="text-xs sm:text-sm font-semibold text-blue-400">
                      {activeChapter.role}
                    </p>
                  </div>

                  {/* Deskripsi Singkat */}
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed line-clamp-2 sm:line-clamp-none">
                    {activeChapter.description}
                  </p>

                  {/* Alamat Lengkap */}
                  <p className="text-[11px] text-slate-400 leading-snug">
                    {activeChapter.address}
                  </p>

                  {/* Metadata Tags */}
                  <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                    {activeChapter.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-200 bg-white/5 px-2.5 py-1 rounded-full border border-white/10"
                      >
                        <span
                          className="w-1.5 h-1.5 rounded-full"
                          style={{ backgroundColor: activeChapter.accentColor }}
                        />
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Tombol Langsung ke Google Maps */}
                  <div className="pt-1">
                    <a
                      href={activeChapter.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-lg shadow-blue-600/25 transition-all"
                    >
                      <MapPin className="w-3.5 h-3.5" />
                      <span>Buka di Google Maps</span>
                      <ExternalLink className="w-3 h-3 opacity-80" />
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Indikator Progress Babak di Bawah Kiri */}
          <div className="hidden lg:flex items-center gap-2">
            {EXPERIENCE_CHAPTERS.map((chap, i) => (
              <span
                key={chap.id}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === activeIndex
                    ? 'w-9 bg-blue-500 shadow-sm shadow-blue-400'
                    : i < activeIndex
                    ? 'w-3.5 bg-sky-400/70'
                    : 'w-2 bg-white/20'
                }`}
              />
            ))}
          </div>
        </div>

        {/* ================= KOLOM KANAN: PETA INTERAKTIF ASLI ================= */}
        <div className="relative w-full lg:w-[54%] h-[45%] lg:h-full p-4 sm:p-6 lg:py-24 lg:pr-10 lg:pl-2 flex items-center justify-center">
          <div className="relative w-full h-full rounded-3xl overflow-hidden border border-white/15 shadow-2xl shadow-black/70 bg-[#090d16]">
            {/* Kanvas Peta Leaflet Asli */}
            <div
              ref={mapContainerRef}
              className="w-full h-full z-10"
              aria-label="Peta Interaktif Lokasi Experience di Jawa Barat"
            />

            {/* Vignette Tepi Peta */}
            <div className="pointer-events-none absolute inset-0 z-20 ring-1 ring-inset ring-white/10 rounded-3xl shadow-[inset_0_0_45px_rgba(6,11,25,0.75)]" />

            {/* Badge Status Wilayah di Sudut Kiri Bawah Peta */}
            <div className="absolute bottom-4 left-4 z-30 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-950/85 backdrop-blur-md border border-white/15 shadow-lg">
              <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse" />
              <span className="text-[11px] font-bold text-slate-200">
                {activeChapter
                  ? `Jawa Barat › ${activeChapter.cityLabel}`
                  : 'Jawa Barat • Indonesia'}
              </span>
            </div>

            {/* Indikator Suhu Wilayah di Sisi Kanan Peta */}
            <div className="hidden sm:flex flex-col items-center gap-2 absolute right-4 top-1/2 -translate-y-1/2 z-30">
              <span className="px-2 py-0.5 rounded-md bg-slate-950/85 border border-white/15 text-[11px] font-extrabold text-sky-300 shadow tabular-nums">
                {tempDisplay}°C
              </span>
              <div className="w-2.5 h-32 rounded-full bg-slate-950/85 border border-white/15 p-0.5 flex flex-col justify-end">
                <div
                  className="w-full rounded-full bg-gradient-to-t from-blue-600 via-sky-400 to-cyan-300 transition-all duration-300"
                  style={{
                    height: `${Math.max(
                      18,
                      Math.min(100, ((tempDisplay - 18) / 8) * 100)
                    )}%`,
                  }}
                />
              </div>
              <span className="w-3.5 h-3.5 rounded-full bg-sky-400 border-2 border-slate-950 shadow" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};