import { Link } from "react-router-dom";
import styles from "./ArtistCard.module.css";

function ArtistCard({ artist }) {
  return (
    <Link to={`/singers/${artist.slug}`} className={styles["artist-card"]}>
      <div className={styles["image-wrapper"]}>
        <img
          src={artist.image?.url}
          alt={artist.name}
          className={styles["artist-image"]}
          loading="lazy"
        />
      </div>
      <h3>{artist.name}</h3>
      <span>مشاهده آهنگ‌ها</span>
    </Link>
  );
}

export default ArtistCard;
