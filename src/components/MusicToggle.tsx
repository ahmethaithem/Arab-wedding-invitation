import { Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import weddingMusic from "../music.mp3";

export default function MusicToggle() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    return () => {
      audioRef.current?.pause();
    };
  }, []);

  const handleToggle = async () => {
    const audio = audioRef.current;

    if (!audio) {
      return;
    }

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      return;
    }

    try {
      audio.volume = 0.35;
      await audio.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  };

  return (
    <>
      <audio ref={audioRef} src={weddingMusic} loop preload="auto" />
      <button
        type="button"
        aria-label={isPlaying ? "إيقاف الموسيقى" : "تشغيل الموسيقى"}
        onClick={handleToggle}
        className="fixed bottom-4 left-4 z-40 grid size-11 place-items-center rounded-full border border-champagne/45 bg-ivory/88 text-oldgold shadow-[0_14px_34px_rgba(84,53,25,0.16)] backdrop-blur-md transition hover:-translate-y-0.5 hover:border-oldgold/55 hover:bg-pearl focus:outline-none focus-visible:ring-2 focus-visible:ring-oldgold focus-visible:ring-offset-2 focus-visible:ring-offset-ivory sm:bottom-5 sm:left-5 sm:size-12"
      >
        {isPlaying ? (
          <Volume2 size={21} strokeWidth={1.8} />
        ) : (
          <VolumeX size={21} strokeWidth={1.8} />
        )}
      </button>
    </>
  );
}
