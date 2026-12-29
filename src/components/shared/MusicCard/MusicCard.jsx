import { Link } from "react-router-dom";
import { FiPlay, FiPause, FiMusic } from "react-icons/fi";
import usePlayer from "../../../hooks/usePlayer";
import styles from "./MusicCard.module.css";

function MusicCard({ music, tracks = [] }) {
  const { playTrack, togglePlay, currentTrack, isPlaying } = usePlayer();

  const isCurrentTrack = currentTrack?.id === music.id;

  const handlePlay = (event) => {
    event.preventDefault();
    event.stopPropagation();

    if (isCurrentTrack) {
      togglePlay();
      return;
    }

    playTrack(music, tracks);
  };

  return (
    <article className={styles["music-card"]}>
      <Link to={`/music/${music.slug}`} className={styles["card-link"]}>
        <div className={styles["cover-wrapper"]}>
          {music.coverPhoto?.url ? (
            <img
              src={music.coverPhoto.url}
              alt={music.name}
              className={styles["cover-image"]}
            />
          ) : (
            <div className={styles["cover-placeholder"]}>
              <FiMusic />
            </div>
          )}
        </div>
        <div className={styles["music-info"]}>
          <h3>{music.name}</h3>
          <p>{music.artist?.name || "خواننده نامشخص"}</p>
        </div>
      </Link>
      <button
        type="button"
        className={styles["play-button"]}
        onClick={handlePlay}
        disabled={!music.file?.url}
        aria-label={isCurrentTrack && isPlaying ? "توقف آهنگ" : "پخش آهنگ"}
      >
        {isCurrentTrack && isPlaying ? <FiPause /> : <FiPlay />}
      </button>
    </article>
  );
}

export default MusicCard;
