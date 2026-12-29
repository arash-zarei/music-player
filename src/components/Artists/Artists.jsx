import { useQuery } from "@apollo/client/react";
import { FiUsers } from "react-icons/fi";
import { GET_ARTISTS } from "../../graphql/queries";
import styles from "./Artists.module.css";
import Loading from "../shared/Loading/Loading.";
import ArtistCard from "../shared/ArtistCard/ArtistCard";

function Artists() {
  const { data, loading, error } = useQuery(GET_ARTISTS);

  if (loading) {
    return <Loading message="در حال دریافت خوانندگان..." />;
  }

  if (error) {
    return (
      <div className={styles["error-message"]}>
        دریافت اطلاعات خوانندگان با خطا مواجه شد.
      </div>
    );
  }

  const artists = data?.artists || [];

  return (
    <div className={styles["artists-page"]}>
      <div className={styles["page-header"]}>
        <div className={styles["page-title"]}>
          <div className={styles["title-icon"]}>
            <FiUsers />
          </div>
          <div>
            <h1>همه خوانندگان</h1>
            <p>خوانندگان مورد علاقه‌ات رو پیدا کن</p>
          </div>
        </div>
        <span className={styles["item-count"]}>{artists.length} خواننده</span>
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
    </div>
  );
}

export default Artists;
