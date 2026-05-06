import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./components/Home/Home.jsx";
import CardDetail from "./pages/CardDetail.jsx";
import AdminDashboard from "./pages/admin/AdminDashboard.jsx";
import AddOrg from "./pages/admin/AddOrg.jsx";
import EditOrg from "./pages/admin/EditOrg.jsx";
import Login from "./pages/Login.jsx";
import ChatBot from "./components/ChatBot";
import LoginChoice from "./pages/LoginChoice";
import UserLogin from "./pages/UserLogin";
import Register from "./pages/Register";

import AdminNotifications from "./pages/admin/AdminNotifications.jsx";

// 🔥 SESUAIKAN DENGAN NAMA FILE FISIK ANDA (Recomendation/Recomend.jsx)
import Recommend from "./pages/Recommendation/ Recommend.jsx";

import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";

export default function App() {
  const location = useLocation();

  // 🔐 LOGIN STATE
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("token"));

  // Halaman yang TIDAK menampilkan Header, Footer, dan Chatbot
  // Sekarang "/" adalah UserLogin, jadi masuk ke daftar isAuthPage
  const isAuthPage =
    location.pathname === "/" ||
    location.pathname === "/admin-login" || // Ganti path login admin agar tidak bentrok
    location.pathname === "/register" ||
    location.pathname === "/choice";

  useEffect(() => {
    const checkLogin = () => {
      setIsLoggedIn(!!localStorage.getItem("token"));
    };
    window.addEventListener("storage", checkLogin);
    return () => window.removeEventListener("storage", checkLogin);
  }, []);

  // 🔒 PROTECTED ROUTE (USER)
  const ProtectedRoute = ({ children }) => {
    if (!isLoggedIn) return <Navigate to="/" replace />;
    return children;
  };

  // 🔒 PROTECTED ROUTE (ADMIN)
  const ProtectedAdminRoute = ({ children }) => {
    const role = localStorage.getItem("role");
    if (!isLoggedIn || role !== "admin") return <Navigate to="/" replace />;
    return children;
  };

  return (
    <div className="min-h-screen flex flex-col w-screen bg-[url('/uk.jpg')] bg-cover bg-center bg-no-repeat">
      {!isAuthPage && <Header />}

      <main className="flex-1 max-w-6xl mx-auto w-full p-6">
        <Routes>
          {/* 1. TAMPILAN AWAL: USER LOGIN */}
          <Route path="/" element={<UserLogin />} />

          {/* 2. REGISTER */}
          <Route path="/register" element={<Register />} />

          {/* 3. LOGIN ADMIN (Jika ingin dipisah) */}
          <Route path="/admin-login" element={<Login />} />

          {/* 4. PILIHAN LOGIN (Halaman lama jika masih butuh) */}
          <Route path="/choice" element={<LoginChoice />} />

          {/* 🔒 AREA SETELAH LOGIN USER */}
          <Route
            path="/home"
            element={
              <ProtectedRoute>
                <Home />
              </ProtectedRoute>
            }
          />
          <Route
            path="/organization/:id"
            element={
              <ProtectedRoute>
                <CardDetail />
              </ProtectedRoute>
            }
          />
          <Route
            path="/recommend"
            element={
              <ProtectedRoute>
                <Recommend />
              </ProtectedRoute>
            }
          />

          {/* 🔒 AREA ADMIN */}
          <Route
            path="/admin"
            element={
              <ProtectedAdminRoute>
                <AdminDashboard />
              </ProtectedAdminRoute>
            }
          />
          <Route
            path="/admin/add"
            element={
              <ProtectedAdminRoute>
                <AddOrg />
              </ProtectedAdminRoute>
            }
          />
          <Route
            path="/admin/edit/:id"
            element={
              <ProtectedAdminRoute>
                <EditOrg />
              </ProtectedAdminRoute>
            }
          />
          <Route
            path="/admin/notifications"
            element={
              <ProtectedAdminRoute>
                <AdminNotifications />
              </ProtectedAdminRoute>
            }
          />

          {/* FALLBACK */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>

      {!isAuthPage && <Footer />}
      {!isAuthPage && <ChatBot />}
    </div>
  );
}
