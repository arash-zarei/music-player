import { FiMenu, FiBell, FiSearch, FiUser } from "react-icons/fi";
import styles from "./Header.module.css";

function Header({ onMenuClick }) {
  return (
    <header className={styles.header}>
      <button
        className={styles["menu-button"]}
        onClick={onMenuClick}
        aria-label="باز کردن منو"
      >
        <FiMenu />
      </button>
      <div className={styles["search-box"]}>
        <FiSearch />
        <input type="text" placeholder="جستجوی آهنگ، خواننده یا آلبوم..." />
      </div>
      <div className={styles["header-actions"]}>
        <button className={styles["notification-button"]} aria-label="اعلان‌ها">
          <FiBell />
          <span />
        </button>
        <div className={styles.profile}>
          <div className={styles["profile-icon"]}>
            <FiUser />
          </div>
          <div className={styles["profile-info"]}>
            <span>کاربر مهمان</span>
            <small>خوش آمدید!</small>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
