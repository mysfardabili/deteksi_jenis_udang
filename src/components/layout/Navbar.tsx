import { Link, NavLink } from 'react-router-dom';

export function Navbar() {
  return (
    <nav className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-blue-100 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 bg-gradient-to-br from-[#0077B6] to-[#00B4D8] rounded-xl flex items-center justify-center shadow-md group-hover:shadow-[#0077B6]/40 transition-shadow">
              <span className="text-white text-lg">🦐</span>
            </div>
            <div className="hidden sm:block">
              <div className="font-bold text-[#0077B6] leading-tight text-sm">Sistem Pakar Udang</div>
              <div className="text-xs text-gray-400 leading-tight">UAD Biologi</div>
            </div>
          </Link>

          {/* Nav Links */}
          <div className="flex items-center gap-1 sm:gap-2">
            <NavLink
              to="/identifikasi"
              className={({ isActive }) =>
                `px-3 sm:px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-[#0077B6] text-white shadow-md'
                    : 'text-gray-600 hover:text-[#0077B6] hover:bg-blue-50'
                }`
              }
            >
              🔍 Identifikasi
            </NavLink>
            <NavLink
              to="/database"
              className={({ isActive }) =>
                `px-3 sm:px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-[#0077B6] text-white shadow-md'
                    : 'text-gray-600 hover:text-[#0077B6] hover:bg-blue-50'
                }`
              }
            >
              📚 Database
            </NavLink>
          </div>
        </div>
      </div>
    </nav>
  );
}
