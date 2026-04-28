import { useEffect, useState } from "react";
import { getOrgById, updateOrg } from "../../RestAPI";
import { useNavigate, useParams } from "react-router-dom";
import { X, Image } from "lucide-react";

export default function EditOrg() {
  const { id } = useParams();
  const nav = useNavigate();

  const defaultPengurus = {
    ketua: { nama: "", image: "" },
    wakil: { nama: "", image: "" },
    sekretaris: { nama: "", image: "" },
    bendahara: { nama: "", image: "" },
    advisor: [],
  };

  const [form, setForm] = useState({
    name: "",
    image: "",
    description: "",
    pengurus: defaultPengurus,
  });

  const [kegiatanFiles, setKegiatanFiles] = useState([]); // NEW: Foto Kegiatan (base64)
  const [kegiatanPreviews, setKegiatanPreviews] = useState([]); // NEW: Preview untuk display

  // =========================
  // SAFE IMAGE
  // =========================
  const safeImage = (img) => {
    return typeof img === "string" && img.trim() !== "" ? img : "/no-image.png";
  };

  // =========================
  // FILE UPLOAD
  // =========================
  const handleFileUpload = (e, role, index = null) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      if (role === "advisor") {
        changePengurus("advisor", "image", reader.result, index);
      } else {
        changePengurus(role, "image", reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  // =========================
  // LOAD DATA
  // =========================
  useEffect(() => {
    getOrgById(id).then((data) => {
      if (!data) return;

      setForm({
        name: data.name || "",
        image: data.image || "",
        description: data.description?.[0] || "",
        pengurus: defaultPengurus, // 🔥 jangan ambil dari backend
      });

      // NEW: Load existing kegiatan photos
      if (data.fotoKegiatan && Array.isArray(data.fotoKegiatan)) {
        setKegiatanFiles(data.fotoKegiatan);
        setKegiatanPreviews(
          data.fotoKegiatan.map((foto, idx) => ({
            id: idx,
            url: foto.startsWith("data:image")
              ? foto
              : `data:image/jpeg;base64,${foto}`,
            isExisting: true,
          })),
        );
      }
    });
  }, [id]);

  // NEW: Handle Kegiatan File Upload
  const handleKegiatanUpload = (e) => {
    const files = Array.from(e.target.files);

    files.forEach((file) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        setKegiatanFiles((prev) => [...prev, reader.result]);
        setKegiatanPreviews((prev) => [
          ...prev,
          {
            id: Date.now() + Math.random(),
            url: URL.createObjectURL(file),
            isExisting: false,
          },
        ]);
      };
      reader.readAsDataURL(file);
    });
  };

  // NEW: Remove Kegiatan Photo
  const removeKegiatanPhoto = (id) => {
    const idx = kegiatanPreviews.findIndex((p) => p.id === id);
    if (idx === -1) return;

    setKegiatanFiles((prev) => prev.filter((_, i) => i !== idx));
    setKegiatanPreviews((prev) => prev.filter((p) => p.id !== id));
  };

  // =========================
  // CHANGE PENGURUS
  // =========================
  const changePengurus = (role, field, value, index = null) => {
    const p = { ...form.pengurus };

    if (role === "advisor") {
      p.advisor[index][field] = value;
    } else {
      p[role] = {
        ...p[role],
        [field]: value,
      };
    }

    setForm((prevForm) => ({ ...prevForm, pengurus: p }));
  };

  // =========================
  // ADD ADVISOR
  // =========================
  const addAdvisor = () => {
    setForm((prevForm) => ({
      ...prevForm,
      pengurus: {
        ...prevForm.pengurus,
        advisor: [...prevForm.pengurus.advisor, { nama: "", image: "" }],
      },
    }));
  };

  // =========================
  // 🔥 CONVERT OBJECT → ARRAY (INI KUNCI FIX)
  // =========================
  const convertPengurusToArray = () => {
    const p = form.pengurus;

    const result = [];

    if (p.ketua?.nama)
      result.push({
        jabatan: "Ketua",
        nama: p.ketua.nama,
        foto: p.ketua.image,
      });

    if (p.wakil?.nama)
      result.push({
        jabatan: "Wakil",
        nama: p.wakil.nama,
        foto: p.wakil.image,
      });

    if (p.sekretaris?.nama)
      result.push({
        jabatan: "Sekretaris",
        nama: p.sekretaris.nama,
        foto: p.sekretaris.image,
      });

    if (p.bendahara?.nama)
      result.push({
        jabatan: "Bendahara",
        nama: p.bendahara.nama,
        foto: p.bendahara.image,
      });

    p.advisor.forEach((a) => {
      if (a.nama) {
        result.push({
          jabatan: "Advisor",
          nama: a.nama,
          foto: a.image,
        });
      }
    });

    return result;
  };

  // =========================
  // SAVE
  // =========================
  const save = async () => {
    const payload = {
      namaOrganisasi: form.name,
      fotoOrganisasi: form.image,
      deskripsi: form.description,
      pengurus: convertPengurusToArray(), // 🔥 FIX UTAMA
      fotoKegiatan: kegiatanFiles, // NEW: Add Kegiatan Photos
    };

    console.log("FIXED PAYLOAD:", payload);

    await updateOrg(id, payload);

    nav("/admin");
  };

  return (
    <div className="p-6 mt-20 max-w-4xl mx-auto bg-white rounded-xl">
      <h1 className="text-3xl mb-6 font-bold">Edit Organisasi</h1>

      <input
        value={form.name}
        onChange={(e) =>
          setForm((prevForm) => ({ ...prevForm, name: e.target.value }))
        }
        className="w-full p-2 border mb-3"
        placeholder="Nama"
      />

      <div className="mb-4">
        <img
          src={safeImage(form.image)}
          className="w-32 h-32 object-cover mb-2 rounded"
        />
        <input
          value={form.image}
          onChange={(e) =>
            setForm((prevForm) => ({ ...prevForm, image: e.target.value }))
          }
          className="w-full p-2 border mb-2"
          placeholder="Foto URL"
        />
        <label className="block">
          <input
            type="file"
            accept="image/*"
            onChange={(e) => {
              const file = e.target.files[0];
              if (!file) return;
              const reader = new FileReader();
              reader.onloadend = () => {
                setForm((prevForm) => ({ ...prevForm, image: reader.result }));
              };
              reader.readAsDataURL(file);
            }}
            className="w-full p-2 border cursor-pointer"
          />
          <span className="text-gray-600 text-sm">
            Atau upload foto organisasi
          </span>
        </label>
      </div>

      <textarea
        value={form.description}
        onChange={(e) =>
          setForm((prevForm) => ({ ...prevForm, description: e.target.value }))
        }
        className="w-full p-2 border mb-5"
        placeholder="Deskripsi"
      />

      {/* 🔥 PENGURUS */}
      <h2 className="font-bold text-xl mt-6 mb-4">Pengurus</h2>
      {["ketua", "wakil", "sekretaris", "bendahara"].map((role) => {
        const data = form.pengurus[role] || { nama: "", image: "" };

        return (
          <div key={role} className="mb-4 border p-3 rounded">
            <h3 className="font-bold capitalize mb-2">{role}</h3>

            <img
              src={safeImage(data.image)}
              className="w-24 h-24 object-cover mb-2 rounded"
            />

            <input
              value={data.nama}
              onChange={(e) => changePengurus(role, "nama", e.target.value)}
              className="w-full p-2 border mb-2"
              placeholder="Nama"
            />

            <input
              value={data.image}
              onChange={(e) => changePengurus(role, "image", e.target.value)}
              className="w-full p-2 border mb-2"
              placeholder="Foto URL"
            />

            <label className="block">
              <input
                type="file"
                accept="image/*"
                onChange={(e) => handleFileUpload(e, role)}
                className="w-full p-2 border cursor-pointer"
              />
              <span className="text-gray-600 text-sm">Upload foto {role}</span>
            </label>
          </div>
        );
      })}

      {/* 🔥 ADVISOR */}
      <h2 className="font-bold text-xl mt-6 mb-4">Advisor</h2>

      {form.pengurus.advisor.map((adv, i) => (
        <div key={i} className="border p-3 mb-3 rounded">
          <h3 className="font-bold mb-2">Advisor #{i + 1}</h3>

          <img
            src={safeImage(adv?.image)}
            className="w-24 h-24 object-cover mb-2 rounded"
          />

          <input
            value={adv?.nama || ""}
            onChange={(e) =>
              changePengurus("advisor", "nama", e.target.value, i)
            }
            className="w-full p-2 border mb-2"
            placeholder="Nama"
          />

          <input
            value={adv?.image || ""}
            onChange={(e) =>
              changePengurus("advisor", "image", e.target.value, i)
            }
            className="w-full p-2 border mb-2"
            placeholder="Foto URL"
          />

          <label className="block">
            <input
              type="file"
              accept="image/*"
              onChange={(e) => handleFileUpload(e, "advisor", i)}
              className="w-full p-2 border cursor-pointer"
            />
            <span className="text-gray-600 text-sm">Upload foto advisor</span>
          </label>
        </div>
      ))}

      <button
        onClick={addAdvisor}
        className="bg-green-500 text-white p-2 rounded mb-5"
      >
        + Tambah Advisor
      </button>

      {/* NEW: FOTO KEGIATAN SECTION */}
      <div className="mt-8 p-6 bg-blue-50 rounded-lg border-2 border-blue-200">
        <h2 className="text-lg font-bold text-blue-800 mb-4 flex items-center gap-2">
          <Image size={24} />
          Foto Kegiatan Organisasi
        </h2>

        <p className="text-sm text-gray-600 mb-4">
          Upload foto-foto kegiatan organisasi untuk ditampilkan di halaman
          detail
        </p>

        {/* Upload Area */}
        <label className="block w-full p-4 border-2 border-dashed border-blue-300 rounded-lg cursor-pointer hover:bg-blue-100 transition">
          <div className="text-center">
            <Image size={32} className="mx-auto text-blue-500 mb-2" />
            <p className="text-sm font-semibold text-blue-700">
              Klik untuk upload atau drag & drop
            </p>
            <p className="text-xs text-gray-500">
              Pilih multiple images sekaligus
            </p>
          </div>
          <input
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={handleKegiatanUpload}
          />
        </label>

        {/* Preview Gallery */}
        {kegiatanPreviews.length > 0 && (
          <div className="mt-6">
            <p className="text-sm font-semibold text-gray-700 mb-3">
              Foto Terpilih ({kegiatanPreviews.length})
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {kegiatanPreviews.map((preview) => (
                <div
                  key={preview.id}
                  className="relative group rounded-lg overflow-hidden border"
                >
                  <img
                    src={preview.url}
                    alt={`Preview ${preview.id}`}
                    className="w-full h-24 object-cover"
                  />
                  {preview.isExisting && (
                    <div className="absolute top-1 left-1 bg-green-500 text-white text-xs px-2 py-1 rounded">
                      Existing
                    </div>
                  )}
                  <button
                    onClick={() => removeKegiatanPhoto(preview.id)}
                    className="absolute top-1 right-1 bg-red-500 text-white p-1 rounded opacity-0 group-hover:opacity-100 transition"
                  >
                    <X size={16} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* SAVE */}
      <button
        onClick={save}
        className="bg-blue-600 text-white p-3 w-full rounded mt-6"
      >
        Simpan
      </button>
    </div>
  );
}
