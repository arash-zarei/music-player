import { useState } from "react";
import { FiList, FiX, FiMusic, FiPlay, FiPause } from "react-icons/fi";
import styles from "./MusicPlayer.module.css";
import usePlayer from "../../../hooks/usePlayer";

function PlayQueue() {
  const [isOpen, setIsOpen] = useState(false);
  const { queue, currentTrack, isPlaying, playAtIndex } = usePlayer();
  if (!queue.length) return null;

  return (
    <div className={styles["queue-wrapper"]}>
      <button
        type="button"
        className={`${styles["queue-toggle"]} ${
          isOpen ? styles["active"] : ""
        }`}
        onClick={() => setIsOpen((previous) => !previous)}
        title="صف پخش"
        aria-label="نمایش صف پخش"
      >
        {isOpen ? <FiX /> : <FiList />}
      </button>

      {isOpen && (
        <div className={styles["queue-panel"]}>
          <div className={styles["queue-header"]}>
            <div>
              <h3>صف پخش</h3>
              <span>{queue.length} آهنگ</span>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="بستن صف پخش"
            >
              <FiX />
            </button>
          </div>
          <div className={styles["queue-list"]}>
            {queue.map((track, index) => {
              const isCurrent = currentTrack?.id === track.id;
              return (
                <button
                  type="button"
                  key={track.id}
                  className={`${styles["queue-item"]} ${
                    isCurrent ? styles["current-track"] : ""
                  }`}
                  onClick={() => playAtIndex(index)}
                >
                  <div className={styles["queue-cover"]}>
                    {track.coverPhoto?.url ? (
                      <img src={track.coverPhoto.url} alt="" />
                    ) : (
                      <FiMusic />
                    )}
                  </div>
                  <div className={styles["queue-track-info"]}>
                    <h4>{track.name}</h4>
                    <p>{track.artist?.name || "خواننده نامشخص"}</p>
                  </div>
                  <span className={styles["queue-play-icon"]}>
                    {isCurrent && isPlaying ? <FiPause /> : <FiPlay />}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export default PlayQueue;
