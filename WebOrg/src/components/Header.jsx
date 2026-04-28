import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import logo from "../assets/logo.png";

export default function Header() {
  const nav = useNavigate();

  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("token"));

  const [role, setRole] = useState(localStorage.getItem("role")); // 🔥 TAMBAHAN
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const checkLogin = () => {
      setIsLoggedIn(!!localStorage.getItem("token"));
      setRole(localStorage.getItem("role")); // 🔥 UPDATE ROLE
    };

    window.addEventListener("storage", checkLogin);
    return () => window.removeEventListener("storage", checkLogin);
  }, []);

  // =========================
  // 🔓 LOGOUT
  // =========================
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role"); // 🔥 WAJIB

    window.dispatchEvent(new Event("storage"));

    nav("/");
  };

  return (
    <header className="fixed top-0 left-0 w-full bg-gradient-to-b from-slate-900/95 via-slate-900/90 to-slate-900/80 backdrop-blur-xl z-50 shadow-lg border-b border-blue-500/20">
      <div className="max-w-7xl mx-auto flex items-center justify-between py-4 px-4 sm:px-6 lg:px-8">
        {/* LOGO */}
        <Link to="/" className="flex items-center gap-3">
          <div className="h-10 w-10 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-lg flex items-center justify-center">
            <img
              src={logo}
              alt="UK"
              className="h-6 w-6 object-contain filter brightness-0 invert"
            />
          </div>
          <div className="hidden sm:block">
            <h1 className="text-sm font-black text-white">UNIVERSITAS</h1>
            <p className="text-xs text-blue-300 font-semibold">KLABAT</p>
          </div>
        </Link>

        {/* TITLE */}
        <div className="hidden md:block text-center flex-1 mx-8">
          <p className="text-sm font-bold text-white">
            Organisasi Mahasiswa Universitas Klabat
          </p>
        </div>

        {/* NAV */}
        <div className="hidden sm:flex items-center gap-4">
          <Link to="/home" className="text-white hover:text-blue-300">
            🏠 Home
          </Link>

          {/* 🔥 HANYA ADMIN YANG LIHAT DASHBOARD */}
          {isLoggedIn && role === "admin" && (
            <Link
              to="/admin"
              className="text-yellow-300 font-bold hover:text-yellow-400"
            >
              📊 Dashboard
            </Link>
          )}

          {/* 🔥 ROLE LABEL */}
          {isLoggedIn && (
            <span className="text-xs px-3 py-1 rounded-full bg-white/10 text-white">
              {role === "admin" ? "🛠 Admin" : "👤 User"}
            </span>
          )}

          {/* LOGIN / LOGOUT */}
          {!isLoggedIn ? (
            <Link
              to="/"
              className="px-4 py-2 bg-blue-500 text-white rounded-lg"
            >
              Login
            </Link>
          ) : (
            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-red-500 text-white rounded-lg"
            >
              Logout
            </button>
          )}
        </div>

        {/* MOBILE BUTTON */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="sm:hidden text-white"
        >
          ☰
        </button>
      </div>

      {/* MOBILE MENU */}
      {isMenuOpen && (
        <div className="sm:hidden bg-slate-800 p-4 space-y-3">
          <Link to="/home" onClick={() => setIsMenuOpen(false)}>
            🏠 Home
          </Link>

          {isLoggedIn && role === "admin" && (
            <Link to="/admin" onClick={() => setIsMenuOpen(false)}>
              📊 Dashboard
            </Link>
          )}

          {isLoggedIn && (
            <div className="text-white text-sm">
              {role === "admin" ? "🛠 Admin" : "👤 User"}
            </div>
          )}

          {!isLoggedIn ? (
            <Link to="/" onClick={() => setIsMenuOpen(false)}>
              Login
            </Link>
          ) : (
            <button onClick={handleLogout}>Logout</button>
          )}
        </div>
      )}
    </header>
  );
}
