import { useEffect, useState } from "react";
import { getOrgById, updateOrg } from "../../RestAPI";
import { useNavigate, useParams } from "react-router-dom";
import { X, Plus, Save, ArrowLeft, Image as ImageIcon } from "lucide-react";

export default function EditOrg() {
  const { id } = useParams();
  const nav = useNavigate();

  // =========================
  // INITIAL STATE
  // =========================
  const [form, setForm] = useState({
    name: "",
    image: "",
    description: "",
    pengurus: {
      ketua: { nama: "", image: "" },
      wakil: { nama: "", image: "" },
      sekretaris: { nama: "", image: "" },
      bendahara: { nama: "", image: "" },
      advisor: [],
    },
  });

  const [loading, setLoading] = useState(true);
  const [kegiatanFiles, setKegiatanFiles] = useState([]);

  // =========================
  // HELPER: SAFE IMAGE
  // =========================
  const safeImage = (img) => {
    if (!img || typeof img !== "string" || img.trim() === "")
      return "/no-image.png";
    if (img.startsWith("data:image") || img.startsWith("http")) return img;
    return `data:image/jpeg;base64,${img}`;
  };

  // =========================
  // LOAD DATA FROM BACKEND
  // =========================
  useEffect(() => {
    setLoading(true);
    getOrgById(id)
      .then((data) => {
        if (!data) return;

        // Mapper dari Array Backend ke Object Frontend
        const convertFromBackend = (list = []) => {
          const res = {
            ketua: { nama: "", image: "" },
            wakil: { nama: "", image: "" },
            sekretaris: { nama: "", image: "" },
            bendahara: { nama: "", image: "" },
            advisor: [],
          };

          if (Array.isArray(list)) {
            list.forEach((p) => {
              const role = p.jabatan?.toLowerCase();
              const obj = { nama: p.nama || "", image: p.foto || "" };

              if (res[role] !== undefined && role !== "advisor") {
                res[role] = obj;
              } else if (role === "advisor") {
                res.advisor.push(obj);
              }
            });
          }
          return res;
        };

        setForm({
          name: data.namaOrganisasi || "",
          image: data.fotoOrganisasi || "",
          description: data.deskripsi || "",
          pengurus: convertFromBackend(data.pengurus),
        });
        setKegiatanFiles(data.fotoKegiatan || []);
      })
      .finally(() => setLoading(false));
  }, [id]);

  // =========================
  // HANDLER: FILE UPLOAD (BASE64)
  // =========================
  // =========================
  // HANDLER: FILE UPLOAD (BASE64) - FIXED
  // =========================
  const handleFileUpload = (e, role, index = null) => {
    const file = e.target.files[0];
    if (!file) return;

    // Batasi ukuran file (Opsional: bisa diperkecil ke 1MB agar lebih ringan)
    if (file.size > 2 * 1024 * 1024) {
      alert("File terlalu besar! Maksimal 2MB.");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      let base64String = reader.result;

      /**
       * SOLUSI UTAMA:
       * reader.result menghasilkan: "data:image/jpeg;base64,/9j/4AAQ..."
       * Kita hanya butuh kode setelah koma: "/9j/4AAQ..."
       * Ini mencegah "Double Prefix" saat ditampilkan di safeImage.
       */
      if (base64String.includes(",")) {
        base64String = base64String.split(",")[1];
      }

      if (role === "main") {
        setForm((prev) => ({ ...prev, image: base64String }));
      } else if (role === "advisor") {
        setForm((prev) => {
          const newAdvisor = [...prev.pengurus.advisor];
          // Pastikan index advisor yang diupdate benar
          newAdvisor[index] = { ...newAdvisor[index], image: base64String };
          return {
            ...prev,
            pengurus: { ...prev.pengurus, advisor: newAdvisor },
          };
        });
      } else {
        setForm((prev) => ({
          ...prev,
          pengurus: {
            ...prev.pengurus,
            [role]: { ...prev.pengurus[role], image: base64String },
          },
        }));
      }
    };
    reader.readAsDataURL(file);
  };

  // =========================
  // HANDLER: ADVISOR ACTIONS
  // =========================
  const addAdvisor = () => {
    setForm((prev) => ({
      ...prev,
      pengurus: {
        ...prev.pengurus,
        advisor: [...prev.pengurus.advisor, { nama: "", image: "" }],
      },
    }));
  };

  const removeAdvisor = (index) => {
    setForm((prev) => ({
      ...prev,
      pengurus: {
        ...prev.pengurus,
        advisor: prev.pengurus.advisor.filter((_, i) => i !== index),
      },
    }));
  };

  // =========================
  // SAVE DATA (PUT)
  // =========================
  const save = async () => {
    // Helper untuk merapikan data sebelum dikirim
    const convertPengurusToArray = () => {
      const p = form.pengurus;
      const result = [];

      // Proses Pengurus Inti
      ["ketua", "wakil", "sekretaris", "bendahara"].forEach((role) => {
        if (p[role].nama.trim() !== "") {
          result.push({
            jabatan: role.charAt(0).toUpperCase() + role.slice(1),
            nama: p[role].nama,
            foto: p[role].image,
          });
        }
      });

      // Proses Advisor (Double check Array)
      if (Array.isArray(p.advisor)) {
        p.advisor.forEach((a) => {
          if (a.nama.trim() !== "") {
            result.push({
              jabatan: "Advisor",
              nama: a.nama,
              foto: a.image,
            });
          }
        });
      }

      return result;
    };

    const payload = {
      namaOrganisasi: form.name,
      fotoOrganisasi: form.image,
      deskripsi: form.description,
      pengurus: convertPengurusToArray(),
      fotoKegiatan: kegiatanFiles,
    };

    try {
      await updateOrg(id, payload);
      alert("Berhasil memperbarui data organisasi!");
      nav("/admin");
    } catch (err) {
      console.error("Update Error:", err);
      alert("Gagal menyimpan data. Pastikan koneksi server aman.");
    }
  };

  if (loading)
    return (
      <div className="text-center mt-40 text-white text-xl">Memuat data...</div>
    );

  return (
    <div className="p-6 mt-20 max-w-4xl mx-auto bg-white rounded-2xl shadow-2xl border border-gray-100 mb-20">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-8 border-b pb-4">
        <button
          onClick={() => nav("/admin")}
          className="flex items-center text-gray-500 hover:text-blue-600 transition-colors"
        >
          <ArrowLeft size={20} className="mr-2" /> Kembali
        </button>
        <h1 className="text-2xl font-black text-gray-800">Edit Organisasi</h1>
        <div className="w-10"></div>
      </div>

      <div className="space-y-8">
        {/* SECTION 1: INFO UTAMA */}
        <section className="space-y-4">
          <div className="p-4 bg-blue-50 rounded-xl">
            <label className="block text-blue-700 font-bold mb-2">
              Logo Organisasi
            </label>
            <div className="flex items-center gap-6">
              <img
                src={safeImage(form.image)}
                className="w-28 h-28 object-cover rounded-2xl border-4 border-white shadow-lg"
                alt="Logo"
              />
              <div className="flex flex-col gap-2">
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleFileUpload(e, "main")}
                  className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-600 file:text-white hover:file:bg-blue-700 cursor-pointer"
                />
                <p className="text-xs text-gray-400 italic">
                  *Format: JPG, PNG. Maks 2MB
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-4">
            <input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none font-bold text-lg"
              placeholder="Nama Organisasi (Contoh: HIMA TI)"
            />
            <textarea
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl h-32 focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="Deskripsi Singkat Organisasi..."
            />
          </div>
        </section>

        {/* SECTION 2: PENGURUS INTI */}
        <section>
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <ImageIcon size={20} className="text-blue-600" /> Struktur Pengurus
            Inti
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {["ketua", "wakil", "sekretaris", "bendahara"].map((role) => (
              <div
                key={role}
                className="p-4 border border-gray-100 rounded-2xl bg-gray-50 hover:shadow-md transition-shadow"
              >
                <p className="font-black capitalize text-blue-600 mb-3">
                  {role}
                </p>
                <div className="flex flex-col items-center gap-3">
                  <div className="relative">
                    <img
                      src={safeImage(form.pengurus[role].image)}
                      className="w-24 h-24 object-cover rounded-full border-4 border-white shadow-md"
                      alt={role}
                    />
                    <label className="absolute bottom-0 right-0 bg-blue-600 p-1.5 rounded-full text-white cursor-pointer hover:scale-110 transition-transform border-2 border-white">
                      <Plus size={14} />
                      <input
                        type="file"
                        hidden
                        accept="image/*"
                        onChange={(e) => handleFileUpload(e, role)}
                      />
                    </label>
                  </div>
                  <input
                    value={form.pengurus[role].nama}
                    onChange={(e) => {
                      const newP = { ...form.pengurus };
                      newP[role].nama = e.target.value;
                      setForm({ ...form, pengurus: newP });
                    }}
                    className="w-full p-2.5 text-center text-sm border border-gray-200 rounded-lg focus:border-blue-500 outline-none"
                    placeholder={`Nama Lengkap ${role}`}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 3: ADVISOR */}
        <section className="p-6 bg-slate-50 rounded-2xl border border-dashed border-slate-300">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold">Dosen Pembina / Advisor</h2>
            <button
              onClick={addAdvisor}
              className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg transition-all"
            >
              <Plus size={18} /> Tambah Advisor
            </button>
          </div>

          <div className="space-y-4">
            {form.pengurus.advisor.map((a, i) => (
              <div
                key={i}
                className="flex items-center gap-4 bg-white p-3 rounded-xl shadow-sm border border-gray-100 group"
              >
                <div className="relative">
                  <img
                    src={safeImage(a.image)}
                    className="w-14 h-14 object-cover rounded-lg border shadow-sm"
                    alt="Adv"
                  />
                  <input
                    type="file"
                    hidden
                    id={`adv-${i}`}
                    accept="image/*"
                    onChange={(e) => handleFileUpload(e, "advisor", i)}
                  />
                  <label
                    htmlFor={`adv-${i}`}
                    className="absolute -bottom-1 -right-1 bg-gray-800 text-white p-1 rounded-md cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Plus size={10} />
                  </label>
                </div>
                <input
                  value={a.nama}
                  onChange={(e) => {
                    const newAdv = [...form.pengurus.advisor];
                    newAdv[i].nama = e.target.value;
                    setForm({
                      ...form,
                      pengurus: { ...form.pengurus, advisor: newAdv },
                    });
                  }}
                  className="flex-1 p-2 border border-gray-200 rounded-lg outline-none focus:border-blue-500"
                  placeholder="Nama Lengkap Dosen..."
                />
                <button
                  onClick={() => removeAdvisor(i)}
                  className="p-2 text-red-500 hover:bg-red-50 rounded-full transition-colors"
                >
                  <X size={20} />
                </button>
              </div>
            ))}
            {form.pengurus.advisor.length === 0 && (
              <p className="text-center text-gray-400 text-sm py-4">
                Belum ada advisor yang ditambahkan.
              </p>
            )}
          </div>
        </section>

        {/* SAVE BUTTON */}
        <button
          onClick={save}
          className="w-full bg-gradient-to-r from-blue-600 to-indigo-700 text-white font-black py-5 rounded-2xl hover:from-blue-700 hover:to-indigo-800 transition-all shadow-xl hover:shadow-blue-500/30 flex items-center justify-center gap-3 active:scale-[0.98]"
        >
          <Save size={24} /> SIMPAN PERUBAHAN DATA
        </button>
      </div>
    </div>
  );
}
