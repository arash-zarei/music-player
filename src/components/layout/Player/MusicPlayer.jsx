import { FiMusic, FiAlertCircle } from "react-icons/fi";
import PlayerControls from "./PlayerControls";
import ProgressBar from "./ProgressBar";
import VolumeControl from "./VolumeControl";
import PlayQueue from "./PlayQueue";
import styles from "./MusicPlayer.module.css";
import usePlayer from "../../../hooks/usePlayer";

function MusicPlayer() {
  const { currentTrack, isLoading, error } = usePlayer();

  if (!currentTrack) return null;

  return (
    <footer className={styles["music-player"]}>
      <div className={styles["player-content"]}>
        <div className={styles["track-section"]}>
          <div className={styles["track-cover"]}>
            {currentTrack.coverPhoto?.url ? (
              <img src={currentTrack.coverPhoto.url} alt={currentTrack.name} />
            ) : (
              <FiMusic />
            )}
          </div>
          <div className={styles["track-info"]}>
            <h4 title={currentTrack.name}>{currentTrack.name}</h4>

            <p>{currentTrack.artist?.name || "خواننده نامشخص"}</p>
          </div>
        </div>
        <div className={styles["main-section"]}>
          <PlayerControls />

          <ProgressBar />
        </div>
        <div className={styles["actions-section"]}>
          <VolumeControl />

          <div className={styles["queue-section"]}>
            <PlayQueue />
          </div>
        </div>
      </div>
      {error && (
        <div className={styles["player-error"]}>
          <FiAlertCircle />
          <span>{error}</span>
        </div>
      )}
      {isLoading && <div className={styles["loading-line"]} />}
    </footer>
  );
}

export default MusicPlayer;
