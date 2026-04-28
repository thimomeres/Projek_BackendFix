import { useEffect, useState } from "react";
import { getAllOrgs, deleteOrg } from "../../RestAPI";
import { Link } from "react-router-dom";

export default function AdminDashboard() {
  const [orgs, setOrgs] = useState([]);
  const [loading, setLoading] = useState(false);

  // =========================
  // LOAD DATA
  // =========================
  const loadData = async () => {
    const data = await getAllOrgs();
    setOrgs(data);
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
    if (!img) return "/no-image.png";
    if (img.startsWith("data:image")) return img;
    if (img.startsWith("http")) return img;
    return `data:image/jpeg;base64,${img}`;
  };

  return (
    <div className="text-white">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Dashboard Admin</h1>

        <Link
          to="/admin/add"
          className="bg-blue-600 px-4 py-2 rounded-xl hover:bg-blue-700"
        >
          + Tambah Organisasi
        </Link>
      </div>

      {/* GRID */}
      <div className="grid md:grid-cols-3 gap-6">
        {orgs.map((org) => (
          <div
            key={org.id}
            className="bg-white/10 backdrop-blur rounded-2xl p-4 shadow-lg hover:scale-105 transition"
          >
            {/* IMAGE */}
            <img
              src={safeImage(org.image)}
              className="w-full h-40 object-cover rounded-xl mb-3"
            />

            {/* TITLE */}
            <h2 className="text-xl font-bold">{org.name}</h2>

            {/* DESC */}
            <p className="text-sm text-white/70">
              {org.description || "Tidak ada deskripsi"}
            </p>

            {/* ACTION */}
            <div className="mt-4 flex gap-2 flex-wrap">
              {/* DETAIL */}
              <Link
                to={`/organization/${org.id}`}
                className="bg-green-600 px-3 py-1 rounded"
              >
                Detail
              </Link>

              {/* EDIT */}
              <Link
                to={`/admin/edit/${org.id}`}
                className="bg-yellow-500 px-3 py-1 rounded"
              >
                Edit
              </Link>

              {/* DELETE */}
              <button
                onClick={() => handleDelete(org.id)}
                disabled={loading}
                className="bg-red-600 px-3 py-1 rounded hover:bg-red-700"
              >
                {loading ? "..." : "Hapus"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
