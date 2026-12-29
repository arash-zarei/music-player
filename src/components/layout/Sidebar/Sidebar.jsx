import { NavLink } from "react-router-dom";
import {
  FiHome,
  FiMusic,
  FiUsers,
  FiHeart,
  FiDisc,
  FiPlus,
  FiX,
  FiHeadphones,
} from "react-icons/fi";

import styles from "./Sidebar.module.css";

function Sidebar({ isOpen, onClose }) {
  const menuItems = [
    { title: "خانه", path: "/", icon: <FiHome /> },
    { title: "آهنگ‌ها", path: "/musics", icon: <FiMusic /> },
    { title: "خوانندگان", path: "/singers/artists", icon: <FiUsers /> },
  ];

  const libraryItems = [
    { title: "علاقه‌مندی‌ها", path: "/favorites", icon: <FiHeart /> },
    { title: "پلی‌لیست‌های من", path: "/playlists", icon: <FiDisc /> },
  ];

  const renderLinks = (items) =>
    items.map((item) => (
      <NavLink
        key={item.path}
        to={item.path}
        onClick={onClose}
        end={item.path === "/"}
        className={({ isActive }) =>
          `${styles["sidebar-link"]} ${isActive ? styles.active : ""}`
        }
      >
        <span className={styles["link-icon"]}>{item.icon}</span>
        <span>{item.title}</span>
      </NavLink>
    ));

  return (
    <aside className={`${styles.sidebar} ${isOpen ? styles.open : ""}`}>
      <div className={styles["sidebar-header"]}>
        <div className={styles.logo}>
          <div className={styles["logo-icon"]}>
            <FiHeadphones />
          </div>
          <span>موزیک‌پلاس</span>
        </div>
        <button
          className={styles["close-button"]}
          onClick={onClose}
          aria-label="بستن منو"
        >
          <FiX />
        </button>
      </div>
      <div className={styles["sidebar-content"]}>
        <div className={styles["menu-section"]}>
          <h3 className={styles["section-title"]}>منوی اصلی</h3>
          <nav className={styles["sidebar-nav"]}>{renderLinks(menuItems)}</nav>
        </div>
        <div className={styles["menu-section"]}>
          <h3 className={styles["section-title"]}>کتابخانه من</h3>
          <nav className={styles["sidebar-nav"]}>
            {renderLinks(libraryItems)}
          </nav>
        </div>
        <div className={styles["playlist-section"]}>
          <div className={styles["playlist-header"]}>
            <h3 className={styles["section-title"]}>پلی‌لیست‌ها</h3>
            <button
              className={styles["add-playlist"]}
              aria-label="افزودن پلی‌لیست"
            >
              <FiPlus />
            </button>
          </div>
          <p className={styles["empty-playlist"]}>هنوز پلی‌لیستی نساختی!</p>
        </div>
      </div>
      <div className={styles["sidebar-footer"]}>
        <p>با موسیقی زندگی کن 🎵</p>
        <span>نسخه ۱.۰.۰</span>
      </div>
    </aside>
  );
}

export default Sidebar;
