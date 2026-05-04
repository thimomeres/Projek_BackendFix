import { useEffect, useState } from "react";
import { getAllOrgs, deleteOrg } from "../../RestAPI";
import { Link } from "react-router-dom";
import { Plus, Edit, Trash2, Eye } from "lucide-react";

export default function AdminDashboard() {
  const [orgs, setOrgs] = useState([]);
  const [loading, setLoading] = useState(false);

  // =========================
  // LOAD DATA
  // =========================
  const loadData = async () => {
    const data = await getAllOrgs();
    // Data dari backend sekarang menggunakan struktur OrganizationResponse
    setOrgs(data || []);
  };

  useEffect(() => {
    loadData();
  }, []);

  // =========================
  // DELETE HANDLER
  // =========================
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Yakin mau hapus organisasi ini?");
    if (!confirmDelete) return;

    try {
      setLoading(true);

      const success = await deleteOrg(id);

      if (success) {
        alert("Berhasil dihapus!");
        loadData(); // 🔥 reload data
      } else {
        alert("Gagal hapus!");
      }
    } catch (err) {
      console.error(err);
      alert("Error server!");
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // SAFE IMAGE
  // =========================
  const safeImage = (img) => {
    if (!img || typeof img !== "string" || img.trim() === "")
      return "/no-image.png";
    if (img.startsWith("data:image")) return img;
    if (img.startsWith("http")) return img;
    // Jika hanya string Base64 murni dari database
    return `data:image/jpeg;base64,${img}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white p-6 md:p-8">
      {/* HEADER SECTION */}
      <div className="mb-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <h1 className="text-4xl md:text-5xl font-black mb-2">
              Admin Dashboard
            </h1>
            <p className="text-white/70">Kelola semua organisasi mahasiswa</p>
          </div>

          {/* TOMBOL TAMBAH - PROMINENT */}
          <Link
            to="/admin/add"
            className="group inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold text-lg rounded-full shadow-xl hover:shadow-2xl hover:shadow-green-500/50 transform hover:scale-105 transition-all duration-300 whitespace-nowrap"
          >
            <Plus size={24} />
            <span>Tambah Organisasi</span>
            <span className="group-hover:translate-x-1 transition-transform">
              →
            </span>
          </Link>
        </div>
      </div>

      {/* GRID ORGANISASI */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {orgs.map((org) => (
          <div
            key={org.id}
            className="group bg-gradient-to-br from-slate-800 to-slate-900 backdrop-blur-xl rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-300 border border-white/10 hover:border-white/30 transform hover:scale-105"
          >
            {/* IMAGE */}
            <div className="relative h-48 overflow-hidden bg-gray-900">
              <img
                src={safeImage(org.fotoOrganisasi)} // 🔄 FIX: dari org.image
                alt={org.namaOrganisasi} // 🔄 FIX: dari org.name
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                onError={(e) => (e.target.src = "/no-image.png")}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            </div>

            {/* CONTENT */}
            <div className="p-6">
              {/* TITLE */}
              <h2 className="text-2xl font-bold mb-2 text-white group-hover:text-cyan-300 transition-colors">
                {org.namaOrganisasi} {/* 🔄 FIX: dari org.name */}
              </h2>

              {/* DESC */}
              <p className="text-sm text-white/70 mb-4 line-clamp-2">
                {org.deskripsi || "Tidak ada deskripsi"}{" "}
                {/* 🔄 FIX: dari org.description */}
              </p>

              {/* ACTIONS */}
              <div className="flex flex-wrap gap-2">
                {/* DETAIL */}
                <Link
                  to={`/organization/${org.id}`}
                  className="flex-1 flex items-center justify-center gap-1 bg-blue-600 hover:bg-blue-700 px-3 py-2 rounded-lg font-semibold transition-all transform hover:scale-105"
                >
                  <Eye size={16} />
                  <span className="hidden sm:inline">Lihat</span>
                </Link>

                {/* EDIT */}
                <Link
                  to={`/admin/edit/${org.id}`}
                  className="flex-1 flex items-center justify-center gap-1 bg-yellow-500 hover:bg-yellow-600 px-3 py-2 rounded-lg font-semibold transition-all transform hover:scale-105"
                >
                  <Edit size={16} />
                  <span className="hidden sm:inline">Edit</span>
                </Link>

                {/* DELETE */}
                <button
                  onClick={() => handleDelete(org.id)}
                  disabled={loading}
                  className="flex-1 flex items-center justify-center gap-1 bg-red-600 hover:bg-red-700 px-3 py-2 rounded-lg font-semibold transition-all transform hover:scale-105 disabled:opacity-50"
                >
                  <Trash2 size={16} />
                  <span className="hidden sm:inline">
                    {loading ? "..." : "Hapus"}
                  </span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* EMPTY STATE */}
      {orgs.length === 0 && (
        <div className="flex items-center justify-center py-20">
          <div className="text-center">
            <div className="text-7xl mb-4">📭</div>
            <p className="text-2xl font-bold mb-2">Belum Ada Organisasi</p>
            <p className="text-white/70 mb-8">
              Mulai dengan membuat organisasi baru
            </p>
            <Link
              to="/admin/add"
              className="inline-flex items-center gap-2 px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-bold rounded-full"
            >
              <Plus size={20} />
              Buat Organisasi Pertama
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
