import { useParams } from "react-router-dom";
import { useQuery } from "@apollo/client/react";
import { FiMusic, FiUser, FiHeadphones } from "react-icons/fi";
import { GET_ARTIST } from "../../graphql/queries";

import styles from "./Singer.module.css";
import Loading from "../shared/Loading/Loading.";
import MusicCard from "../shared/MusicCard/MusicCard";

function Singer() {
  const { slug } = useParams();

  const { data, loading, error } = useQuery(GET_ARTIST, {
    variables: { slug },
    skip: !slug,
  });

  if (loading) {
    return <Loading message="در حال دریافت اطلاعات خواننده..." />;
  }

  if (error) {
    return (
      <div className={styles["message"]}>
        دریافت اطلاعات خواننده با خطا مواجه شد.
      </div>
    );
  }

  const artist = data?.artist;

  if (!artist) {
    return <div className={styles["message"]}>خواننده موردنظر پیدا نشد.</div>;
  }

  const musics = artist.musics || [];

  return (
    <div className={styles["singer-page"]}>
      <section className={styles["artist-hero"]}>
        <div className={styles["hero-background"]}>
          <img src={artist.image?.url} alt="" />
        </div>
        <div className={styles["hero-content"]}>
          <div className={styles["artist-info"]}>
            <span className={styles["artist-label"]}>
              <FiUser />
              صفحه خواننده
            </span>
            <h1>{artist.name}</h1>
            {artist.description?.html && (
              <div
                className={styles["artist-description"]}
                dangerouslySetInnerHTML={{
                  __html: artist.description.html,
                }}
              />
            )}
            <div className={styles["artist-stats"]}>
              <div className={styles["stat-item"]}>
                <FiMusic />
                <span>{musics.length} آهنگ</span>
              </div>
              <div className={styles["stat-item"]}>
                <FiHeadphones />
                <span>مجموعه موسیقی</span>
              </div>
            </div>
          </div>
          <div className={styles["artist-image-wrapper"]}>
            <div className={styles["image-glow"]} />
            <img
              className={styles["artist-image"]}
              src={artist.image?.url}
              alt={artist.name}
            />
          </div>
        </div>
      </section>
      <section className={styles["musics-section"]}>
        <div className={styles["section-header"]}>
          <div>
            <span className={styles["section-subtitle"]}>مجموعه آثار</span>
            <h2>آهنگ‌های {artist.name}</h2>
          </div>
          <span className={styles["music-count"]}>{musics.length} آهنگ</span>
        </div>
        {musics.length > 0 ? (
          <div className={styles["musics-grid"]}>
            {musics.map((music) => (
              <MusicCard key={music.id} music={music} tracks={musics} />
            ))}
          </div>
        ) : (
          <div className={styles["message"]}>
            هنوز آهنگی برای این خواننده ثبت نشده است.
          </div>
        )}
      </section>
    </div>
  );
}

export default Singer;
