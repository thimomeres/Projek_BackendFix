import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./components/Home/Home.jsx";
import CardDetail from "./pages/CardDetail.jsx";
import AdminList from "./pages/admin/AdminList.jsx";
import AddOrg from "./pages/admin/AddOrg.jsx";
import EditOrg from "./pages/admin/EditOrg.jsx";
import Login from "./pages/Login.jsx";
import ChatBot from "./components/ChatBot";

import {
  Routes,
  Route,
  Navigate,
  useLocation
} from "react-router-dom";

import { useState, useEffect } from "react";

export default function App() {
  const location = useLocation();
  const isLoginPage = location.pathname === "/login";

  // 🔥 STATE LOGIN (INI YANG PENTING)
  const [isLoggedIn, setIsLoggedIn] = useState(
    !!localStorage.getItem("token")
  );

  // 🔥 AGAR AUTO UPDATE KALAU LOGIN
  useEffect(() => {
    const checkLogin = () => {
      setIsLoggedIn(!!localStorage.getItem("token"));
    };

    window.addEventListener("storage", checkLogin);

    return () => {
      window.removeEventListener("storage", checkLogin);
    };
  }, []);

  // 🔒 PROTECTED ROUTE
  const ProtectedRoute = ({ children }) => {
    if (!isLoggedIn) {
      return (
        <Navigate
          to="/login"
          state={{ from: location.pathname }}
          replace
        />
      );
    }
    return children;
  };

  return (
    <div className="min-h-screen flex flex-col w-screen bg-[url('/uk.jpg')] bg-cover bg-center bg-no-repeat">

      {!isLoginPage && <Header />}

      <main className="flex-1 max-w-6xl mx-auto w-full p-6">
        <Routes>

          {/* PUBLIC */}
          <Route path="/" element={<Home />} />
          <Route path="/organization/:id" element={<CardDetail />} />
          <Route path="/login" element={<Login />} />

          {/* ADMIN */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminList />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/add"
            element={
              <ProtectedRoute>
                <AddOrg />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/edit/:id"
            element={
              <ProtectedRoute>
                <EditOrg />
              </ProtectedRoute>
            }
          />

        </Routes>
      </main>

      {!isLoginPage && <Footer />}
      <ChatBot />

    </div>
  );
}