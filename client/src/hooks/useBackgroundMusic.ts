import { useEffect, useRef, useState, useCallback } from 'react';

export function useBackgroundMusic(audioSrc: string, initialVolume = 0.35) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const audio = new Audio(audioSrc);
    audio.loop = true;
    audio.volume = initialVolume;
    audio.preload = 'auto';
    audioRef.current = audio;

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);

    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);

    const removeInteractionListeners = () => {
      window.removeEventListener('pointerdown', startAudioOnInteraction);
      window.removeEventListener('keydown', startAudioOnInteraction);
      window.removeEventListener('touchend', startAudioOnInteraction);
    };

    const startAudioOnInteraction = () => {
      if (!audioRef.current) return;
      audioRef.current
        .play()
        .then(() => {
          removeInteractionListeners();
        })
        .catch(() => {});
    };

    // Percobaan autoplay langsung (berhasil jika browser mengizinkan)
    audio
      .play()
      .then(() => {
        setIsPlaying(true);
      })
      .catch(() => {
        // Jika diblokir kebijakan browser, langsung putar pada klik/sentuhan pertama
        window.addEventListener('pointerdown', startAudioOnInteraction, { passive: true });
        window.addEventListener('keydown', startAudioOnInteraction, { passive: true });
        window.addEventListener('touchend', startAudioOnInteraction, { passive: true });
      });

    return () => {
      removeInteractionListeners();
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
      audio.pause();
      audioRef.current = null;
    };
  }, [audioSrc, initialVolume]);

  const playMusic = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.play().catch((err) => console.error('Gagal memutar audio:', err));
  }, []);

  const toggleMusic = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      audio.play().catch((err) => console.error('Gagal memutar audio:', err));
    } else {
      audio.pause();
    }
  }, []);

  return { isPlaying, playMusic, toggleMusic };
}