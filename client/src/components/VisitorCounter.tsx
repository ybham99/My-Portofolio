import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Eye, Monitor, Smartphone } from 'lucide-react';

interface VisitorCounterProps {
  namespace?: string;
}

interface VisitorStats {
  pc: number;
  mobile: number;
}

function detectMobileDevice(): boolean {
  if (typeof window === 'undefined') return false;
  const ua = navigator.userAgent || '';
  const isMobileUa =
    /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(ua);
  const isCoarseSmallScreen =
    window.matchMedia('(pointer: coarse)').matches && window.innerWidth < 1024;
  return isMobileUa || isCoarseSmallScreen;
}

export const VisitorCounter: React.FC<VisitorCounterProps> = ({
  namespace = 'portfolio-ilham-bandung',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.4 });

  const [isMobile] = useState<boolean>(() => detectMobileDevice());
  const [targetStats, setTargetStats] = useState<VisitorStats | null>(null);
  const [displayStats, setDisplayStats] = useState<VisitorStats>({
    pc: 0,
    mobile: 0,
  });

  useEffect(() => {
    let isMounted = true;
    const sessionFlag = `visited_${namespace}_device_split`;
    const localCacheKey = `cache_${namespace}_device_split`;

    const fetchKeyCount = async (
      key: string,
      shouldIncrement: boolean
    ): Promise<number> => {
      const endpoint = shouldIncrement
        ? `https://api.counterapi.dev/v1/${namespace}/${key}/up`
        : `https://api.counterapi.dev/v1/${namespace}/${key}`;

      const res = await fetch(endpoint);
      if (!res.ok) {
        if (!shouldIncrement && (res.status === 400 || res.status === 404)) {
          return 0;
        }
        throw new Error('Counter API error');
      }
      const data = await res.json();
      return typeof data?.count === 'number' ? data.count : 0;
    };

    const loadStats = async () => {
      const hasCounted = sessionStorage.getItem(sessionFlag) === 'true';

      try {
        const [pcCount, mobileCount] = await Promise.all([
          fetchKeyCount('visitors-pc', !hasCounted && !isMobile),
          fetchKeyCount('visitors-mobile', !hasCounted && isMobile),
        ]);

        if (!hasCounted) {
          sessionStorage.setItem(sessionFlag, 'true');
        }

        const nextStats = { pc: pcCount, mobile: mobileCount };
        localStorage.setItem(localCacheKey, JSON.stringify(nextStats));

        if (isMounted) setTargetStats(nextStats);
      } catch {
        let cached: VisitorStats = { pc: 72, mobile: 48 };
        try {
          const raw = localStorage.getItem(localCacheKey);
          if (raw) {
            const parsed = JSON.parse(raw);
            if (
              typeof parsed?.pc === 'number' &&
              typeof parsed?.mobile === 'number'
            ) {
              cached = parsed;
            }
          }
        } catch {
          cached = { pc: 72, mobile: 48 };
        }

        const fallbackStats: VisitorStats = hasCounted
          ? cached
          : {
              pc: isMobile ? cached.pc : cached.pc + 1,
              mobile: isMobile ? cached.mobile + 1 : cached.mobile,
            };

        if (!hasCounted) {
          sessionStorage.setItem(sessionFlag, 'true');
          localStorage.setItem(localCacheKey, JSON.stringify(fallbackStats));
        }

        if (isMounted) setTargetStats(fallbackStats);
      }
    };

    loadStats();
    return () => {
      isMounted = false;
    };
  }, [namespace, isMobile]);

  useEffect(() => {
    if (!isInView || targetStats === null) return;

    let frameId = 0;
    const duration = 1200;
    const startTime = performance.now();

    const animateNumbers = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - progress, 3);

      setDisplayStats({
        pc: Math.round(targetStats.pc * eased),
        mobile: Math.round(targetStats.mobile * eased),
      });

      if (progress < 1) {
        frameId = requestAnimationFrame(animateNumbers);
      } else {
        setDisplayStats(targetStats);
      }
    };

    frameId = requestAnimationFrame(animateNumbers);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, targetStats]);

  const formatNumber = (num: number) =>
    new Intl.NumberFormat('id-ID').format(num);

  const totalDisplay = displayStats.pc + displayStats.mobile;

  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0, y: 10 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="mb-4 inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 rounded-2xl sm:rounded-full border border-slate-200/90 bg-white/85 px-4 py-2 shadow-sm backdrop-blur-md transition-colors hover:border-blue-300/80"
    >
      <div className="inline-flex items-center gap-2">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
        </span>

        <span className="inline-flex items-center gap-1 text-[11px] sm:text-xs font-medium text-slate-500">
          <Eye className="h-3.5 w-3.5 text-blue-600" />
          <span>Total</span>
        </span>

        <span className="text-xs sm:text-sm font-extrabold tracking-tight text-slate-800 tabular-nums">
          {targetStats === null ? '•••' : formatNumber(totalDisplay)}
        </span>
      </div>

      <span className="h-3.5 w-px bg-slate-200" />

      <div
        className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 transition-colors ${
          !isMobile ? 'bg-blue-50/90 text-blue-700' : 'text-slate-600'
        }`}
        title="Pengunjung dari PC / Laptop"
      >
        <Monitor
          className={`h-3.5 w-3.5 ${
            !isMobile ? 'text-blue-600' : 'text-slate-400'
          }`}
        />
        <span className="text-[11px] sm:text-xs font-medium">PC</span>
        <span className="text-xs sm:text-sm font-bold text-slate-800 tabular-nums">
          {targetStats === null ? '••' : formatNumber(displayStats.pc)}
        </span>
      </div>

      <span className="h-3.5 w-px bg-slate-200" />

      <div
        className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 transition-colors ${
          isMobile ? 'bg-blue-50/90 text-blue-700' : 'text-slate-600'
        }`}
        title="Pengunjung dari Handphone / Mobile"
      >
        <Smartphone
          className={`h-3.5 w-3.5 ${
            isMobile ? 'text-blue-600' : 'text-slate-400'
          }`}
        />
        <span className="text-[11px] sm:text-xs font-medium">HP</span>
        <span className="text-xs sm:text-sm font-bold text-slate-800 tabular-nums">
          {targetStats === null ? '••' : formatNumber(displayStats.mobile)}
        </span>
      </div>
    </motion.div>
  );
};