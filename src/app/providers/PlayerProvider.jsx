import { useRef, useState } from "react";
import PlayerContext from "../../context/PlayerContext";

function PlayerProvider({ children }) {
  const audioRef = useRef(null);

  const [currentTrack, setCurrentTrack] = useState(null);
  const [queue, setQueue] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(-1);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const [volume, setVolume] = useState(0.7);
  const [isMuted, setIsMuted] = useState(false);

  const [isShuffle, setIsShuffle] = useState(false);
  const [repeatMode, setRepeatMode] = useState("off");

  const playTrack = async (track, tracks = []) => {
    const audio = audioRef.current;

    if (!track?.file?.url) {
      audio?.pause();
      setIsPlaying(false);
      setError("فایل صوتی این آهنگ در دسترس نیست.");
      return;
    }

    if (!audio) return;

    const updatedQueue = tracks.some((item) => item.id === track.id)
      ? tracks
      : [track, ...tracks];

    const index = updatedQueue.findIndex((item) => item.id === track.id);

    setQueue(updatedQueue);
    setCurrentIndex(index);
    setCurrentTrack(track);

    setCurrentTime(0);
    setDuration(0);
    setError(null);
    setIsLoading(true);

    audio.src = track.file.url;
    audio.load();

    try {
      await audio.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
      setError("پخش آهنگ امکان‌پذیر نیست.");
    } finally {
      setIsLoading(false);
    }
  };

  const togglePlay = async () => {
    const audio = audioRef.current;

    if (!audio || !currentTrack) return;

    if (audio.paused) {
      try {
        await audio.play();
        setIsPlaying(true);
        setError(null);
      } catch {
        setIsPlaying(false);
        setError("پخش آهنگ امکان‌پذیر نیست.");
      }
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  };

  const playAtIndex = async (index) => {
    const track = queue[index];

    if (!track) return;

    await playTrack(track, queue);
  };

  const nextTrack = () => {
    if (!queue.length || currentIndex === -1) return;

    let nextIndex;

    if (isShuffle && queue.length > 1) {
      do {
        nextIndex = Math.floor(Math.random() * queue.length);
      } while (nextIndex === currentIndex);
    } else {
      nextIndex = currentIndex + 1;
    }

    if (nextIndex >= queue.length) {
      if (repeatMode === "all") {
        nextIndex = 0;
      } else {
        const audio = audioRef.current;

        audio?.pause();

        if (audio) audio.currentTime = 0;

        setCurrentTime(0);
        setIsPlaying(false);
        return;
      }
    }

    playAtIndex(nextIndex);
  };

  const previousTrack = () => {
    const audio = audioRef.current;

    if (!audio || !queue.length || currentIndex === -1) return;

    if (audio.currentTime > 3) {
      audio.currentTime = 0;
      setCurrentTime(0);
      return;
    }

    let previousIndex = currentIndex - 1;

    if (previousIndex < 0) {
      previousIndex = repeatMode === "all" ? queue.length - 1 : 0;
    }

    playAtIndex(previousIndex);
  };

  const seekTo = (time) => {
    const audio = audioRef.current;

    if (!audio || !Number.isFinite(time)) return;

    audio.currentTime = Math.max(0, Math.min(time, duration));
    setCurrentTime(audio.currentTime);
  };

  const changeVolume = (value) => {
    const audio = audioRef.current;

    const newVolume = Math.max(0, Math.min(1, value));

    setVolume(newVolume);

    if (!audio) return;

    audio.volume = newVolume;
    audio.muted = newVolume === 0;

    setIsMuted(newVolume === 0);
  };

  const toggleMute = () => {
    const audio = audioRef.current;

    if (!audio) return;

    audio.muted = !audio.muted;
    setIsMuted(audio.muted);
  };

  const toggleShuffle = () => {
    setIsShuffle((previous) => !previous);
  };

  const toggleRepeat = () => {
    setRepeatMode((previous) => {
      if (previous === "off") return "all";
      if (previous === "all") return "one";
      return "off";
    });
  };

  const handleEnded = async () => {
    if (repeatMode === "one") {
      const audio = audioRef.current;

      if (!audio) return;

      audio.currentTime = 0;

      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
        setError("پخش آهنگ امکان‌پذیر نیست.");
      }

      return;
    }

    nextTrack();
  };

  const value = {
    audioRef,
    currentTrack,
    queue,
    currentIndex,
    isPlaying,
    isLoading,
    error,
    currentTime,
    duration,
    volume,
    isMuted,
    isShuffle,
    repeatMode,
    playTrack,
    togglePlay,
    nextTrack,
    previousTrack,
    playAtIndex,
    seekTo,
    changeVolume,
    toggleMute,
    toggleShuffle,
    toggleRepeat,
  };

  return (
    <PlayerContext.Provider value={value}>
      {children}
      <audio
        ref={audioRef}
        volume={volume}
        onTimeUpdate={(event) =>
          setCurrentTime(event.currentTarget.currentTime)
        }
        onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)}
        onWaiting={() => setIsLoading(true)}
        onCanPlay={() => setIsLoading(false)}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={handleEnded}
        onError={() => {
          setIsPlaying(false);
          setIsLoading(false);
          setError("خطا در بارگذاری فایل صوتی.");
        }}
      />
    </PlayerContext.Provider>
  );
}

export default PlayerProvider;
