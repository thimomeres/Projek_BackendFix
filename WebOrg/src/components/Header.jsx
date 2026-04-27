import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import logo from "../assets/logo.png";

export default function Header() {
  const nav = useNavigate();

  const [isLoggedIn, setIsLoggedIn] = useState(
    !!localStorage.getItem("token")
  );

  // 🔥 auto update kalau login/logout
  useEffect(() => {
    const checkLogin = () => {
      setIsLoggedIn(!!localStorage.getItem("token"));
    };

    window.addEventListener("storage", checkLogin);

    return () => {
      window.removeEventListener("storage", checkLogin);
    };
  }, []);

  // 🔥 logout function
  const handleLogout = () => {
    localStorage.removeItem("token");

    // trigger update
    window.dispatchEvent(new Event("storage"));

    nav("/login");
  };

  return (
    <header className="fixed top-0 left-0 w-full bg-gray-900 backdrop-blur-md z-50 shadow-md">
      <div className="max-w-6xl mx-auto flex items-center justify-between py-4 px-6">

        {/* LOGO */}
        <div className="flex items-center space-x-3">
          <img src={logo} alt="Universitas Klabat" className="h-12 w-12 object-contain" />
          <h1 className="text-xl font-bold text-white">
            UNIVERSITAS KLABAT
          </h1>
        </div>

        {/* TITLE */}
        <Link
          to="/"
          className="text-xl font-bold text-white"
        >
          Organisasi Universitas Klabat
        </Link>

        {/* NAV */}
        <nav className="space-x-4 text-white flex items-center">

          <Link to="/" className="hover:text-blue-400">
            Home
          </Link>

          {!isLoggedIn ? (
            <>
              <Link to="/admin" className="hover:text-blue-400">
                Admin
              </Link>
            </>
          ) : (
            <>
              <Link to="/admin" className="hover:text-blue-400">
                Dashboard
              </Link>

              <button
  onClick={handleLogout}
  className="bg-gradient-to-r from-red-500 to-pink-500 px-4 py-1 rounded-xl shadow hover:scale-105 transition"
>
  Logout
</button>
            </>
          )}

        </nav>
      </div>
    </header>
  );
}