import { Link } from "react-router-dom";
import { FiPlay } from "react-icons/fi";
import styles from "./MusicCard.module.css";

function MusicCard({ music }) {
  return (
    <Link to={`/music/${music.slug}`} className={styles["music-card"]}>
      <div className={styles["cover-wrapper"]}>
        <img
          src={music.coverPhoto?.url}
          alt={music.name}
          className={styles["music-cover"]}
          loading="lazy"
        />
        <div className={styles["play-overlay"]}>
          <FiPlay />
        </div>
      </div>
      <div className={styles["music-info"]}>
        <h3>{music.name}</h3>
        <span>{music.artist?.name || "خواننده نامشخص"}</span>
      </div>
    </Link>
  );
}

export default MusicCard;
