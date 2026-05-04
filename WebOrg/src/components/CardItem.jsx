import { Link } from "react-router-dom";
import { Star } from "lucide-react"; // Import Star untuk indikator rating

export default function CardItem({ item }) {
  // =========================
  // SAFE IMAGE (FINAL FIX)
  // Menangani 3 skenario: Kosong, URL/Full Base64, dan Data Murni (Tanpa Prefix)
  // =========================
  const safeImage = (img) => {
    if (!img || typeof img !== "string" || img.trim() === "") {
      return "/no-image.png";
    }
    if (img.startsWith("data:image") || img.startsWith("http")) {
      return img;
    }
    return `data:image/jpeg;base64,${img}`;
  };

  // Helper untuk menampilkan label rating
  const renderRating = (rating) => {
    if (!rating || rating === 0) return "NEW";
    return rating.toFixed(1);
  };

  return (
    <Link to={`/organization/${item.id}`} className="block h-full">
      <div className="group relative bg-[#0f172a] rounded-[2rem] border border-white/5 overflow-hidden transition-all duration-500 hover:duration-300 transform hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(37,99,235,0.2)] h-full flex flex-col">
        {/* ================= RATING BADGE (TOP RIGHT) ================= */}
        <div className="absolute top-4 right-4 z-20 flex items-center gap-1.5 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/10 shadow-xl opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
          <Star size={14} className="text-yellow-400 fill-yellow-400" />
          <span className="text-xs font-black text-white tracking-wider">
            {renderRating(item.averageRating)}
          </span>
        </div>

        {/* ================= IMAGE CONTAINER ================= */}
        <div className="relative overflow-hidden h-72 bg-slate-800">
          {/* IMAGE */}
          <img
            src={safeImage(item.fotoOrganisasi)}
            alt={item.namaOrganisasi || "Organization Logo"}
            onError={(e) => {
              e.target.src = "/no-image.png";
            }}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />

          {/* LAYERED GRADIENTS FOR DEPTH */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-[#0f172a]/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-500" />

          {/* GLOW EFFECT ON HOVER */}
          <div className="absolute inset-0 bg-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </div>

        {/* ================= CONTENT AREA ================= */}
        <div className="relative p-6 pt-2 mt-auto">
          {/* DECORATIVE LINE */}
          <div className="w-10 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mb-4 rounded-full group-hover:w-20 transition-all duration-500" />

          <h2 className="text-xl md:text-2xl font-black text-white leading-tight mb-2 group-hover:text-blue-400 transition-colors duration-300">
            {item.namaOrganisasi || "Untitled Org"}
          </h2>

          {/* SUBTITLE / CATEGORY (Optional) */}
          <p className="text-slate-500 text-sm font-medium uppercase tracking-[0.2em]">
            Student Community
          </p>
        </div>

        {/* BORDER GLOW ANIMATION */}
        <div className="absolute inset-0 border-2 border-transparent group-hover:border-blue-500/30 rounded-[2rem] transition-all duration-500" />
      </div>
    </Link>
  );
}
