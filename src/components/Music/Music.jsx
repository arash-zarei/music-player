import { Link, useParams } from "react-router-dom";
import { useQuery } from "@apollo/client/react";
import {
  FiMusic,
  FiUser,
  FiHeadphones,
  FiDisc,
  FiPlay,
  FiPause,
} from "react-icons/fi";

import { GET_MUSIC_DATA } from "../../graphql/queries";
import styles from "./Music.module.css";
import usePlayer from "../../hooks/usePlayer";
import Loading from "../shared/Loading/Loading.";
import MusicCard from "../shared/MusicCard/MusicCard";

function Music() {
  const { slug } = useParams();

  const { currentTrack, isPlaying, isLoading, playTrack, togglePlay } =
    usePlayer();

  const { data, loading, error } = useQuery(GET_MUSIC_DATA, {
    variables: { slug },
    skip: !slug,
  });

  if (loading) {
    return <Loading message="در حال دریافت اطلاعات آهنگ..." />;
  }

  if (error) {
    return (
      <div className={styles["message"]}>
        دریافت اطلاعات آهنگ با خطا مواجه شد.
      </div>
    );
  }

  const music = data?.music;

  if (!music) {
    return <div className={styles["message"]}>آهنگ موردنظر پیدا نشد.</div>;
  }

  const artist = music.artist;

  const relatedMusics =
    artist?.musics?.filter((item) => item.id !== music.id) || [];

  const artistTracks = artist?.musics || [music];

  const isCurrentTrack = currentTrack?.id === music.id;

  const handlePlay = () => {
    if (isCurrentTrack) {
      togglePlay();
      return;
    }

    playTrack(music, artistTracks);
  };

  return (
    <div className={styles["music-page"]}>
      <section className={styles["music-hero"]}>
        <div className={styles["hero-background"]}>
          <img src={music.coverPhoto?.url} alt="" />
        </div>
        <div className={styles["hero-content"]}>
          <div className={styles["cover-wrapper"]}>
            <div className={styles["cover-glow"]} />
            <img
              className={styles["music-cover"]}
              src={music.coverPhoto?.url}
              alt={music.name}
            />
          </div>
          <div className={styles["music-info"]}>
            <span className={styles["music-label"]}>
              <FiMusic />
              جزئیات آهنگ
            </span>
            <h1>{music.name}</h1>
            {artist && (
              <Link
                to={`/singers/${artist.slug}`}
                className={styles["artist-link"]}
              >
                <FiUser />
                {artist.name}
              </Link>
            )}
            <div className={styles["music-stats"]}>
              <div className={styles["stat-item"]}>
                <FiDisc />
                <span>موسیقی</span>
              </div>
              <div className={styles["stat-item"]}>
                <FiHeadphones />
                <span>پخش آنلاین</span>
              </div>
            </div>
            <button
              type="button"
              className={styles["play-button"]}
              onClick={handlePlay}
              disabled={isLoading && isCurrentTrack}
            >
              {isCurrentTrack && isPlaying ? <FiPause /> : <FiPlay />}
              <span>
                {isCurrentTrack && isPlaying
                  ? "توقف آهنگ"
                  : isCurrentTrack
                    ? "ادامه پخش"
                    : "پخش آهنگ"}
              </span>
            </button>
          </div>
        </div>
      </section>
      {music.lyrics?.html && (
        <section className={styles["lyrics-section"]}>
          <div className={styles["section-header"]}>
            <div>
              <span className={styles["section-subtitle"]}>متن ترانه</span>
              <h2>متن آهنگ {music.name}</h2>
            </div>
          </div>
          <div
            className={styles["lyrics-content"]}
            dangerouslySetInnerHTML={{
              __html: music.lyrics.html,
            }}
          />
        </section>
      )}
      {relatedMusics.length > 0 && (
        <section className={styles["related-section"]}>
          <div className={styles["section-header"]}>
            <div>
              <span className={styles["section-subtitle"]}>پیشنهاد شنیدنی</span>
              <h2>آهنگ‌های دیگر {artist?.name}</h2>
            </div>
          </div>
          <div className={styles["related-grid"]}>
            {relatedMusics.map((item) => (
              <MusicCard key={item.id} music={item} tracks={artistTracks} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

export default Music;
