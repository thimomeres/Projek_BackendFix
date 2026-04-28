import { Link } from "react-router-dom";

export default function CardItem({ item }) {
  // =========================
  // SAFE IMAGE (FINAL FIX)
  // =========================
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

  return (
    <Link to={`/organization/${item.id}`}>
      <div className="group relative bg-white rounded-2xl shadow-md hover:shadow-2xl overflow-hidden transition-all duration-300 transform hover:scale-105 h-full">
        {/* ================= IMAGE CONTAINER ================= */}
        <div className="relative overflow-hidden h-64 bg-gradient-to-br from-gray-200 to-gray-300">
          {/* IMAGE */}
          <img
            src={safeImage(item.image)}
            alt={item.name}
            onError={(e) => {
              e.target.src = "/no-image.png";
            }}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />

          {/* DARK OVERLAY GRADIENT */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-70 group-hover:opacity-80 transition-opacity duration-300" />

          {/* BOTTOM GRADIENT */}
          <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-black/60 to-transparent" />
        </div>

        {/* ================= TITLE OVERLAY ================= */}
        <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
          <h2 className="text-2xl font-bold text-white truncate group-hover:text-blue-300 transition-colors duration-300">
            {item.name || "No Name"}
          </h2>
          <div className="h-1 w-12 bg-blue-400 mt-2 group-hover:w-16 transition-all duration-300 rounded-full" />
        </div>
      </div>
    </Link>
  );
}
