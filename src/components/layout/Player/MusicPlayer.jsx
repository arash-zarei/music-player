import {
  FiSkipBack,
  FiSkipForward,
  FiPlay,
  FiHeart,
  FiVolume2,
  FiRepeat,
  FiShuffle,
  FiList,
} from "react-icons/fi";

import styles from "./MusicPlayer.module.css";

function MusicPlayer() {
  return (
    <div className={styles["player-container"]}>
      <div className={styles["track-info"]}>
        <div className={styles["track-cover"]}>
          <FiPlay />
        </div>
        <div className={styles["track-details"]}>
          <h4>هنوز آهنگی انتخاب نشده</h4>
          <span>یک آهنگ برای پخش انتخاب کن</span>
        </div>
        <button
          className={styles["favorite-button"]}
          aria-label="افزودن به علاقه‌مندی‌ها"
        >
          <FiHeart />
        </button>
      </div>
      <div className={styles["player-controls"]}>
        <div className={styles["control-buttons"]}>
          <button aria-label="پخش تصادفی">
            <FiShuffle />
          </button>
          <button aria-label="آهنگ قبلی">
            <FiSkipForward />
          </button>
          <button className={styles["play-button"]} aria-label="پخش">
            <FiPlay />
          </button>
          <button aria-label="آهنگ بعدی">
            <FiSkipBack />
          </button>
          <button aria-label="تکرار">
            <FiRepeat />
          </button>
        </div>
        <div className={styles["progress-container"]}>
          <span>۰:۰۰</span>
          <div className={styles["progress-bar"]}>
            <div className={styles["progress-fill"]} />
          </div>
          <span>۰:۰۰</span>
        </div>
      </div>
      <div className={styles["player-options"]}>
        <button aria-label="لیست پخش">
          <FiList />
        </button>
        <button aria-label="صدا">
          <FiVolume2 />
        </button>
        <div className={styles["volume-bar"]}>
          <div />
        </div>
      </div>
    </div>
  );
}

export default MusicPlayer;
