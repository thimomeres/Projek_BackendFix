import { useState } from "react";
import axios from "axios";
import { useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { User, Lock, ArrowLeft } from "lucide-react";

export default function Login() {
  const nav = useNavigate();
  const location = useLocation();

  const from = location.state?.from || "/";

  const [form, setForm] = useState({
    username: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  // =========================
  // INPUT
  // =========================
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // =========================
  // LOGIN
  // =========================
  const handleLogin = async () => {
    if (!form.username || !form.password) {
      alert("Isi username dan password!");
      return;
    }

    try {
      setLoading(true);

      const res = await axios.post("http://localhost:5001/api/login", form);

      console.log("LOGIN RESPONSE:", res.data);

      if (res.data.status === "SUCCESS") {
        // 🔥 SIMPAN JWT ASLI (BUKAN DUMMY LAGI)
        localStorage.setItem("token", res.data.token);

        // 🔥 SIMPAN ROLE
        localStorage.setItem("role", res.data.role);

        // 🔄 UPDATE GLOBAL UI
        window.dispatchEvent(new Event("storage"));

        // 🔥 REDIRECT BERDASARKAN ROLE
        if (res.data.role === "admin") {
          nav("/admin", { replace: true });
        } else {
          nav("/home", { replace: true });
        }
      } else {
        alert(res.data.message || "Login gagal!");
      }
    } catch (err) {
      console.error("LOGIN ERROR:", err);

      if (err.response) {
        alert(err.response.data.message || "Login gagal!");
      } else {
        alert("Server tidak merespon!");
      }
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // UI
  // =========================
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 via-purple-600 to-blue-500 relative overflow-hidden">
      {/* BACK BUTTON */}
      <button
        onClick={() => nav("/")}
        className="absolute top-6 left-6 flex items-center gap-2 text-white bg-white/20 px-4 py-2 rounded-xl backdrop-blur hover:bg-white/30 transition z-50"
      >
        <ArrowLeft size={18} />
        Kembali
      </button>

      {/* BACKGROUND EFFECT */}
      <div className="absolute w-[500px] h-[500px] bg-purple-400 opacity-30 blur-3xl rounded-full top-[-100px] left-[-100px]" />
      <div className="absolute w-[400px] h-[400px] bg-blue-400 opacity-30 blur-3xl rounded-full bottom-[-100px] right-[-100px]" />

      {/* CARD */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-white/10 backdrop-blur-lg border border-white/20 p-10 rounded-3xl shadow-2xl w-full max-w-md text-white"
      >
        <h1 className="text-4xl font-bold text-center mb-2">Admin Login</h1>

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

        {/* BUTTON */}
        <button
          onClick={handleLogin}
          disabled={loading}
          className="w-full py-3 rounded-xl bg-white text-indigo-600 font-bold hover:bg-gray-200 transition duration-200 disabled:opacity-50"
        >
          {loading ? "Loading..." : "Login"}
        </button>

        <p className="text-center text-sm text-white/60 mt-6">
          © 2026 Web Organization System
        </p>
      </motion.div>
    </div>
  );
}
