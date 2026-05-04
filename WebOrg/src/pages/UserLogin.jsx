import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
  User,
  Lock,
  ArrowRight,
  GraduationCap,
  ShieldCheck,
} from "lucide-react";

export default function UserLogin() {
  const nav = useNavigate();
  const [form, setForm] = useState({ username: "", password: "" });
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!form.username || !form.password) {
      alert("Harap isi username dan password!");
      return;
    }

    try {
      setLoading(true);
      const res = await axios.post("http://localhost:5001/api/login", form);

      if (res.data.status === "SUCCESS" && res.data.role === "user") {
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("role", res.data.role);

        window.dispatchEvent(new Event("storage"));
        nav("/home", { replace: true });
      } else {
        alert("Login gagal! Pastikan Anda login menggunakan akun User.");
      }
    } catch (err) {
      console.error(err);
      alert(
        "Error: " +
          (err.response?.data?.message || "Terjadi kesalahan pada server"),
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[90vh] w-full flex items-center justify-center p-4">
      <div className="w-full max-w-5xl flex flex-col md:flex-row items-center gap-10 md:gap-20 animate-in fade-in zoom-in duration-700">
        {/* Sisi Kiri: Branding */}
        <div className="flex-1 text-center md:text-left text-white">
          <div className="inline-flex p-4 bg-white/10 rounded-3xl backdrop-blur-md border border-white/20 mb-6 shadow-xl">
            <GraduationCap size={40} className="text-blue-400" />
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold leading-none tracking-tighter uppercase">
            Platform <br />
            <span className="text-blue-400">Mahasiswa</span> <br />
            UNKLAB
          </h1>
          <p className="mt-6 text-slate-300 text-lg max-w-md leading-relaxed">
            Akses rekomendasi organisasi berbasis AI dan kembangkan potensimu
            bersama komunitas Universitas Klabat.
          </p>

          {/* Tombol Tambahan untuk Login Admin di Sisi Kiri */}
          <div className="mt-8 flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start">
            <button
              onClick={() => nav("/admin-login")}
              className="flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 px-6 py-3 rounded-2xl transition-all text-sm font-semibold"
            >
              <ShieldCheck size={18} className="text-red-400" />
              Masuk sebagai Admin
            </button>
          </div>
        </div>

        {/* Sisi Kanan: Form Login User */}
        <div className="w-full max-w-md">
          <div className="bg-white/10 backdrop-blur-2xl p-8 md:p-10 rounded-[3rem] border border-white/20 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)]">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-white">User Login</h2>
              <p className="text-slate-400 mt-2">
                Masuk untuk menjelajahi organisasi
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-5">
              <div className="relative group">
                <User
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-400 transition-colors"
                  size={20}
                />
                <input
                  required
                  type="text"
                  placeholder="Username"
                  className="w-full pl-12 pr-4 py-4 rounded-2xl bg-black/20 border border-white/10 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                  onChange={(e) =>
                    setForm({ ...form, username: e.target.value })
                  }
                />
              </div>

              <div className="relative group">
                <Lock
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-400 transition-colors"
                  size={20}
                />
                <input
                  required
                  type="password"
                  placeholder="Password"
                  className="w-full pl-12 pr-4 py-4 rounded-2xl bg-black/20 border border-white/10 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                  onChange={(e) =>
                    setForm({ ...form, password: e.target.value })
                  }
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 bg-blue-600 hover:bg-blue-500 disabled:bg-blue-800 text-white font-bold rounded-2xl shadow-lg transition-all active:scale-[0.98] flex items-center justify-center gap-3 uppercase tracking-widest text-sm"
              >
                {loading ? (
                  "Memproses..."
                ) : (
                  <>
                    Masuk Sekarang <ArrowRight size={18} />
                  </>
                )}
              </button>
            </form>

            <div className="mt-8 pt-6 border-t border-white/5 flex flex-col gap-4 text-center">
              <button
                onClick={() => nav("/register")}
                className="text-blue-400 font-bold hover:text-blue-300 transition-colors text-sm"
              >
                Belum punya akun? Daftar Sekarang
              </button>

              <button
                onClick={() => nav("/choice")}
                className="text-slate-400 text-xs hover:text-white transition-colors"
              >
                Lihat opsi login lainnya
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
