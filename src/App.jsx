import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/layout/Layout";
import HomePage from "./pages/HomePage";
import MusicsPage from "./pages/MusicsPage";
import ArtistsPage from "./pages/ArtistsPage";

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/musics/:slug?" element={<MusicsPage />} />
        <Route path="/musics/" element={<Navigate to="/musics/divar" />} />
        <Route path="/singers/:slug" element={<ArtistsPage />} />
        <Route path="/music/:slug" element={<h1>MusicPage</h1>} />
      </Routes>
    </Layout>
  );
}

export default App;
