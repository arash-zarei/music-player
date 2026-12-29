import Layout from "./components/layout/Layout";
import { Routes, Route, Navigate } from "react-router-dom";

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<h1>Home</h1>} />
        <Route path="/musics/:slug?" element={<h1>MusicsPage</h1>} />
        <Route path="/musics/" element={<Navigate to="/musics/divar" />} />
        <Route path="/singers/:slug" element={<h1>SingerPage</h1>} />
        <Route path="/music/:slug" element={<h1>MusicPage</h1>} />
      </Routes>
    </Layout>
  );
}

export default App;
