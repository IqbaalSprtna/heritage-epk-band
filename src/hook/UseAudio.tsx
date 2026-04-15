import { useEffect, useRef, useState } from "react";

export const useAudio = (url: string, autoPlay = false) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const currentAudio = audioRef.current;
    if (currentAudio) {
      currentAudio.pause();
      currentAudio.currentTime = 0;
      audioRef.current = null;
    }

    if (!url) {
      return;
    }

    const newAudio = new Audio(url);
    audioRef.current = newAudio;

    const handlePlay = () => setPlaying(true);
    const handlePause = () => setPlaying(false);
    const handleEnded = () => setPlaying(false);

    newAudio.addEventListener("play", handlePlay);
    newAudio.addEventListener("pause", handlePause);
    newAudio.addEventListener("ended", handleEnded);

    if (autoPlay) {
      const playPromise = newAudio.play();
      if (playPromise instanceof Promise) {
        playPromise.catch(() => {
          setPlaying(false);
        });
      }
    }

    return () => {
      newAudio.pause();
      newAudio.currentTime = 0;
      newAudio.removeEventListener("play", handlePlay);
      newAudio.removeEventListener("pause", handlePause);
      newAudio.removeEventListener("ended", handleEnded);
      audioRef.current = null;
    };
  }, [url, autoPlay]);

  const play = () => {
    const audio = audioRef.current;
    if (!audio) return;
    const playPromise = audio.play();
    if (playPromise instanceof Promise) {
      playPromise.catch(() => {
        setPlaying(false);
      });
    }
  };

  const pause = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.pause();
  };

  const toggle = () => {
    if (playing) {
      pause();
    } else {
      play();
    }
  };

  return { playing, play, pause, toggle };
};
