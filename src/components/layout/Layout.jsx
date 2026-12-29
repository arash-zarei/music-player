import { useState } from "react";
import styles from "./Layout.module.css";
import Sidebar from "./Sidebar/Sidebar";
import Header from "./Header/Header";
import MusicPlayer from "./player/MusicPlayer";

function Layout({ children }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const closeSidebar = () => setIsSidebarOpen(false);

  return (
    <div className={styles["app-layout"]}>
      <Sidebar isOpen={isSidebarOpen} onClose={closeSidebar} />
      {isSidebarOpen && (
        <div className={styles["sidebar-overlay"]} onClick={closeSidebar} />
      )}
      <div className={styles["main-wrapper"]}>
        <Header onMenuClick={() => setIsSidebarOpen(true)} />
        <main className={styles["main-content"]}>{children}</main>
      </div>
      <MusicPlayer />
    </div>
  );
}

export default Layout;
