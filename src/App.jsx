import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/layout/Layout";
import HomePage from "./pages/HomePage";
import MusicsPage from "./pages/MusicsPage";
import SingerPage from "./pages/SingerPage";
import MusicPage from "./pages/MusicPage";
import ArtistsPage from "./pages/ArtistsPage";
import ScrollToTop from "./components/shared/ScrollToTop/ScrollToTop";

function App() {
  return (
    <Layout>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/musics" element={<MusicsPage />} />
        <Route path="/singers/artists" element={<ArtistsPage />} />
        <Route path="/music/:slug" element={<MusicPage />} />
        <Route path="/singers/:slug" element={<SingerPage />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Layout>
  );
}

export default App;
