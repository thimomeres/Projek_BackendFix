import { useEffect, useState } from "react";
import { getAllOrgs } from "../../RestAPI.jsx";
import CardItem from "../CardItem";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const [orgs, setOrgs] = useState([]);
  const [loading, setLoading] = useState(true);
  const nav = useNavigate();

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    setLoading(true);
    const data = await getAllOrgs();
    setOrgs(data);
    setLoading(false);
  };

  // Get preview cards (first 3)
  const previewOrgs = orgs.slice(0, 3);

  return (
    <div className="w-full min-h-screen bg-slate-950 overflow-hidden">
      {/* ====================== HERO SECTION ====================== */}
      <div
        className="relative w-full min-h-screen flex items-center justify-center bg-cover bg-center overflow-hidden"
        style={{
          backgroundImage: "url('/uk.jpg')",
        }}
      >
        {/* BACKGROUND OVERLAY GRADIENTS */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-950/85 via-indigo-950/75 to-slate-950/90" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-blue-900/30" />

        {/* ANIMATED FLOATING BLOBS */}
        <div className="absolute top-20 right-20 w-72 h-72 bg-blue-500/15 rounded-full blur-3xl animate-float pointer-events-none" />
        <div
          className="absolute bottom-40 left-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"
          style={{ animationDelay: "2s" }}
        />
        <div className="absolute top-1/2 left-1/4 w-52 h-52 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none animate-pulse" />

        {/* HERO CONTENT */}
        <div className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* ICON WITH ANIMATION */}
          <div
            className="mb-8 inline-block animate-bounce"
            style={{ animationDelay: "0.2s" }}
          >
            <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-blue-400 via-cyan-400 to-blue-500 rounded-3xl shadow-2xl hover:shadow-blue-500/50 transition-all duration-300 hover:scale-110">
              <span className="text-5xl">🏛️</span>
            </div>
          </div>
          <div className="w-full py-16 bg-gradient-to-b from-slate-950 via-indigo-950/40 to-slate-950">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
                🤖 AI Rekomendasi Organisasi
              </h2>

              <p className="text-white/70 text-lg mb-8">
                Bingung pilih organisasi? Biarkan AI membantu menemukan yang
                paling cocok untukmu
              </p>

              <button
                onClick={() => nav("/recommend")}
                className="px-8 py-4 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold rounded-full shadow-lg hover:scale-105 transition"
              >
                🎯 Cari Rekomendasi
              </button>
            </div>
          </div>

          {/* MAIN TITLE WITH GRADIENT */}
          <h1
            className="text-5xl sm:text-6xl md:text-7xl font-black leading-tight mb-6 drop-shadow-2xl"
            style={{
              backgroundImage:
                "linear-gradient(135deg, #fff 0%, #e0f2fe 50%, #bae6fd 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Organisasi Mahasiswa
            <br />
            <span className="text-4xl sm:text-5xl md:text-6xl">
              Universitas Klabat
            </span>
          </h1>

          {/* DECORATIVE SEPARATOR */}
          <div className="flex justify-center gap-2 mb-8">
            <div className="h-1.5 w-12 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full" />
            <div className="h-1.5 w-2 bg-blue-300 rounded-full" />
            <div className="h-1.5 w-12 bg-gradient-to-r from-cyan-400 to-blue-400 rounded-full" />
          </div>

          {/* SUBTITLE */}
          <p className="text-base sm:text-lg md:text-xl text-white/90 max-w-3xl mx-auto mb-6 leading-relaxed drop-shadow-lg font-medium">
            Temukan, jelajahi, dan bergabung dengan berbagai organisasi
            mahasiswa yang membentuk masa depanmu. Wadah pengembangan diri,
            kepemimpinan, dan komunitas.
          </p>

          {/* CTA BUTTONS SECTION */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            {/* Primary CTA Button */}
            <a
              href="#organisations"
              className="group px-8 sm:px-10 py-4 bg-gradient-to-r from-blue-500 via-blue-600 to-cyan-500 text-white font-bold text-lg rounded-full shadow-xl hover:shadow-2xl hover:shadow-blue-500/50 transform hover:scale-105 transition-all duration-300 flex items-center gap-3 hover:gap-4"
            >
              <span>🔍</span>
              <span>Jelajahi Organisasi</span>
              <span className="group-hover:translate-x-1 transition-transform duration-300">
                →
              </span>
            </a>

            {/* Secondary CTA Button */}
            <a
              href="#organisations"
              className="group px-8 sm:px-10 py-4 bg-white/20 backdrop-blur-xl text-white font-bold text-lg rounded-full border-2 border-white/40 hover:bg-white/30 hover:border-white/60 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 flex items-center gap-3 hover:gap-4"
            >
              <span>👥</span>
              <span>Lihat Struktur</span>
              <span className="group-hover:translate-x-1 transition-transform duration-300">
                →
              </span>
            </a>
          </div>

          {/* SCROLL INDICATOR */}
          <div
            className="flex justify-center animate-bounce"
            style={{ animationDelay: "0.5s" }}
          >
            <div className="flex flex-col items-center text-white/50 hover:text-white/80 transition-colors duration-300 cursor-pointer">
              <span className="text-xs sm:text-sm font-semibold mb-3 tracking-wide">
                Gulir untuk melihat
              </span>
              <svg
                className="w-6 h-6 animate-bounce"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 14l-7 7m0 0l-7-7m7 7V3"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* BOTTOM FADE GRADIENT */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-slate-950 to-transparent" />
      </div>

      {/* ====================== PREVIEW SECTION ====================== */}
      {!loading && orgs.length > 0 && (
        <div className="relative w-full bg-gradient-to-b from-slate-950 via-blue-950/40 to-slate-950 py-20 px-4">
          <div className="max-w-7xl mx-auto">
            {/* SECTION HEADER */}
            <div className="text-center mb-16">
              <div className="inline-block mb-4 px-4 py-2 bg-blue-500/20 border border-blue-500/50 rounded-full">
                <span className="text-sm font-semibold text-blue-300">
                  ⭐ UNGGULAN
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-4 drop-shadow-lg">
                Organisasi Terbaik
              </h2>
              <p className="text-white/70 text-lg max-w-2xl mx-auto">
                Beberapa organisasi unggulan yang dapat Anda ikuti untuk
                pengembangan diri
              </p>
              <div className="flex justify-center gap-2 mt-6">
                <div className="h-1 w-8 bg-blue-400 rounded-full" />
                <div className="h-1 w-8 bg-cyan-400 rounded-full" />
                <div className="h-1 w-8 bg-blue-400 rounded-full" />
              </div>
            </div>

            {/* PREVIEW CARDS - 3 COLUMNS */}
            {previewOrgs.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                {previewOrgs.map((org, idx) => (
                  <div
                    key={org.id}
                    className="transform transition-all duration-500 hover:scale-105"
                    style={{
                      animation: `fadeInUp 0.6s ease-out ${0.15 * idx}s forwards`,
                      opacity: 0,
                    }}
                  >
                    <CardItem item={org} />
                  </div>
                ))}
              </div>
            )}

            {/* VIEW ALL BUTTON */}
            {orgs.length > 3 && (
              <div className="text-center">
                <a
                  href="#organisations"
                  className="group inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-indigo-600 to-blue-600 text-white font-bold rounded-full hover:shadow-lg hover:shadow-indigo-500/50 transform hover:scale-105 transition-all duration-300"
                >
                  <span>Lihat Semua Organisasi</span>
                  <span className="text-lg font-black">({orgs.length})</span>
                  <span className="group-hover:translate-x-1 transition-transform">
                    →
                  </span>
                </a>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ====================== FULL ORGANISASI LIST ====================== */}
      <div
        id="organisations"
        className="relative w-full bg-gradient-to-b from-blue-950/30 to-slate-950 py-24 px-4"
      >
        <div className="max-w-7xl mx-auto">
          {/* SECTION HEADER */}
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-4 drop-shadow-lg">
              Daftar Lengkap Organisasi
            </h2>
            <p className="text-white/70 text-lg max-w-2xl mx-auto">
              Jelajahi semua organisasi yang tersedia di Universitas Klabat
            </p>
            <div className="flex justify-center gap-2 mt-6">
              <div className="h-1 w-8 bg-blue-400 rounded-full" />
              <div className="h-1 w-8 bg-cyan-400 rounded-full" />
              <div className="h-1 w-8 bg-blue-400 rounded-full" />
            </div>
          </div>

          {/* LOADING STATE */}
          {loading && (
            <div className="flex justify-center items-center min-h-96">
              <div className="text-center">
                <div className="inline-flex gap-3 mb-8">
                  {[0, 0.2, 0.4].map((delay, i) => (
                    <div
                      key={i}
                      className="w-4 h-4 bg-gradient-to-b from-blue-400 to-cyan-400 rounded-full animate-bounce"
                      style={{ animationDelay: `${delay}s` }}
                    />
                  ))}
                </div>
                <p className="text-white/70 text-xl font-semibold">
                  Loading organisasi...
                </p>
              </div>
            </div>
          )}

          {/* EMPTY STATE */}
          {!loading && orgs.length === 0 && (
            <div className="flex justify-center items-center min-h-96">
              <div className="text-center">
                <div className="text-7xl mb-6">📚</div>
                <p className="text-2xl font-bold text-white mb-3">
                  Belum Ada Organisasi
                </p>
                <p className="text-white/70 text-lg">
                  Data organisasi akan ditampilkan di sini setelah ditambahkan
                </p>
              </div>
            </div>
          )}

          {/* ORGANISATIONS GRID */}
          {!loading && orgs.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {orgs.map((org, idx) => (
                <div
                  key={org.id}
                  style={{
                    animation: `fadeInUp 0.6s ease-out ${(idx % 12) * 0.06}s forwards`,
                    opacity: 0,
                  }}
                >
                  <CardItem item={org} />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ====================== CUSTOM STYLES ====================== */}
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeInDown {
          from {
            opacity: 0;
            transform: translateY(-40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-30px);
          }
        }

        .animate-float {
          animation: float 6s ease-in-out infinite;
        }

        .animate-bounce {
          animation: bounce 2s infinite;
        }

        @keyframes bounce {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-20px);
          }
        }

        /* SMOOTH SCROLLBAR */
        ::-webkit-scrollbar {
          width: 12px;
        }

        ::-webkit-scrollbar-track {
          background: rgba(15, 23, 42, 0.5);
        }

        ::-webkit-scrollbar-thumb {
          background: linear-gradient(to bottom, #3b82f6, #06b6d4);
          border-radius: 10px;
        }

        ::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(to bottom, #2563eb, #0891b2);
        }
      `}</style>
    </div>
  );
}
