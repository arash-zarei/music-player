import {
  FiPlay,
  FiPause,
  FiSkipBack,
  FiSkipForward,
  FiShuffle,
  FiRepeat,
  FiLoader,
} from "react-icons/fi";
import styles from "./MusicPlayer.module.css";
import usePlayer from "../../../hooks/usePlayer";

function PlayerControls() {
  const {
    isPlaying,
    isLoading,
    isShuffle,
    repeatMode,
    togglePlay,
    nextTrack,
    previousTrack,
    toggleShuffle,
    toggleRepeat,
    currentTrack,
  } = usePlayer();

  return (
    <div className={styles["player-controls-wrapper"]}>
      <div className={styles["player-controls"]}>
        <button
          type="button"
          onClick={toggleShuffle}
          className={isShuffle ? styles["active"] : ""}
          title="پخش تصادفی"
          aria-label="پخش تصادفی"
        >
          <FiShuffle />
        </button>
        <button
          type="button"
          onClick={previousTrack}
          title="آهنگ قبلی"
          aria-label="آهنگ قبلی"
          disabled={!currentTrack}
        >
          <FiSkipBack />
        </button>
        <button
          type="button"
          onClick={togglePlay}
          className={styles["main-play-button"]}
          title={isPlaying ? "توقف" : "پخش"}
          aria-label={isPlaying ? "توقف" : "پخش"}
          disabled={!currentTrack || isLoading}
        >
          {isLoading ? (
            <FiLoader className={styles["loading-icon"]} />
          ) : isPlaying ? (
            <FiPause />
          ) : (
            <FiPlay />
          )}
        </button>
        <button
          type="button"
          onClick={nextTrack}
          title="آهنگ بعدی"
          aria-label="آهنگ بعدی"
          disabled={!currentTrack}
        >
          <FiSkipForward />
        </button>
        <button
          type="button"
          onClick={toggleRepeat}
          className={repeatMode !== "off" ? styles["active"] : ""}
          title={
            repeatMode === "one"
              ? "تکرار آهنگ"
              : repeatMode === "all"
                ? "تکرار صف"
                : "بدون تکرار"
          }
          aria-label="تغییر حالت تکرار"
        >
          <FiRepeat />
          {repeatMode === "one" && (
            <span className={styles["repeat-one"]}>1</span>
          )}
        </button>
      </div>
    </div>
  );
}

export default PlayerControls;
