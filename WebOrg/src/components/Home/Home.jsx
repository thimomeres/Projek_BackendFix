import { useEffect, useState } from "react";
import { getAllOrgs } from "../../RestAPI.jsx";
import CardItem from "../CardItem";
import { useNavigate } from "react-router-dom";
import {
  Sparkles,
  Compass,
  Users,
  ArrowRight,
  Bot,
  Trophy,
  Target,
  Zap,
  ChevronDown,
  Star, // Tambahan untuk rating
} from "lucide-react";

// Helper Component untuk Badge Rating yang presisi
const RatingOverlay = ({ rating = 0 }) => (
  <div className="absolute top-4 right-4 z-30 flex items-center gap-1.5 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/10 shadow-2xl transform group-hover:scale-110 transition-transform duration-300">
    <Star size={14} className="text-yellow-400 fill-yellow-400" />
    <span className="text-sm font-black text-white">
      {rating > 0 ? rating.toFixed(1) : "NEW"}
    </span>
  </div>
);

export default function Home() {
  const [orgs, setOrgs] = useState([]);
  const [loading, setLoading] = useState(true);
  const nav = useNavigate();

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    try {
      setLoading(true);
      const data = await getAllOrgs();
      setOrgs(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Error loading data:", error);
      setOrgs([]);
    } finally {
      setLoading(false);
    }
  };

  const previewOrgs = orgs.slice(0, 3);

  return (
    <div className="w-full min-h-screen bg-[#020617] text-slate-200 selection:bg-blue-500/30 overflow-x-hidden">
      {/* ====================== HERO SECTION (ORIGINAL FULL CODE) ====================== */}
      <section className="relative w-full min-h-[110vh] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-fixed scale-110"
          style={{ backgroundImage: "url('/uk.jpg')" }}
        />

        <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-[2px]" />
        <div className="absolute inset-0 bg-gradient-to-b from-blue-600/10 via-transparent to-[#020617]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#020617] via-transparent to-transparent opacity-90" />

        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-indigo-600/20 rounded-full blur-[120px] animate-pulse delay-700" />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 pt-20">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="text-center lg:text-left space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-bold tracking-widest uppercase animate-fade-in-down">
                <Sparkles size={16} className="animate-spin-slow" />
                <span>Eksplorasi Masa Depanmu</span>
              </div>

              <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-white leading-[0.9]">
                Organisasi <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-400">
                  Mahasiswa
                </span>
              </h1>

              <p className="text-xl text-slate-400 max-w-xl leading-relaxed font-medium">
                Satu wadah untuk sejuta inspirasi. Bergabunglah dengan komunitas
                di Universitas Klabat yang membentuk karakter, kepemimpinan, dan
                koneksi global.
              </p>

              <div className="flex flex-wrap gap-5 justify-center lg:justify-start">
                <a
                  href="#organisations"
                  className="px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-2xl shadow-[0_0_25px_rgba(37,99,235,0.4)] transition-all flex items-center gap-3 group"
                >
                  <Compass className="group-hover:rotate-45 transition-transform duration-500" />
                  Jelajahi Sekarang
                </a>
                <button
                  onClick={() => nav("/recommend")}
                  className="px-8 py-4 bg-white/5 hover:bg-white/10 backdrop-blur-md border border-white/10 text-white font-bold rounded-2xl transition-all flex items-center gap-3"
                >
                  <Bot className="text-cyan-400" />
                  Gunakan AI
                </button>
              </div>

              <div className="pt-10 flex gap-10 justify-center lg:justify-start opacity-70">
                <div>
                  <p className="text-3xl font-black text-white">
                    {orgs.length}+
                  </p>
                  <p className="text-sm text-slate-500 uppercase tracking-widest">
                    Organisasi
                  </p>
                </div>
                <div className="w-[1px] h-12 bg-white/10"></div>
                <div>
                  <p className="text-3xl font-black text-white">24/7</p>
                  <p className="text-sm text-slate-500 uppercase tracking-widest">
                    Dukungan AI
                  </p>
                </div>
              </div>
            </div>

            <div className="hidden lg:block relative group">
              <div className="absolute inset-0 bg-blue-500/20 rounded-[3rem] blur-3xl group-hover:bg-blue-500/30 transition-all duration-700" />
              <div className="relative bg-white/5 backdrop-blur-2xl border border-white/10 p-10 rounded-[3rem] shadow-2xl space-y-6 transform hover:-translate-y-2 transition-all duration-500">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <Bot size={32} className="text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white">
                  Bingung memilih?
                </h3>
                <p className="text-slate-400 leading-relaxed">
                  Algoritma AI kami akan menganalisis minat dan bakatmu untuk
                  mencocokkan dengan organisasi yang paling sesuai di lingkungan
                  UNKLAB.
                </p>
                <button
                  onClick={() => nav("/recommend")}
                  className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl font-bold text-white flex items-center justify-center gap-2 group"
                >
                  Mulai Konsultasi AI
                  <ArrowRight
                    size={18}
                    className="group-hover:translate-x-2 transition-transform"
                  />
                </button>
              </div>
            </div>
          </div>

          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 opacity-50 hover:opacity-100 transition-opacity">
            <span className="text-xs uppercase tracking-[0.3em]">
              Scroll Down
            </span>
            <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-1">
              <div className="w-1 h-2 bg-white rounded-full animate-scroll" />
            </div>
          </div>
        </div>
      </section>

      {/* ====================== FEATURES SECTION ====================== */}
      <section className="py-20 px-6 bg-[#020617] relative">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8">
          {[
            {
              icon: <Users className="text-blue-400" />,
              title: "Komunitas Inklusif",
              desc: "Tempat di mana setiap suara didengar dan setiap talenta dihargai.",
            },
            {
              icon: <Target className="text-cyan-400" />,
              title: "Pengembangan Karir",
              desc: "Bangun portofolio dan pengalaman kepemimpinan nyata sebelum lulus.",
            },
            {
              icon: <Zap className="text-amber-400" />,
              title: "Aksi Nyata",
              desc: "Terlibat langsung dalam berbagai kegiatan sosial dan kompetisi bergengsi.",
            },
          ].map((feature, i) => (
            <div
              key={i}
              className="p-8 bg-white/5 border border-white/5 rounded-3xl hover:bg-white/[0.08] transition-colors group"
            >
              <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                {feature.icon}
              </div>
              <h4 className="text-xl font-bold text-white mb-3">
                {feature.title}
              </h4>
              <p className="text-slate-400 text-sm leading-relaxed">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ====================== PREVIEW SECTION (WITH RATING) ====================== */}
      {!loading && orgs.length > 0 && (
        <section className="relative py-24 px-6 overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-blue-400 font-bold uppercase tracking-widest text-xs">
                  <Trophy size={14} />
                  <span>Editor's Choice</span>
                </div>
                <h2 className="text-4xl md:text-5xl font-black text-white leading-tight">
                  Organisasi <br /> Unggulan
                </h2>
              </div>
              <p className="text-slate-400 max-w-md text-right hidden md:block">
                Tiga organisasi dengan aktivitas paling intensif bulan ini.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {previewOrgs.map((org, idx) => (
                <div
                  key={org.id}
                  className="group relative"
                  style={{
                    animation: `fadeInUp 0.8s ease-out ${0.2 * idx}s forwards`,
                    opacity: 0,
                  }}
                >
                  <RatingOverlay rating={org.averageRating} />
                  <div className="absolute -inset-2 bg-gradient-to-b from-blue-500/20 to-transparent rounded-[2.5rem] opacity-0 group-hover:opacity-100 transition-opacity blur-xl" />
                  <CardItem item={org} />
                </div>
              ))}
            </div>

            {orgs.length > 3 && (
              <div className="mt-16 text-center">
                <a
                  href="#organisations"
                  className="inline-flex items-center gap-4 px-10 py-5 bg-white/5 border border-white/10 text-white font-bold rounded-2xl hover:bg-white/10 transition-all group"
                >
                  Lihat Semua Organisasi
                  <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center group-hover:translate-x-2 transition-transform">
                    <ChevronDown size={18} />
                  </div>
                </a>
              </div>
            )}
          </div>
        </section>
      )}

      {/* ====================== MAIN LIST SECTION (WITH RATING) ====================== */}
      <section
        id="organisations"
        className="relative py-24 px-6 bg-slate-950/50"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20 space-y-4">
            <h2 className="text-4xl md:text-6xl font-black text-white">
              Daftar Lengkap
            </h2>
            <div className="w-24 h-1.5 bg-blue-600 mx-auto rounded-full" />
            <p className="text-slate-500 pt-4">
              Jelajahi seluruh spektrum organisasi di Universitas Klabat
            </p>
          </div>

          {loading ? (
            <div className="flex flex-col justify-center items-center py-40">
              <div className="relative w-20 h-20">
                <div className="absolute inset-0 border-4 border-blue-500/20 rounded-full" />
                <div className="absolute inset-0 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
              </div>
            </div>
          ) : orgs.length === 0 ? (
            <div className="text-center py-32 bg-white/5 rounded-[3rem] border border-dashed border-white/10">
              <div className="text-8xl mb-6 opacity-20">📂</div>
              <h3 className="text-3xl font-bold text-white mb-2">
                Belum Ada Data
              </h3>
              <p className="text-slate-500">
                Database organisasi sedang diperbarui oleh admin.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {orgs.map((org, idx) => (
                <div
                  key={org.id}
                  className="group relative hover:z-10"
                  style={{
                    animation: `fadeInUp 0.6s ease-out ${(idx % 12) * 0.1}s forwards`,
                    opacity: 0,
                  }}
                >
                  <RatingOverlay rating={org.averageRating} />
                  <CardItem item={org} />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ====================== FOOTER CALL TO ACTION ====================== */}
      <section className="py-32 px-6">
        <div className="max-w-5xl mx-auto bg-gradient-to-br from-blue-600 to-indigo-700 rounded-[4rem] p-12 md:p-20 text-center relative overflow-hidden shadow-2xl shadow-blue-500/20">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
          <div className="relative z-10 space-y-8">
            <h2 className="text-4xl md:text-6xl font-black text-white leading-tight">
              Siap Menjadi Bagian <br /> dari Perubahan?
            </h2>
            <p className="text-blue-100 text-lg max-w-2xl mx-auto">
              Jangan hanya menjadi penonton. Ambil langkah pertamamu hari ini
              dan ukir sejarahmu sendiri di UNKLAB.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="px-10 py-5 bg-white text-blue-700 font-black rounded-2xl hover:bg-blue-50 transition-all shadow-xl"
              >
                Mulai Dari Atas
              </button>
              <button
                onClick={() => nav("/recommend")}
                className="px-10 py-5 bg-black/20 text-white font-bold rounded-2xl hover:bg-black/30 backdrop-blur-md transition-all border border-white/20"
              >
                Tanya AI Sekarang
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ====================== CUSTOM ANIMATIONS & STYLES ====================== */}
      <style>{`
        @keyframes fadeInUp { from { opacity: 0; transform: translateY(50px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes fadeInDown { from { opacity: 0; transform: translateY(-30px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes scroll { 0% { opacity: 1; transform: translateY(0); } 100% { opacity: 0; transform: translateY(15px); } }
        .animate-fade-in-down { animation: fadeInDown 1s ease-out forwards; }
        .animate-spin-slow { animation: spin 8s linear infinite; }
        .animate-scroll { animation: scroll 2s ease-in-out infinite; }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        html { scroll-behavior: smooth; }
        ::-webkit-scrollbar { width: 8px; }
        ::-webkit-scrollbar-track { background: #020617; }
        ::-webkit-scrollbar-thumb { background: #1e293b; border-radius: 10px; border: 2px solid #020617; }
        ::-webkit-scrollbar-thumb:hover { background: #3b82f6; }
      `}</style>
    </div>
  );
}
