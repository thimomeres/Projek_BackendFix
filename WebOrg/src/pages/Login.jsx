import { useState } from "react";
import axios from "axios";
import { useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { User, Lock, ArrowLeft } from "lucide-react";

export default function Login() {
  const nav = useNavigate();
  const location = useLocation();

  // halaman asal (dari ProtectedRoute)
  const from = location.state?.from || "/";

  const [form, setForm] = useState({
    username: "",
    password: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

const handleLogin = async () => {
  try {
    const res = await axios.post("http://localhost:5001/login", form);

    localStorage.setItem("token", res.data.token);

    // 🔥 trigger re-render App
    window.dispatchEvent(new Event("storage"));

    // redirect
    nav(from || "/admin", { replace: true });

  } catch (err) {
    alert("Login gagal!");
  }
};

  // 🔥 FIX BUTTON KEMBALI
    const handleBack = () => {
      window.location.href = "/";
    };
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 via-purple-600 to-blue-500 relative overflow-hidden">

      {/* BUTTON KEMBALI */}
      <button
        onClick={handleBack}
        className="absolute top-6 left-6 flex items-center gap-2 text-white bg-white/20 px-4 py-2 rounded-xl backdrop-blur hover:bg-white/30 transition z-50"
      >
        <ArrowLeft size={18} />
        Kembali
      </button>

      {/* Background */}
      <div className="absolute w-[500px] h-[500px] bg-purple-400 opacity-30 blur-3xl rounded-full top-[-100px] left-[-100px]" />
      <div className="absolute w-[400px] h-[400px] bg-blue-400 opacity-30 blur-3xl rounded-full bottom-[-100px] right-[-100px]" />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-white/10 backdrop-blur-lg border border-white/20 p-10 rounded-3xl shadow-2xl w-full max-w-md text-white"
      >
        <h1 className="text-4xl font-bold text-center mb-2">
          Admin Panel
        </h1>

        <p className="text-center text-white/70 mb-8">
          Silakan login untuk melanjutkan
        </p>

        {/* USERNAME */}
        <div className="relative mb-5">
          <User className="absolute left-3 top-3 text-white/70" size={20} />
          <input
            type="text"
            name="username"
            placeholder="Username"
            value={form.username}
            onChange={handleChange}
            className="w-full pl-10 p-3 rounded-xl bg-white/20 border border-white/30 placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white"
          />
        </div>

        {/* PASSWORD */}
        <div className="relative mb-6">
          <Lock className="absolute left-3 top-3 text-white/70" size={20} />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            className="w-full pl-10 p-3 rounded-xl bg-white/20 border border-white/30 placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white"
          />
        </div>

        {/* LOGIN BUTTON */}
        <button
          onClick={handleLogin}
          className="w-full py-3 rounded-xl bg-white text-indigo-600 font-bold hover:bg-gray-200 transition duration-200"
        >
          Login
        </button>

        <p className="text-center text-sm text-white/60 mt-6">
          © 2026 Web Organization System
        </p>
      </motion.div>
    </div>
  );
}