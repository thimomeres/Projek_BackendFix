import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
  User,
  Lock,
  IdCard,
  Heart,
  ArrowLeft,
  Loader2,
  Sparkles,
} from "lucide-react";

export default function Register() {
  const nav = useNavigate();

  const [form, setForm] = useState({
    username: "",
    password: "",
    nim: "",
    interest: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.username || !form.password || !form.nim || !form.interest) {
      alert("Harap lengkapi semua data pendaftaran!");
      return;
    }

    try {
      setLoading(true);
      const res = await axios.post("http://localhost:5001/api/register", form);

      if (res.data.status === "SUCCESS") {
        alert("Pendaftaran Berhasil! Silakan masuk.");
        nav("/"); // Kembali ke halaman login utama
      } else {
        alert(res.data.message || "Gagal mendaftar.");
      }
    } catch (err) {
      console.error("REGISTER ERROR:", err);
      alert(err.response?.data?.message || "Terjadi kesalahan pada server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center relative overflow-hidden bg-[#0f172a] py-10 px-4">
      {/* Background Ornaments (Sama dengan Login untuk konsistensi) */}
      <div className="absolute top-[-5%] right-[-5%] w-[35%] h-[35%] bg-blue-600/10 rounded-full blur-[100px] animate-pulse"></div>
      <div className="absolute bottom-[-5%] left-[-5%] w-[35%] h-[35%] bg-indigo-600/10 rounded-full blur-[100px] animate-pulse"></div>

      <div className="relative z-10 w-full max-w-lg animate-in fade-in slide-in-from-bottom-8 duration-700">
        {/* Tombol Kembali */}
        <button
          onClick={() => nav("/")}
          className="group flex items-center gap-2 text-slate-400 hover:text-white transition-colors mb-6 ml-2"
        >
          <ArrowLeft
            size={18}
            className="group-hover:-translate-x-1 transition-transform"
          />
          <span className="text-sm font-medium">Kembali ke Login</span>
        </button>

        {/* Card Utama */}
        <div className="bg-white/5 backdrop-blur-xl p-8 md:p-10 rounded-[2.5rem] border border-white/10 shadow-2xl">
          <div className="text-center mb-8">
            <div className="inline-flex p-3 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-2xl border border-blue-400/20 mb-4">
              <Sparkles className="text-blue-400" size={28} />
            </div>
            <h1 className="text-3xl font-black text-white tracking-tight">
              Gabung Bersama Kami
            </h1>
            <p className="text-slate-400 mt-2 text-sm">
              Daftarkan akun mahasiswa Anda sekarang
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Username */}
            <div className="group space-y-2">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">
                Username
              </label>
              <div className="relative">
                <User
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-blue-400 transition-colors"
                  size={18}
                />
                <input
                  name="username"
                  type="text"
                  placeholder="Buat username unik"
                  className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-slate-800/40 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/40 transition-all"
                  value={form.username}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* NIM */}
              <div className="group space-y-2">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">
                  NIM / Reg Number
                </label>
                <div className="relative">
                  <IdCard
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-blue-400 transition-colors"
                    size={18}
                  />
                  <input
                    name="nim"
                    type="text"
                    placeholder="Contoh: 10502..."
                    className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-slate-800/40 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/40 transition-all"
                    value={form.nim}
                    onChange={handleChange}
                  />
                </div>
              </div>

              {/* Password */}
              <div className="group space-y-2">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">
                  Password
                </label>
                <div className="relative">
                  <Lock
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-blue-400 transition-colors"
                    size={18}
                  />
                  <input
                    name="password"
                    type="password"
                    placeholder="••••••••"
                    className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-slate-800/40 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/40 transition-all"
                    value={form.password}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>

            {/* Interest */}
            <div className="group space-y-2">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">
                Minat & Bakat
              </label>
              <div className="relative">
                <Heart
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-pink-400 transition-colors"
                  size={18}
                />
                <input
                  name="interest"
                  type="text"
                  placeholder="Seni, Olahraga, Teknologi, dll"
                  className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-slate-800/40 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-pink-500/40 transition-all"
                  value={form.interest}
                  onChange={handleChange}
                />
              </div>
              <p className="text-[10px] text-slate-500 ml-1 italic">
                *Data ini digunakan untuk merekomendasikan organisasi yang
                cocok.
              </p>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-600 bg-[length:200%_auto] hover:bg-right transition-all duration-500 text-white font-bold rounded-2xl shadow-xl shadow-blue-900/20 flex items-center justify-center gap-2 group active:scale-[0.98] disabled:opacity-50"
            >
              {loading ? (
                <Loader2 className="animate-spin" size={20} />
              ) : (
                <>
                  Daftar Sekarang
                  <ArrowLeft
                    size={18}
                    className="rotate-180 group-hover:translate-x-1 transition-transform"
                  />
                </>
              )}
            </button>
          </form>

          {/* Footer Card */}
          <div className="mt-8 pt-6 border-t border-white/5 text-center">
            <p className="text-slate-400 text-sm">
              Sudah memiliki akun?{" "}
              <button
                onClick={() => nav("/")}
                className="text-blue-400 font-bold hover:text-blue-300 transition-colors"
              >
                Masuk di sini
              </button>
            </p>
          </div>
        </div>

        {/* Footer Luar */}
        <p className="text-center mt-8 text-slate-600 text-xs tracking-widest uppercase">
          &copy; 2026 Universitas Klabat
        </p>
      </div>
    </div>
  );
}
