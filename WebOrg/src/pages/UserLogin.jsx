import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { User, Lock, ArrowLeft } from "lucide-react";

export default function UserLogin() {
  const nav = useNavigate();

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
  // LOGIN API (JWT)
  // =========================
  const handleLogin = async () => {
    if (!form.username || !form.password) {
      alert("Isi semua field!");
      return;
    }

    try {
      setLoading(true);

      const res = await axios.post("http://localhost:5001/api/login", form);

      console.log("USER LOGIN:", res.data);

      if (res.data.status === "SUCCESS") {
        // 🔥 CEK ROLE (WAJIB)
        if (res.data.role !== "user") {
          alert("Akun ini bukan user!");
          return;
        }

        // 🔥 SIMPAN JWT ASLI
        localStorage.setItem("token", res.data.token);

        // 🔥 SIMPAN ROLE
        localStorage.setItem("role", res.data.role);

        // 🔄 update global state
        window.dispatchEvent(new Event("storage"));

        // 🚀 redirect ke home
        nav("/home", { replace: true });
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
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-600 via-teal-600 to-cyan-500 relative">
      {/* BACK */}
      <button
        onClick={() => nav("/")}
        className="absolute top-6 left-6 text-white flex gap-2 items-center bg-white/20 px-4 py-2 rounded-xl backdrop-blur hover:bg-white/30"
      >
        <ArrowLeft size={18} /> Kembali
      </button>

      {/* CARD */}
      <div className="bg-white/10 backdrop-blur-lg p-10 rounded-3xl shadow-xl w-full max-w-md text-white">
        <h1 className="text-3xl font-bold text-center mb-2">User Login</h1>

        <p className="text-center text-white/70 mb-6">Login sebagai pengguna</p>

        {/* USERNAME */}
        <div className="relative mb-4">
          <User className="absolute left-3 top-3 text-white/70" size={20} />
          <input
            name="username"
            placeholder="Username"
            value={form.username}
            onChange={handleChange}
            className="w-full pl-10 p-3 rounded-xl bg-white/20 border border-white/30 focus:outline-none focus:ring-2 focus:ring-white"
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
            className="w-full pl-10 p-3 rounded-xl bg-white/20 border border-white/30 focus:outline-none focus:ring-2 focus:ring-white"
          />
        </div>

        {/* BUTTON */}
        <button
          onClick={handleLogin}
          disabled={loading}
          className="w-full py-3 bg-white text-green-600 font-bold rounded-xl hover:bg-gray-200 transition disabled:opacity-50"
        >
          {loading ? "Loading..." : "Login"}
        </button>

        {/* REGISTER */}
        <p
          onClick={() => nav("/register")}
          className="text-center mt-5 text-white/80 cursor-pointer hover:underline"
        >
          Belum punya akun? Daftar
        </p>
      </div>
    </div>
  );
}
