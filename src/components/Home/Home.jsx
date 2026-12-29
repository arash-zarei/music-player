import { useQuery } from "@apollo/client/react";
import { FiMusic, FiUsers, FiArrowLeft } from "react-icons/fi";
import { Link } from "react-router-dom";
import { GET_ARTISTS, GET_ALL_MUSICS } from ".././../graphql/queries";
import styles from "./Home.module.css";
import Loading from "../shared/Loading/Loading.";
import ArtistCard from "../shared/ArtistCard/ArtistCard";
import MusicCard from "../shared/MusicCard/MusicCard";

function Home() {
  const {
    data: artistsData,
    loading: artistsLoading,
    error: artistsError,
  } = useQuery(GET_ARTISTS);

  const {
    data: musicsData,
    loading: musicsLoading,
    error: musicsError,
  } = useQuery(GET_ALL_MUSICS);

  const artists = artistsData?.artists || [];
  const musics = musicsData?.musics || [];

  if (artistsLoading || musicsLoading) {
    return <Loading message="در حال دریافت آهنگ‌ها و خوانندگان..." />;
  }

  if (artistsError || musicsError) {
    return (
      <div className={styles["error-message"]}>
        <FiMusic />
        <p>دریافت اطلاعات با خطا مواجه شد.</p>
        <span>لطفاً دوباره تلاش کن.</span>
      </div>
    );
  }

  return (
    <div className={styles.home}>
      <section className={styles.section}>
        <div className={styles["section-header"]}>
          <div className={styles["section-heading"]}>
            <div className={styles["section-icon"]}>
              <FiUsers />
            </div>
            <div>
              <h2>خوانندگان</h2>
              <p>خوانندگان محبوب خودت رو پیدا کن</p>
            </div>
          </div>
          <div className={styles["section-actions"]}>
            <span className={styles["item-count"]}>
              {artists.length} خواننده
            </span>
            <Link to="/singers/artists" className={styles["view-all"]}>
              مشاهده همه
              <FiArrowLeft />
            </Link>
          </div>
        </div>
        {artists.length > 0 ? (
          <div className={styles["artists-grid"]}>
            {artists.map((artist) => (
              <ArtistCard key={artist.id} artist={artist} />
            ))}
          </div>
        ) : (
          <div className={styles["empty-message"]}>
            هنوز خواننده‌ای ثبت نشده است.
          </div>
        )}
      </section>
      <section className={styles.section}>
        <div className={styles["section-header"]}>
          <div className={styles["section-heading"]}>
            <div className={styles["section-icon"]}>
              <FiMusic />
            </div>
            <div>
              <h2>همه آهنگ‌ها</h2>
              <p>مجموعه‌ای از آهنگ‌های مورد علاقه‌ات</p>
            </div>
          </div>
          <div className={styles["section-actions"]}>
            <span className={styles["item-count"]}>{musics.length} آهنگ</span>
            <Link to="/musics" className={styles["view-all"]}>
              مشاهده همه
              <FiArrowLeft />
            </Link>
          </div>
        </div>
        {musics.length > 0 ? (
          <div className={styles["musics-grid"]}>
            {musics.map((music) => (
              <MusicCard key={music.id} music={music} tracks={musics} />
            ))}
          </div>
        ) : (
          <div className={styles["empty-message"]}>
            هنوز آهنگی ثبت نشده است.
          </div>
        )}
      </section>
    </div>
  );
}

export default Home;
