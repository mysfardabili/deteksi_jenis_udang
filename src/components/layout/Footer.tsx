import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="bg-gradient-to-br from-[#03045E] to-[#0077B6] text-white py-10 mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-6">
          {/* Brand */}
          <div className="text-center md:text-left">
            <div className="flex items-center gap-2 justify-center md:justify-start mb-2">
              <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                <span className="text-lg">🦐</span>
              </div>
              <span className="font-bold text-lg">Sistem Pakar Udang</span>
            </div>
            <p className="text-blue-200 text-sm max-w-xs">
              Sistem identifikasi cerdas berbasis kecerdasan buatan untuk membantu identifikasi spesies udang air tawar dan laut.
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-col items-center md:items-start gap-2">
            <span className="font-semibold text-blue-100 text-sm">Navigasi</span>
            <Link to="/" className="text-blue-200 hover:text-white text-sm transition-colors">Beranda</Link>
            <Link to="/identifikasi" className="text-blue-200 hover:text-white text-sm transition-colors">Identifikasi</Link>
            <Link to="/database" className="text-blue-200 hover:text-white text-sm transition-colors">Database Udang</Link>
          </div>

          {/* Institution */}
          <div className="text-center md:text-right">
            <div className="text-blue-100 text-sm font-semibold">Dikembangkan oleh</div>
            <div className="text-white font-bold">Program Studi Biologi</div>
            <div className="text-blue-200 text-sm">Universitas Ahmad Dahlan</div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-8 pt-4 text-center text-blue-300 text-xs">
          © {new Date().getFullYear()} Sistem Pakar Pendeteksi Jenis Udang Air Tawar & Laut — UAD Biologi
        </div>
      </div>
    </footer>
  );
}
