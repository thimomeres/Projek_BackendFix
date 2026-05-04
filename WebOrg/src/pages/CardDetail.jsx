import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getOrgById } from "../RestAPI";
import axios from "axios";
import {
  ChevronLeft,
  ChevronRight,
  X,
  ArrowLeft,
  Users,
  Image as ImageIcon,
  Send,
  ClipboardList,
  CheckCircle,
  Star, // Tambahan untuk rating
  MessageSquare,
} from "lucide-react";

export default function CardDetail() {
  const { id } = useParams();
  const [org, setOrg] = useState(null);
  const [loading, setLoading] = useState(true);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentPhotoIdx, setCurrentPhotoIdx] = useState(0);

  // --- STATE RATING ---
  const [userRating, setUserRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [ratingSubmitting, setRatingSubmitting] = useState(false);
  const [hasRated, setHasRated] = useState(false);

  // --- STATE UNTUK PENDAFTARAN & POPUP ---
  const [showModal, setShowModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [registeredName, setRegisteredName] = useState("");
  const [formData, setFormData] = useState({
    namaLengkap: "",
    nim: "",
    email: "",
    alasanJoin: "",
  });

  // =========================
  // LOAD DATA FROM BACKEND
  // =========================
  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const data = await getOrgById(id);

        if (data) {
          data.pengurus = Array.isArray(data.pengurus) ? data.pengurus : [];
          data.deskripsi = data.deskripsi || "";
          data.fotoKegiatan = Array.isArray(data.fotoKegiatan)
            ? data.fotoKegiatan
            : [];
          setOrg(data);
        }
      } catch (err) {
        console.error("ERROR LOAD DATA:", err);
        setOrg(null);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [id]);

  // =========================
  // HANDLER RATING (NEW)
  // =========================
  const handleRatingSubmit = async (ratingValue) => {
    if (hasRated || ratingSubmitting) return;

    setRatingSubmitting(true);
    try {
      // Endpoint disesuaikan dengan port backend Anda (5001)
      await axios.post(`http://localhost:5001/api/organizations/${id}/rate`, {
        rating: ratingValue,
      });

      setUserRating(ratingValue);
      setHasRated(true);

      // Refresh data organisasi untuk memperbarui rata-rata rating
      const updatedData = await getOrgById(id);
      setOrg(updatedData);
    } catch (error) {
      console.error("Gagal mengirim rating:", error);
      alert("Gagal memberikan rating. Coba lagi nanti.");
    } finally {
      setRatingSubmitting(false);
    }
  };

  // =========================
  // HANDLER PENDAFTARAN
  // =========================
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const nameToDisplay = formData.namaLengkap;

      await axios.post("http://localhost:5001/api/pendaftaran/submit", {
        organizationId: org.id,
        ...formData,
      });

      setRegisteredName(nameToDisplay);
      setShowModal(false);
      setShowSuccessModal(true);
      setFormData({ namaLengkap: "", nim: "", email: "", alasanJoin: "" });
    } catch (error) {
      console.error("Gagal mendaftar:", error);
      alert(
        error.response?.data || "Terjadi kesalahan saat mengirim pendaftaran.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  // =========================
  // HELPER: SAFE IMAGE
  // =========================
  const safeImage = (img) => {
    if (!img || typeof img !== "string" || img.trim() === "") {
      return "/no-image.png";
    }
    if (img.startsWith("http") || img.startsWith("data:image")) {
      return img;
    }
    return `data:image/jpeg;base64,${img}`;
  };

  const formatActivityPhoto = (foto) => safeImage(foto);

  // =========================
  // STYLING: ROLE BADGES
  // =========================
  const getRoleStyles = (jabatan) => {
    const jabatanLower = jabatan?.toLowerCase() || "";
    const base =
      "rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:scale-105 hover:-translate-y-2 backdrop-blur-sm border border-white/10 group";

    const roles = {
      ketua: {
        bg: "bg-gradient-to-br from-blue-600 to-blue-700",
        badge: "bg-blue-800",
        icon: "🎯",
        size: "md:col-span-2",
      },
      wakil: {
        bg: "bg-gradient-to-br from-blue-400 to-blue-500",
        badge: "bg-blue-600",
        icon: "⭐",
        size: "md:col-span-1",
      },
      sekretaris: {
        bg: "bg-gradient-to-br from-purple-400 to-purple-500",
        badge: "bg-purple-600",
        icon: "📋",
        size: "md:col-span-1",
      },
      bendahara: {
        bg: "bg-gradient-to-br from-green-400 to-green-500",
        badge: "bg-green-600",
        icon: "💰",
        size: "md:col-span-1",
      },
    };

    const style = roles[jabatanLower] || {
      bg: "bg-gradient-to-br from-gray-500 to-gray-600",
      badge: "bg-gray-700",
      icon: "👤",
      size: "md:col-span-1",
    };

    return {
      ...style,
      className: `${base} ${style.size} ${style.bg} text-white`,
    };
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen bg-slate-900">
        <div className="animate-spin rounded-full h-16 w-16 border-4 border-white border-t-blue-400" />
      </div>
    );
  }

  if (!org)
    return (
      <div className="text-center text-white p-20">Data tidak ditemukan.</div>
    );

  return (
    <div className="min-h-screen bg-[#020617] text-white pt-24 pb-12 selection:bg-blue-500/30">
      <div className="max-w-6xl mx-auto px-4">
        {/* HERO SECTION */}
        <section className="mb-16 animate-fade-in">
          <div className="bg-white/5 rounded-[3rem] p-8 md:p-14 text-center backdrop-blur-xl border border-white/10 shadow-2xl relative overflow-hidden">
            {/* Dekorasi Background */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />

            <Link
              to="/"
              className="inline-flex items-center text-blue-400 mb-8 hover:text-white transition-colors font-bold group"
            >
              <ArrowLeft
                size={20}
                className="mr-2 group-hover:-translate-x-2 transition-transform"
              />{" "}
              Kembali ke List
            </Link>

            <div className="mb-8 flex justify-center relative">
              <div className="absolute inset-0 bg-blue-500/20 blur-3xl rounded-full scale-75" />
              <img
                src={safeImage(org.fotoOrganisasi)}
                alt={org.namaOrganisasi}
                className="relative w-32 h-32 md:w-48 md:h-48 rounded-full object-cover border-4 border-white/20 shadow-2xl"
              />
            </div>

            <h1 className="text-5xl md:text-7xl font-black mb-6 uppercase tracking-tighter italic bg-clip-text text-transparent bg-gradient-to-r from-white via-blue-100 to-slate-400">
              {org.namaOrganisasi}
            </h1>

            {/* RATING DISPLAY & INTERACTION */}
            <div className="flex flex-col items-center gap-4 mb-8">
              <div className="flex items-center gap-2 bg-white/5 px-6 py-3 rounded-2xl border border-white/10 backdrop-blur-md">
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      disabled={hasRated}
                      onMouseEnter={() => !hasRated && setHoverRating(star)}
                      onMouseLeave={() => !hasRated && setHoverRating(0)}
                      onClick={() => handleRatingSubmit(star)}
                      className={`transition-all duration-200 transform ${!hasRated && "hover:scale-125 hover:-rotate-12 active:scale-90"}`}
                    >
                      <Star
                        size={28}
                        className={`${
                          star <=
                          (hoverRating || userRating || org.averageRating || 0)
                            ? "text-yellow-400 fill-yellow-400"
                            : "text-slate-600"
                        } transition-colors`}
                      />
                    </button>
                  ))}
                </div>
                <span className="text-xl font-black text-white ml-2">
                  {org.averageRating?.toFixed(1) || "0.0"}
                </span>
              </div>
              <p className="text-sm text-blue-400 font-bold tracking-widest uppercase">
                {hasRated
                  ? "Terima kasih atas penilaian Anda!"
                  : "Berikan Rating untuk Organisasi ini"}
              </p>
            </div>

            <p className="text-xl text-slate-300 max-w-4xl mx-auto leading-relaxed mb-12 whitespace-pre-line font-medium">
              {org.deskripsi}
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <button
                onClick={() => setShowModal(true)}
                className="group relative inline-flex items-center gap-3 bg-blue-600 hover:bg-blue-500 px-10 py-5 rounded-2xl font-black text-lg shadow-[0_0_30px_rgba(37,99,235,0.4)] transition-all active:scale-95"
              >
                <Send
                  size={22}
                  className="group-hover:translate-x-2 group-hover:-translate-y-1 transition-transform"
                />
                GABUNG SEKARANG
              </button>
            </div>
          </div>
        </section>

        {/* STRUCTURE SECTION */}
        <section className="mb-24">
          <div className="mb-12 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-black uppercase tracking-widest mb-4">
              <Users size={14} /> Team Members
            </div>
            <h2 className="text-4xl md:text-5xl font-black uppercase italic tracking-tighter">
              Struktur Pengurus
            </h2>
            <div className="h-1.5 w-32 bg-gradient-to-r from-blue-600 to-cyan-400 mx-auto mt-4 rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {org.pengurus.map((p, i) => {
              const styles = getRoleStyles(p.jabatan);
              return (
                <div key={i} className={styles.className}>
                  <div className="p-8 flex flex-col items-center text-center h-full relative z-10">
                    <div className="relative mb-6">
                      <div className="absolute inset-0 bg-white/20 blur-xl rounded-full" />
                      <img
                        src={safeImage(p.foto)}
                        alt={p.nama}
                        className="relative w-28 h-28 rounded-full object-cover border-4 border-white/30 shadow-2xl"
                      />
                    </div>
                    <span
                      className={`${styles.badge} px-4 py-1.5 rounded-xl text-[11px] font-black mb-4 uppercase tracking-tighter shadow-lg`}
                    >
                      {styles.icon} {p.jabatan || "ANGGOTA"}
                    </span>
                    <p className="text-xl font-black leading-tight uppercase tracking-tight">
                      {p.nama}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* GALLERY SECTION */}
        {org.fotoKegiatan?.length > 0 && (
          <section className="mb-20">
            <div className="mb-12 text-center">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-black uppercase tracking-widest mb-4">
                <ImageIcon size={14} /> Visual Stories
              </div>
              <h2 className="text-4xl md:text-5xl font-black uppercase italic tracking-tighter">
                Galeri Kegiatan
              </h2>
              <div className="h-1.5 w-32 bg-gradient-to-r from-purple-600 to-pink-500 mx-auto mt-4 rounded-full" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {org.fotoKegiatan.map((foto, idx) => (
                <div
                  key={idx}
                  onClick={() => {
                    setCurrentPhotoIdx(idx);
                    setLightboxOpen(true);
                  }}
                  className="group cursor-pointer rounded-[2rem] overflow-hidden border border-white/10 transition-all duration-500 hover:shadow-[0_20px_50px_rgba(168,85,247,0.2)] relative"
                >
                  <img
                    src={formatActivityPhoto(foto)}
                    alt="Kegiatan"
                    className="w-full aspect-video object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-purple-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <div className="bg-white/20 backdrop-blur-md p-4 rounded-full border border-white/30 transform scale-50 group-hover:scale-100 transition-transform duration-500">
                      <ImageIcon size={30} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* MODAL PENDAFTARAN */}
        {showModal && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-[#020617]/90 backdrop-blur-md animate-fade-in">
            <div className="bg-slate-900 border border-white/10 w-full max-w-xl rounded-[3rem] p-10 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-blue-500/10 rounded-full -mr-20 -mt-20 blur-3xl" />
              <div className="flex justify-between items-center mb-10">
                <div>
                  <h2 className="text-3xl font-black flex items-center gap-3 italic uppercase">
                    <ClipboardList className="text-blue-400" /> Pendaftaran
                  </h2>
                  <p className="text-slate-500 text-sm mt-1 font-bold">
                    Lengkapi data diri Anda di bawah ini
                  </p>
                </div>
                <button
                  onClick={() => setShowModal(false)}
                  className="bg-white/5 hover:bg-red-500/20 p-3 rounded-2xl transition-all"
                >
                  <X size={24} className="text-slate-400 hover:text-white" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="text-[10px] font-black text-blue-400 uppercase tracking-widest mb-2 block">
                      Nama Lengkap
                    </label>
                    <input
                      type="text"
                      name="namaLengkap"
                      required
                      value={formData.namaLengkap}
                      onChange={handleChange}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 focus:border-blue-500 outline-none transition-all font-bold"
                      placeholder="Sesuai KTM"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-black text-blue-400 uppercase tracking-widest mb-2 block">
                      NIM
                    </label>
                    <input
                      type="text"
                      name="nim"
                      required
                      value={formData.nim}
                      onChange={handleChange}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 focus:border-blue-500 outline-none transition-all font-bold"
                      placeholder="202XXXXX"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-[10px] font-black text-blue-400 uppercase tracking-widest mb-2 block">
                    Email Mahasiswa
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 focus:border-blue-500 outline-none transition-all font-bold"
                    placeholder="email@student.ac.id"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-black text-blue-400 uppercase tracking-widest mb-2 block">
                    Motivasi Bergabung
                  </label>
                  <textarea
                    name="alasanJoin"
                    required
                    rows="4"
                    value={formData.alasanJoin}
                    onChange={handleChange}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 focus:border-blue-500 outline-none transition-all font-bold"
                    placeholder="Tuliskan alasan singkat Anda..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-black py-5 rounded-2xl shadow-xl transition-all active:scale-95 disabled:opacity-50 flex items-center justify-center gap-3 uppercase tracking-tighter"
                >
                  {submitting ? (
                    "Processing..."
                  ) : (
                    <>
                      <Send size={20} /> Submit Pendaftaran
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        )}

        {/* MODAL SUKSES */}
        {showSuccessModal && (
          <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-[#020617]/95 backdrop-blur-xl animate-fade-in">
            <div className="bg-white text-slate-900 w-full max-w-sm rounded-[3rem] p-10 text-center shadow-2xl relative overflow-hidden">
              <div className="relative z-10">
                <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner animate-bounce">
                  <CheckCircle size={50} />
                </div>
                <h2 className="text-3xl font-black mb-3 uppercase tracking-tighter italic leading-none">
                  Berhasil Terkirim!
                </h2>
                <p className="text-slate-600 mb-8 font-medium">
                  Halo{" "}
                  <span className="text-blue-600 font-black">
                    {registeredName}
                  </span>
                  , pendaftaran Anda di{" "}
                  <span className="font-black">{org.namaOrganisasi}</span>{" "}
                  sedang diproses.
                </p>
                <button
                  onClick={() => setShowSuccessModal(false)}
                  className="w-full bg-slate-950 text-white font-black py-4 rounded-2xl hover:bg-blue-600 transition-all shadow-xl uppercase tracking-tighter"
                >
                  Great, Thanks!
                </button>
              </div>
            </div>
          </div>
        )}

        {/* LIGHTBOX */}
        {lightboxOpen && (
          <div className="fixed inset-0 z-[150] bg-black/98 flex items-center justify-center p-4 backdrop-blur-2xl">
            <button
              onClick={() => setLightboxOpen(false)}
              className="absolute top-10 right-10 text-white bg-white/10 p-4 rounded-full hover:bg-red-500 transition-colors"
            >
              <X size={30} />
            </button>
            <div className="relative w-full max-w-6xl flex items-center justify-center gap-4">
              <button
                disabled={currentPhotoIdx === 0}
                onClick={() => setCurrentPhotoIdx((prev) => prev - 1)}
                className="p-4 text-white bg-white/5 rounded-full disabled:opacity-5 hover:bg-white/10 transition-all"
              >
                <ChevronLeft size={50} />
              </button>
              <img
                src={formatActivityPhoto(org.fotoKegiatan[currentPhotoIdx])}
                alt="Gallery view"
                className="max-h-[85vh] rounded-3xl shadow-2xl border border-white/10 object-contain"
              />
              <button
                disabled={currentPhotoIdx === org.fotoKegiatan.length - 1}
                onClick={() => setCurrentPhotoIdx((prev) => prev + 1)}
                className="p-4 text-white bg-white/5 rounded-full disabled:opacity-5 hover:bg-white/10 transition-all"
              >
                <ChevronRight size={50} />
              </button>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @keyframes fadeIn { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fade-in { animation: fadeIn 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        ::-webkit-scrollbar { width: 10px; }
        ::-webkit-scrollbar-track { background: #020617; }
        ::-webkit-scrollbar-thumb { background: #1e293b; border-radius: 10px; border: 3px solid #020617; }
      `}</style>
    </div>
  );
}
