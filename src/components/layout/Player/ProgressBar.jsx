import usePlayer from "../../../hooks/usePlayer";
import styles from "./MusicPlayer.module.css";

function formatTime(time) {
  if (!Number.isFinite(time)) return "0:00";
  const minutes = Math.floor(time / 60);
  const seconds = Math.floor(time % 60);
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

function ProgressBar() {
  const { currentTime, duration, seekTo, isLoading } = usePlayer();
  const progress = duration ? (currentTime / duration) * 100 : 0;

  return (
    <div className={styles["progress-container"]}>
      <span className={styles["time"]}>{formatTime(currentTime)}</span>
      <input
        type="range"
        min="0"
        max={duration || 0}
        step="0.1"
        value={Math.min(currentTime, duration || 0)}
        onChange={(event) => seekTo(Number(event.target.value))}
        disabled={!duration || isLoading}
        className={styles["progress-bar"]}
        style={{
          "--progress": `${progress}%`,
        }}
        aria-label="موقعیت پخش آهنگ"
      />
      <span className={styles["time"]}>{formatTime(duration)}</span>
    </div>
  );
}

export default ProgressBar;
