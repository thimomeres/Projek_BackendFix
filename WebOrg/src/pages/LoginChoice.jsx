import { useNavigate } from "react-router-dom";
import { Shield, User } from "lucide-react";
import { motion } from "framer-motion";

export default function LoginChoice() {
  const nav = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 via-purple-600 to-blue-500 relative overflow-hidden">
      {/* BACKGROUND GLOW */}
      <div className="absolute w-[500px] h-[500px] bg-purple-400 opacity-30 blur-3xl rounded-full top-[-100px] left-[-100px]" />
      <div className="absolute w-[400px] h-[400px] bg-blue-400 opacity-30 blur-3xl rounded-full bottom-[-100px] right-[-100px]" />

      {/* CARD */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white/10 backdrop-blur-xl border border-white/20 p-10 rounded-3xl shadow-2xl text-white w-full max-w-lg"
      >
        {/* TITLE */}
        <h1 className="text-4xl font-bold text-center mb-2">
          Sistem Organisasi
        </h1>

        <p className="text-center text-white/70 mb-8">
          Silakan pilih cara masuk ke sistem
        </p>

        {/* OPTIONS */}
        <div className="grid gap-6">
          {/* ADMIN */}
          <div
            onClick={() => nav("/login")}
            className="cursor-pointer flex items-center gap-4 p-5 rounded-2xl bg-indigo-500/30 hover:bg-indigo-500/50 transition transform hover:scale-105 shadow-lg"
          >
            <Shield size={32} />
            <div>
              <h2 className="text-xl font-bold">Login sebagai Admin</h2>
              <p className="text-sm text-white/70">
                Akses dashboard pengelolaan organisasi
              </p>
            </div>
          </div>

          {/* USER */}
          <div
            onClick={() => nav("/user-login")}
            className="cursor-pointer flex items-center gap-4 p-5 rounded-2xl bg-green-500/30 hover:bg-green-500/50 transition transform hover:scale-105 shadow-lg"
          >
            <User size={32} />
            <div>
              <h2 className="text-xl font-bold">Login sebagai User</h2>
              <p className="text-sm text-white/70">
                Jelajahi organisasi mahasiswa
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
