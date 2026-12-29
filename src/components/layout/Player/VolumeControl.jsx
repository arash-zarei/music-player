import { FiVolume2, FiVolumeX } from "react-icons/fi";
import styles from "./MusicPlayer.module.css";
import usePlayer from "../../../hooks/usePlayer";

function VolumeControl() {
  const { volume, isMuted, changeVolume, toggleMute } = usePlayer();

  return (
    <div className={styles["volume-control"]}>
      <button
        type="button"
        onClick={toggleMute}
        title={isMuted || volume === 0 ? "فعال کردن صدا" : "قطع صدا"}
        aria-label={isMuted || volume === 0 ? "فعال کردن صدا" : "قطع صدا"}
      >
        {isMuted || volume === 0 ? <FiVolumeX /> : <FiVolume2 />}
      </button>
      <input
        type="range"
        min="0"
        max="1"
        step="0.01"
        value={isMuted ? 0 : volume}
        onChange={(event) => changeVolume(Number(event.target.value))}
        className={styles["volume-bar"]}
        aria-label="میزان صدا"
        style={{
          "--volume": `${(isMuted ? 0 : volume) * 100}%`,
        }}
      />
    </div>
  );
}

export default VolumeControl;
