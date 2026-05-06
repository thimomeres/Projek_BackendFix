import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import logo from "../assets/logo.png";

export default function Header() {
  const nav = useNavigate();

  // 🔐 State untuk memantau status login dan role user
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("token"));
  const [role, setRole] = useState(localStorage.getItem("role"));
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // 🔄 Sinkronisasi state saat ada perubahan di localStorage (misal: setelah login/logout)
  useEffect(() => {
    const checkLogin = () => {
      setIsLoggedIn(!!localStorage.getItem("token"));
      setRole(localStorage.getItem("role"));
    };

    window.addEventListener("storage", checkLogin);
    return () => window.removeEventListener("storage", checkLogin);
  }, []);

  // 🔓 Fungsi Logout: Menghapus data sesi dan mengarahkan ke halaman login
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");

    // Memicu event storage agar state di komponen lain ikut terupdate
    window.dispatchEvent(new Event("storage"));

    nav("/");
  };

  return (
    <header className="fixed top-0 left-0 w-full bg-gradient-to-b from-slate-900/95 via-slate-900/90 to-slate-900/80 backdrop-blur-xl z-50 shadow-lg border-b border-blue-500/20">
      <div className="max-w-7xl mx-auto flex items-center justify-between py-4 px-4 sm:px-6 lg:px-8">
        {/* --- LOGO & BRANDING --- */}
        <Link to="/home" className="flex items-center gap-3 group">
          <div className="h-10 w-10 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-lg flex items-center justify-center transition-transform group-hover:scale-110">
            <img
              src={logo}
              alt="Logo"
              className="h-6 w-6 object-contain filter brightness-0 invert"
            />
          </div>
          <div className="hidden sm:block">
            <h1 className="text-sm font-black text-white leading-none tracking-tighter">
              UNIVERSITAS
            </h1>
            <p className="text-xs text-blue-300 font-bold tracking-widest">
              KLABAT
            </p>
          </div>
        </Link>

        {/* --- DESKTOP NAV --- */}
        <div className="hidden sm:flex items-center gap-6">
          <Link
            to="/home"
            className="text-white text-sm font-medium hover:text-blue-300 transition-colors"
          >
            🏠 Home
          </Link>

          {/* 🛠 KHUSUS ADMIN: Dashboard & Notifikasi */}
          {isLoggedIn && role === "admin" && (
            <>
              <Link
                to="/admin"
                className="text-yellow-400 text-sm font-bold hover:text-yellow-500 transition-colors"
              >
                📊 Dashboard
              </Link>

              <Link
                to="/admin/notifications"
                className="relative text-white text-sm font-medium hover:text-blue-300 transition-colors flex items-center gap-1"
              >
                🔔 Notifikasi
                {/* Badge Notifikasi Berdenyut */}
                <span className="flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                </span>
              </Link>
            </>
          )}

          {/* Label Role User */}
          {isLoggedIn && (
            <span className="text-[10px] px-2 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-200 font-black uppercase tracking-tighter">
              {role === "admin" ? "Admin Mode" : "User Member"}
            </span>
          )}

          {/* Tombol Login/Logout */}
          {!isLoggedIn ? (
            <Link
              to="/"
              className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-full transition-all shadow-lg shadow-blue-600/30"
            >
              Login
            </Link>
          ) : (
            <button
              onClick={handleLogout}
              className="px-5 py-2 bg-red-500/10 hover:bg-red-600 border border-red-500 text-red-500 hover:text-white text-sm font-bold rounded-full transition-all"
            >
              Logout
            </button>
          )}
        </div>

        {/* --- MOBILE TOGGLE --- */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="sm:hidden text-white p-2"
        >
          {isMenuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* --- MOBILE MENU --- */}
      {isMenuOpen && (
        <div className="sm:hidden bg-slate-900 border-t border-white/10 p-5 space-y-4 animate-in slide-in-from-top duration-300">
          <Link
            to="/home"
            className="block text-white font-medium"
            onClick={() => setIsMenuOpen(false)}
          >
            🏠 Home
          </Link>

          {isLoggedIn && role === "admin" && (
            <>
              <Link
                to="/admin"
                className="block text-yellow-400 font-bold"
                onClick={() => setIsMenuOpen(false)}
              >
                📊 Dashboard Admin
              </Link>
              <Link
                to="/admin/notifications"
                className="block text-blue-300 font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                🔔 Notifikasi Pendaftaran
              </Link>
            </>
          )}

          <div className="pt-4 border-t border-white/5">
            {!isLoggedIn ? (
              <Link
                to="/"
                className="block w-full text-center py-3 bg-blue-600 text-white font-bold rounded-xl"
                onClick={() => setIsMenuOpen(false)}
              >
                Login
              </Link>
            ) : (
              <button
                onClick={handleLogout}
                className="block w-full text-center py-3 bg-red-600 text-white font-bold rounded-xl"
              >
                Logout
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
