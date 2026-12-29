import { FiHeadphones } from "react-icons/fi";
import styles from "./Loading.module.css";

function Loading({ message = "در حال بارگذاری..." }) {
  return (
    <div className={styles["loading-container"]}>
      <div className={styles["loading-content"]}>
        <div className={styles["loading-icon"]}>
          <FiHeadphones />
        </div>
        <div className={styles["loading-spinner"]}>
          <span />
        </div>
        <p>{message}</p>
      </div>
    </div>
  );
}

export default Loading;
