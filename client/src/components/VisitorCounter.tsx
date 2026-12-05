import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Eye } from 'lucide-react';

interface VisitorCounterProps {
  namespace?: string;
  counterKey?: string;
}

export const VisitorCounter: React.FC<VisitorCounterProps> = ({
  namespace = 'portfolio-ilham-bandung',
  counterKey = 'total-visitors',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.4 });

  const [targetCount, setTargetCount] = useState<number | null>(null);
  const [displayCount, setDisplayCount] = useState<number>(0);

  useEffect(() => {
    let isMounted = true;
    const sessionFlag = `visited_${namespace}_${counterKey}`;
    const localCacheKey = `cache_${namespace}_${counterKey}`;

    const fetchVisitorCount = async () => {
      const hasCountedThisSession = sessionStorage.getItem(sessionFlag) === 'true';
      const endpoint = hasCountedThisSession
        ? `https://api.counterapi.dev/v1/${namespace}/${counterKey}`
        : `https://api.counterapi.dev/v1/${namespace}/${counterKey}/up`;

      try {
        const res = await fetch(endpoint);
        if (!res.ok) throw new Error('Counter API response error');
        const data = await res.json();
        const count = typeof data?.count === 'number' ? data.count : 1;

        if (!hasCountedThisSession) {
          sessionStorage.setItem(sessionFlag, 'true');
        }
        localStorage.setItem(localCacheKey, String(count));

        if (isMounted) setTargetCount(count);
      } catch {
        const cached = Number(localStorage.getItem(localCacheKey) || '120');
        const fallbackCount = hasCountedThisSession ? cached : cached + 1;
        if (!hasCountedThisSession) {
          sessionStorage.setItem(sessionFlag, 'true');
          localStorage.setItem(localCacheKey, String(fallbackCount));
        }
        if (isMounted) setTargetCount(fallbackCount);
      }
    };

    fetchVisitorCount();
    return () => {
      isMounted = false;
    };
  }, [namespace, counterKey]);

  useEffect(() => {
    if (!isInView || targetCount === null) return;

    let frameId = 0;
    const duration = 1200;
    const startTime = performance.now();

    const animateNumber = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayCount(Math.round(targetCount * eased));

      if (progress < 1) {
        frameId = requestAnimationFrame(animateNumber);
      } else {
        setDisplayCount(targetCount);
      }
    };

    frameId = requestAnimationFrame(animateNumber);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, targetCount]);

  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0, y: 10 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="mb-4 inline-flex items-center gap-2.5 rounded-full border border-slate-200/90 bg-white/85 px-3.5 py-1.5 shadow-sm backdrop-blur-md transition-colors hover:border-blue-300/80"
    >
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
      </span>

      <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-medium text-slate-500">
        <Eye className="h-3.5 w-3.5 text-blue-600" />
        <span>Total Pengunjung</span>
      </span>

      <span className="h-3 w-px bg-slate-200" />

      <span className="min-w-[2.2rem] text-right text-xs sm:text-sm font-extrabold tracking-tight text-slate-800 tabular-nums">
        {targetCount === null
          ? '•••'
          : new Intl.NumberFormat('id-ID').format(displayCount)}
      </span>
    </motion.div>
  );
};