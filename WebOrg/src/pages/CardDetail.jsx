import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getOrgById } from "../RestAPI";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export default function CardDetail() {
  const { id } = useParams();

  const [org, setOrg] = useState(null);
  const [loading, setLoading] = useState(true);
  const [lightboxOpen, setLightboxOpen] = useState(false); // NEW: Lightbox
  const [currentPhotoIdx, setCurrentPhotoIdx] = useState(0); // NEW: Current Photo Index

  useEffect(() => {
    loadData();
  }, [id]);

  const loadData = async () => {
    try {
      setLoading(true);

      const data = await getOrgById(id);

      // pastikan pengurus selalu array
      if (!data?.pengurus) {
        data.pengurus = [];
      }

      setOrg(data);
    } catch (err) {
      console.error("ERROR:", err);
      setOrg(null);
    } finally {
      setLoading(false);
    }
  };

  // ======================
  // SAFE IMAGE (FINAL)
  // ======================
  const safeImage = (img) => {
    if (!img || typeof img !== "string" || img.trim() === "") {
      return "/no-image.png";
    }

    if (img.startsWith("data:image")) {
      return img;
    }

    if (img.startsWith("http")) {
      return img;
    }

    return "/no-image.png";
  };

  // ======================
  // GET ROLE STYLING
  // ======================
  const getRoleStyles = (jabatan) => {
    const jabatanLower = jabatan?.toLowerCase() || "";

    if (jabatanLower === "ketua") {
      return {
        bg: "bg-gradient-to-br from-blue-600 to-blue-700",
        text: "text-white",
        badge: "bg-blue-700",
        icon: "🎯",
        size: "md:col-span-2 lg:col-span-2",
      };
    }

    if (jabatanLower === "wakil") {
      return {
        bg: "bg-gradient-to-br from-blue-400 to-blue-500",
        text: "text-white",
        badge: "bg-blue-500",
        icon: "⭐",
        size: "md:col-span-1",
      };
    }

    if (jabatanLower === "sekretaris") {
      return {
        bg: "bg-gradient-to-br from-purple-400 to-purple-500",
        text: "text-white",
        badge: "bg-purple-500",
        icon: "📋",
        size: "md:col-span-1",
      };
    }

    if (jabatanLower === "bendahara") {
      return {
        bg: "bg-gradient-to-br from-green-400 to-green-500",
        text: "text-white",
        badge: "bg-green-500",
        icon: "💰",
        size: "md:col-span-1",
      };
    }

    if (jabatanLower === "advisor") {
      return {
        bg: "bg-gradient-to-br from-yellow-300 to-orange-400",
        text: "text-gray-800",
        badge: "bg-yellow-500",
        icon: "💡",
        size: "md:col-span-1",
      };
    }

    return {
      bg: "bg-gradient-to-br from-gray-300 to-gray-400",
      text: "text-gray-800",
      badge: "bg-gray-400",
      icon: "👤",
      size: "md:col-span-1",
    };
  };

  // ======================
  // LOADING UI
  // ======================
  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen bg-gradient-to-br from-blue-900 via-blue-700 to-cyan-600">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-white border-t-blue-400 mx-auto mb-4" />
          <p className="text-xl text-white font-semibold animate-pulse">
            Loading organisasi...
          </p>
        </div>
      </div>
    );
  }

  if (!org) {
    return (
      <div className="flex justify-center items-center h-screen bg-gradient-to-br from-blue-900 via-blue-700 to-cyan-600">
        <div className="text-center">
          <div className="text-6xl mb-4">😕</div>
          <p className="text-2xl font-bold text-white mb-2">
            Data Tidak Ditemukan
          </p>
          <p className="text-white/80">
            Organisasi yang Anda cari tidak tersedia
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-cyan-900 text-white pt-20 pb-12">
      <div className="max-w-6xl mx-auto px-4">
        {/* ================= HEADER SECTION ================= */}
        <div className="mb-12 animate-fade-in">
          <div className="bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 rounded-3xl shadow-2xl p-8 md:p-12 text-center backdrop-blur-sm border border-blue-500/30">
            {/* LOGO/IMAGE */}
            <div className="mb-6 flex justify-center">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-full blur-xl opacity-50 animate-pulse" />
                <img
                  src={safeImage(org.image)} // ✅ FIX
                  alt={org.name}
                  onError={(e) => (e.target.src = "/no-image.png")}
                  className="relative w-32 h-32 md:w-40 md:h-40 rounded-full object-cover border-4 border-white shadow-2xl"
                />
              </div>
            </div>

            {/* TITLE */}
            <h1 className="text-4xl md:text-5xl font-black mb-4 text-white drop-shadow-lg">
              {org.name || "Nama Organisasi"}
            </h1>

            {/* DIVIDER */}
            <div className="flex justify-center gap-2 mb-4">
              <div className="h-1 w-12 bg-cyan-400 rounded-full" />
              <div className="h-1 w-12 bg-blue-300 rounded-full" />
            </div>

            {/* DESCRIPTION */}
            <div className="max-w-2xl mx-auto text-white/90 text-sm md:text-base leading-relaxed">
              {Array.isArray(org.description) && org.description.length > 0 ? (
                org.description.map((d, i) => (
                  <p key={i} className="mb-2">
                    {d}
                  </p>
                ))
              ) : (
                <p className="italic text-white/60">Tidak ada deskripsi</p>
              )}
            </div>
          </div>
        </div>

        {/* ================= STRUKTUR PENGURUS ================= */}
        <div>
          <div className="mb-8">
            <h2 className="text-3xl md:text-4xl font-black text-center text-white mb-2 drop-shadow-lg">
              Struktur Pengurus
            </h2>
            <div className="flex justify-center">
              <div className="h-1 w-20 bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-400 rounded-full" />
            </div>
          </div>

          {Array.isArray(org.pengurus) && org.pengurus.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 auto-rows-max">
              {org.pengurus.map((p, i) => {
                const styles = getRoleStyles(p.jabatan);
                return (
                  <div
                    key={i}
                    className={`${styles.size} ${styles.bg} ${styles.text} rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:scale-105 hover:-translate-y-2 backdrop-blur-sm border border-white/10 group`}
                  >
                    <div className="relative h-full p-6 flex flex-col justify-between">
                      {/* BACKGROUND ANIMATION */}
                      <div className="absolute inset-0 opacity-0 group-hover:opacity-10 bg-white transition-opacity duration-300" />

                      {/* CONTENT */}
                      <div className="relative z-10">
                        {/* ROLE BADGE */}
                        <div className="flex items-center gap-2 mb-4">
                          <span className="text-2xl">{styles.icon}</span>
                          <div
                            className={`${styles.badge} px-3 py-1 rounded-full text-xs font-bold text-white truncate`}
                          >
                            {p.jabatan || "Role"}
                          </div>
                        </div>

                        {/* NAMA */}
                        <div className="mb-2">
                          <p className="text-sm opacity-75 font-medium">
                            Nama:
                          </p>
                          <p className="text-lg md:text-xl font-bold group-hover:drop-shadow-lg transition-all">
                            {p.nama || "Belum diisi"}
                          </p>
                        </div>

                        {/* ACCENT LINE */}
                        <div className="h-0.5 w-8 bg-white/50 rounded-full mt-4 group-hover:w-12 group-hover:bg-white transition-all duration-300" />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="text-6xl mb-4">📭</div>
              <p className="text-2xl font-semibold text-white mb-2">
                Belum Ada Data Pengurus
              </p>
              <p className="text-white/70">
                Struktur pengurus akan ditampilkan di sini
              </p>
            </div>
          )}
        </div>

        {/* ================= FOTO KEGIATAN SECTION ================= */}
        {org.fotoKegiatan &&
          Array.isArray(org.fotoKegiatan) &&
          org.fotoKegiatan.length > 0 && (
            <div className="mt-16">
              <div className="mb-8">
                <h2 className="text-3xl md:text-4xl font-black text-center text-white mb-2 drop-shadow-lg">
                  📸 Galeri Kegiatan
                </h2>
                <div className="flex justify-center">
                  <div className="h-1 w-20 bg-gradient-to-r from-cyan-400 via-purple-400 to-cyan-400 rounded-full" />
                </div>
              </div>

              {/* Gallery Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {org.fotoKegiatan.map((foto, idx) => (
                  <div
                    key={idx}
                    onClick={() => {
                      setCurrentPhotoIdx(idx);
                      setLightboxOpen(true);
                    }}
                    className="group cursor-pointer rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
                  >
                    <div className="relative bg-gray-900 h-48 flex items-center justify-center overflow-hidden">
                      <img
                        src={
                          foto.startsWith("data:image")
                            ? foto
                            : `data:image/jpeg;base64,${foto}`
                        }
                        alt={`Kegiatan ${idx + 1}`}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        onError={(e) => {
                          e.target.src = "/no-image.png";
                        }}
                      />
                      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-all flex items-center justify-center opacity-0 group-hover:opacity-100">
                        <div className="text-center">
                          <p className="text-white text-sm font-semibold">
                            Klik untuk lihat
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        {/* ================= LIGHTBOX (FULL SCREEN VIEWER) ================= */}
        {lightboxOpen && org.fotoKegiatan && org.fotoKegiatan.length > 0 && (
          <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm flex items-center justify-center p-4">
            {/* Close Button */}
            <button
              onClick={() => setLightboxOpen(false)}
              className="absolute top-4 right-4 text-white bg-white/20 hover:bg-white/40 p-2 rounded-full transition"
            >
              <X size={24} />
            </button>

            {/* Image Container */}
            <div className="relative w-full max-w-4xl">
              <img
                src={
                  org.fotoKegiatan[currentPhotoIdx].startsWith("data:image")
                    ? org.fotoKegiatan[currentPhotoIdx]
                    : `data:image/jpeg;base64,${org.fotoKegiatan[currentPhotoIdx]}`
                }
                alt={`Full view ${currentPhotoIdx + 1}`}
                className="w-full h-auto rounded-lg shadow-2xl max-h-[80vh] object-contain"
              />

              {/* Counter */}
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-white bg-black/60 px-4 py-2 rounded-full">
                {currentPhotoIdx + 1} / {org.fotoKegiatan.length}
              </div>

              {/* Previous Button */}
              {currentPhotoIdx > 0 && (
                <button
                  onClick={() => setCurrentPhotoIdx(currentPhotoIdx - 1)}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white bg-white/20 hover:bg-white/40 p-3 rounded-full transition"
                >
                  <ChevronLeft size={24} />
                </button>
              )}

              {/* Next Button */}
              {currentPhotoIdx < org.fotoKegiatan.length - 1 && (
                <button
                  onClick={() => setCurrentPhotoIdx(currentPhotoIdx + 1)}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white bg-white/20 hover:bg-white/40 p-3 rounded-full transition"
                >
                  <ChevronRight size={24} />
                </button>
              )}

              {/* Thumbnail Strip */}
              <div className="flex gap-2 mt-6 overflow-x-auto pb-2">
                {org.fotoKegiatan.map((foto, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentPhotoIdx(idx)}
                    className={`flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden border-2 transition ${
                      idx === currentPhotoIdx
                        ? "border-cyan-400 scale-110"
                        : "border-white/30 hover:border-white/60"
                    }`}
                  >
                    <img
                      src={
                        foto.startsWith("data:image")
                          ? foto
                          : `data:image/jpeg;base64,${foto}`
                      }
                      alt={`Thumb ${idx}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* CUSTOM ANIMATIONS */}
      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fade-in {
          animation: fadeIn 0.6s ease-out;
        }
      `}</style>
    </div>
  );
}
