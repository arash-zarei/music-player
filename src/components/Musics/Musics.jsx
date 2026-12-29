import { useQuery } from "@apollo/client/react";
import { GET_ALL_MUSICS } from "../../graphql/queries";
import styles from "./Musics.module.css";
import Loading from "../shared/Loading/Loading.";
import MusicCard from "../shared/MusicCard/MusicCard";

function Musics() {
  const { data, loading, error } = useQuery(GET_ALL_MUSICS);

  if (loading) {
    return <Loading message="در حال دریافت آهنگ‌ها..." />;
  }

  if (error) {
    return (
      <div className={styles["error-message"]}>
        دریافت آهنگ‌ها با خطا مواجه شد.
      </div>
    );
  }

  const musics = data?.musics || [];

  return (
    <div className={styles["musics-page"]}>
      <div className={styles["page-header"]}>
        <div>
          <h1>همه آهنگ‌ها</h1>
          <p>مجموعه‌ای از آهنگ‌های مورد علاقه‌ات</p>
        </div>
        <span className={styles["item-count"]}>{musics.length} آهنگ</span>
      </div>
      {musics.length > 0 ? (
        <div className={styles["musics-grid"]}>
          {musics.map((music) => (
            <MusicCard key={music.id} music={music} tracks={musics} />
          ))}
        </div>
      ) : (
        <div className={styles["empty-message"]}>هنوز آهنگی ثبت نشده است.</div>
      )}
    </div>
  );
}

export default Musics;
