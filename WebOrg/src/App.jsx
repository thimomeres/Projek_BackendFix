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

// 🔥 IMPORT RECOMMEND (SESUAI FOLDER KAMU)
import Recommend from "./pages/Recommendation/ Recommend.jsx";

import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";

export default function App() {
  const location = useLocation();

  // 🔥 halaman tanpa header/footer
  const isAuthPage =
    location.pathname === "/" ||
    location.pathname === "/login" ||
    location.pathname === "/user-login" ||
    location.pathname === "/register";

  // 🔐 LOGIN STATE
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("token"));

  // 🔄 AUTO UPDATE
  useEffect(() => {
    const checkLogin = () => {
      setIsLoggedIn(!!localStorage.getItem("token"));
    };

    window.addEventListener("storage", checkLogin);

    return () => {
      window.removeEventListener("storage", checkLogin);
    };
  }, []);

  // 🔒 USER PROTECT
  const ProtectedRoute = ({ children }) => {
    if (!isLoggedIn) {
      return <Navigate to="/" replace />;
    }
    return children;
  };

  // 🔒 ADMIN PROTECT
  const ProtectedAdminRoute = ({ children }) => {
    const role = localStorage.getItem("role");

    if (!isLoggedIn || role !== "admin") {
      return <Navigate to="/" replace />;
    }

    return children;
  };

  return (
    <div className="min-h-screen flex flex-col w-screen bg-[url('/uk.jpg')] bg-cover bg-center bg-no-repeat">
      {/* HEADER */}
      {!isAuthPage && <Header />}

      <main className="flex-1 max-w-6xl mx-auto w-full p-6">
        <Routes>
          {/* 🔥 LANDING */}
          <Route path="/" element={<LoginChoice />} />

          {/* AUTH */}
          <Route path="/login" element={<Login />} />
          <Route path="/user-login" element={<UserLogin />} />
          <Route path="/register" element={<Register />} />

          {/* 🔒 USER AREA */}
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

          {/* 🔥 AI RECOMMEND */}
          <Route
            path="/recommend"
            element={
              <ProtectedRoute>
                <Recommend />
              </ProtectedRoute>
            }
          />

          {/* 🔒 ADMIN */}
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

          {/* FALLBACK */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>

      {/* FOOTER */}
      {!isAuthPage && <Footer />}

      {/* CHATBOT */}
      {!isAuthPage && <ChatBot />}
    </div>
  );
}
