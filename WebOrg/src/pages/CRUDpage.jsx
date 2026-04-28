import { useEffect, useState } from "react";
import { getAllOrgs, createOrg, updateOrg, deleteOrg } from "../api/RestAPI";

const CRUDPage = () => {
  const [orgs, setOrgs] = useState([]);

  const [formData, setFormData] = useState({
    name: "",
    image: "",
    description: "",
  });

  const [editId, setEditId] = useState(null);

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
  // HANDLE INPUT TEXT
  // =========================
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // =========================
  // 🔥 HANDLE IMAGE BASE64
  // =========================
  const handleImageUpload = (e) => {
    console.log("🔥 EVENT TRIGGERED"); // WAJIB MUNCUL

    const file = e.target.files[0];

    if (!file) {
      console.log("❌ FILE TIDAK ADA");
      return;
    }

    console.log("📁 FILE:", file);

    const reader = new FileReader();

    reader.onloadend = () => {
      console.log("✅ BASE64 BERHASIL:", reader.result);

      setFormData((prev) => ({
        ...prev,
        image: reader.result,
      }));
    };

    reader.readAsDataURL(file);
  };
  // =========================
  // SUBMIT
  // =========================
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name) {
      alert("Nama organisasi wajib diisi!");
      return;
    }

    const payload = {
      namaOrganisasi: formData.name,
      fotoOrganisasi: formData.image,
      deskripsi: formData.description,
      pengurus: [],
    };

    console.log("📤 KIRIM PAYLOAD:", payload);

    try {
      if (editId) {
        await updateOrg(editId, payload);
        setEditId(null);
      } else {
        await createOrg(payload);
      }

      // reset form
      setFormData({
        name: "",
        image: "",
        description: "",
      });

      loadData();
    } catch (err) {
      console.error("❌ ERROR SUBMIT:", err);
    }
  };

  // =========================
  // DELETE
  // =========================
  const handleDelete = async (id) => {
    if (confirm("Yakin mau hapus?")) {
      await deleteOrg(id);
      loadData();
    }
  };

  // =========================
  // EDIT
  // =========================
  const handleEdit = (org) => {
    setEditId(org.id);

    setFormData({
      name: org.name || "",
      image: org.image || "",
      description: Array.isArray(org.description)
        ? org.description[0]
        : org.description || "",
    });
  };

  return (
    <div className="p-10 text-white">
      <h1 className="text-3xl font-bold mb-6">CRUD Organizations</h1>

      {/* ================= FORM ================= */}
      <form
        onSubmit={handleSubmit}
        className="mb-10 space-y-4 bg-white/10 p-6 rounded-xl"
      >
        <input
          name="name"
          placeholder="Nama organisasi"
          value={formData.name}
          onChange={handleChange}
          className="border p-2 w-full text-black rounded"
        />

        {/* INPUT FILE */}
        <input type="file" accept="image/*" onChange={handleImageUpload} />

        {/* PREVIEW */}
        {formData.image && (
          <div>
            <p className="text-sm text-gray-300 mb-1">Preview:</p>
            <img
              src={formData.image}
              alt="preview"
              className="w-40 h-40 object-cover rounded border"
            />
          </div>
        )}

        <textarea
          name="description"
          placeholder="Deskripsi"
          value={formData.description}
          onChange={handleChange}
          className="border p-2 w-full text-black rounded"
        />

        <button className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded">
          {editId ? "Update" : "Tambah"}
        </button>
      </form>

      {/* ================= TABLE ================= */}
      <table className="w-full bg-white text-black rounded overflow-hidden">
        <thead className="bg-gray-200">
          <tr>
            <th className="p-2">Nama</th>
            <th className="p-2">Gambar</th>
            <th className="p-2">Aksi</th>
          </tr>
        </thead>

        <tbody>
          {orgs.map((org) => (
            <tr key={org.id} className="border-t">
              <td className="p-2">{org.name}</td>

              <td className="p-2">
                {org.image ? (
                  <img
                    src={
                      org.image.startsWith("data:image")
                        ? org.image
                        : `data:image/jpeg;base64,${org.image}`
                    }
                    className="w-16 h-16 object-cover rounded"
                  />
                ) : (
                  "-"
                )}
              </td>

              <td className="p-2 space-x-2">
                <button
                  onClick={() => handleEdit(org)}
                  className="bg-yellow-500 px-2 py-1 rounded text-white"
                >
                  Edit
                </button>

                <button
                  onClick={() => handleDelete(org.id)}
                  className="bg-red-600 px-2 py-1 rounded text-white"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CRUDPage;
