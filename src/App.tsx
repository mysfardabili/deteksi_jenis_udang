import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import LandingPage from './pages/LandingPage';
import IdentifikasiPage from './pages/IdentifikasiPage';
import HasilPage from './pages/HasilPage';
import DatabasePage from './pages/DatabasePage';
import DetailSpesiesPage from './pages/DetailSpesiesPage';
import NotFoundPage from './pages/NotFoundPage';

function App() {
  return (
    <BrowserRouter>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/identifikasi" element={<IdentifikasiPage />} />
            <Route path="/hasil" element={<HasilPage />} />
            <Route path="/database" element={<DatabasePage />} />
            <Route path="/database/:id" element={<DetailSpesiesPage />} />
            {/* Redirect old paths */}
            <Route path="/home" element={<Navigate to="/" replace />} />
            {/* 404 */}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
