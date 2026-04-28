import { useState } from "react";
import { createOrg } from "../../RestAPI";
import { useNavigate } from "react-router-dom";
import { X, Image } from "lucide-react";

export default function AddOrg() {
  const nav = useNavigate();

  const [imageFile, setImageFile] = useState(null);
  const [kegiatanFiles, setKegiatanFiles] = useState([]); // NEW: Foto Kegiatan
  const [kegiatanPreviews, setKegiatanPreviews] = useState([]); // NEW: Preview Kegiatan

  const [pengurusFiles, setPengurusFiles] = useState({
    ketua: null,
    wakil: null,
    sekretaris: null,
    bendahara: null,
    advisor: [],
  });

  const [form, setForm] = useState({
    name: "",
    description: [""],
    pengurus: {
      ketua: { nama: "" },
      wakil: { nama: "" },
      sekretaris: { nama: "" },
      bendahara: { nama: "" },
      advisor: [{ nama: "" }],
    },
  });

  const handleBasicChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handlePengurusChange =
    (role, index = null) =>
    (e) => {
      if (role === "advisor") {
        const newAdvisor = [...form.pengurus.advisor];
        newAdvisor[index].nama = e.target.value;
        setForm({
          ...form,
          pengurus: { ...form.pengurus, advisor: newAdvisor },
        });
      } else {
        setForm({
          ...form,
          pengurus: {
            ...form.pengurus,
            [role]: { nama: e.target.value },
          },
        });
      }
    };

  const handlePengurusFile =
    (role, index = null) =>
    (e) => {
      const file = e.target.files[0];

      if (role === "advisor") {
        const newAdvisor = [...pengurusFiles.advisor];
        newAdvisor[index] = file;

        setPengurusFiles({
          ...pengurusFiles,
          advisor: newAdvisor,
        });
      } else {
        setPengurusFiles({
          ...pengurusFiles,
          [role]: file,
        });
      }
    };

  const handleAddAdvisor = () => {
    setForm({
      ...form,
      pengurus: {
        ...form.pengurus,
        advisor: [...form.pengurus.advisor, { nama: "" }],
      },
    });

    setPengurusFiles({
      ...pengurusFiles,
      advisor: [...pengurusFiles.advisor, null],
    });
  };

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
            name: file.name,
          },
        ]);
      };
      reader.readAsDataURL(file);
    });
  };

  // NEW: Remove Kegiatan Photo
  const removeKegiatanPhoto = (id) => {
    setKegiatanFiles((prev) =>
      prev.filter(
        (_, idx) => idx !== kegiatanPreviews.findIndex((p) => p.id === id),
      ),
    );
    setKegiatanPreviews((prev) => prev.filter((p) => p.id !== id));
  };

  // 🔥🔥🔥 FIX BESAR DI SINI (TANPA HAPUS LOGIKA LAMA)
  const save = async () => {
    // 🔥 Convert image file ke base64
    let fotoOrganisasi = "";
    if (imageFile) {
      const reader = new FileReader();
      reader.onloadend = async () => {
        fotoOrganisasi = reader.result;

        // 🔥 ubah pengurus jadi array sesuai backend
        const pengurusList = [
          { jabatan: "Ketua", nama: form.pengurus.ketua.nama, foto: "" },
          { jabatan: "Wakil", nama: form.pengurus.wakil.nama, foto: "" },
          {
            jabatan: "Sekretaris",
            nama: form.pengurus.sekretaris.nama,
            foto: "",
          },
          {
            jabatan: "Bendahara",
            nama: form.pengurus.bendahara.nama,
            foto: "",
          },

          ...form.pengurus.advisor.map((a) => ({
            jabatan: "Advisor",
            nama: a.nama,
            foto: "",
          })),
        ];

        const payload = {
          namaOrganisasi: form.name,
          fotoOrganisasi: fotoOrganisasi, // 🔥 GUNAKAN DARI BASE64
          deskripsi: form.description[0],
          pengurus: pengurusList,
          fotoKegiatan: kegiatanFiles, // NEW: Add Kegiatan Photos
        };

        console.log("CREATE PAYLOAD:", payload);

        try {
          await createOrg(payload);
          nav("/admin");
        } catch (err) {
          console.error(err);
        }
      };
      reader.readAsDataURL(imageFile);
    } else {
      // 🔥 Jika tidak ada file, tetap lanjut simpan
      const pengurusList = [
        { jabatan: "Ketua", nama: form.pengurus.ketua.nama, foto: "" },
        { jabatan: "Wakil", nama: form.pengurus.wakil.nama, foto: "" },
        {
          jabatan: "Sekretaris",
          nama: form.pengurus.sekretaris.nama,
          foto: "",
        },
        { jabatan: "Bendahara", nama: form.pengurus.bendahara.nama, foto: "" },

        ...form.pengurus.advisor.map((a) => ({
          jabatan: "Advisor",
          nama: a.nama,
          foto: "",
        })),
      ];

      const payload = {
        namaOrganisasi: form.name,
        fotoOrganisasi: "",
        deskripsi: form.description[0],
        pengurus: pengurusList,
        fotoKegiatan: kegiatanFiles, // NEW: Add Kegiatan Photos
      };

      console.log("CREATE PAYLOAD:", payload);

      try {
        await createOrg(payload);
        nav("/admin");
      } catch (err) {
        console.error(err);
      }
    }
  };

  return (
    <div className="min-h-screen flex justify-center pt-20 px-4 bg-blue-50">
      <div className="w-full max-w-5xl bg-white p-8 rounded-2xl shadow-xl">
        <h1 className="text-3xl font-bold mb-6 text-center text-blue-700">
          Tambah Organisasi
        </h1>

        {/* NAMA */}
        <input
          name="name"
          value={form.name}
          onChange={handleBasicChange}
          placeholder="Nama Organisasi"
          className="w-full p-3 border rounded mb-4"
        />

        {/* UPLOAD LOGO */}
        <label className="block mb-2 font-semibold">Upload Logo</label>
        <div className="mb-4">
          {imageFile && (
            <img
              src={URL.createObjectURL(imageFile)}
              alt="preview"
              className="w-32 h-32 object-cover mb-2 rounded border"
            />
          )}
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setImageFile(e.target.files[0])}
            className="w-full p-2 border rounded"
          />
          {imageFile && (
            <span className="text-xs text-green-600">
              ✔ File terpilih: {imageFile.name}
            </span>
          )}
        </div>

        {/* DESKRIPSI */}
        <textarea
          value={form.description[0]}
          onChange={(e) => setForm({ ...form, description: [e.target.value] })}
          placeholder="Deskripsi"
          className="w-full p-3 border rounded mt-4"
        />

        {/* PENGURUS */}
        <h2 className="mt-6 font-bold text-lg">Pengurus</h2>

        {["ketua", "wakil", "sekretaris", "bendahara"].map((role) => (
          <div key={role} className="border p-3 rounded mt-2">
            <input
              placeholder={`Nama ${role}`}
              value={form.pengurus[role].nama}
              onChange={handlePengurusChange(role)}
              className="w-full p-2 border rounded mb-2"
            />

            {pengurusFiles[role] && (
              <img
                src={URL.createObjectURL(pengurusFiles[role])}
                alt={`${role}-preview`}
                className="w-24 h-24 object-cover mb-2 rounded border"
              />
            )}

            <label className="text-xs bg-blue-500 text-white px-2 py-1 rounded cursor-pointer">
              Upload Foto
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handlePengurusFile(role)}
              />
            </label>

            {pengurusFiles[role] && (
              <span className="text-xs text-green-600 ml-2">
                ✔ {pengurusFiles[role].name}
              </span>
            )}
          </div>
        ))}

        {/* ADVISOR */}
        <h2 className="mt-6 font-bold text-lg">Advisor</h2>

        {form.pengurus.advisor.map((adv, idx) => (
          <div key={idx} className="border p-3 rounded mt-2">
            <input
              placeholder="Nama Advisor"
              value={adv.nama}
              onChange={handlePengurusChange("advisor", idx)}
              className="w-full p-2 border rounded mb-2"
            />

            {pengurusFiles.advisor[idx] && (
              <img
                src={URL.createObjectURL(pengurusFiles.advisor[idx])}
                alt={`advisor-${idx}-preview`}
                className="w-24 h-24 object-cover mb-2 rounded border"
              />
            )}

            <label className="text-xs bg-green-500 text-white px-2 py-1 rounded cursor-pointer">
              Upload Foto
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handlePengurusFile("advisor", idx)}
              />
            </label>

            {pengurusFiles.advisor[idx] && (
              <span className="text-xs text-green-600 ml-2">
                ✔ {pengurusFiles.advisor[idx].name}
              </span>
            )}
          </div>
        ))}

        <button
          onClick={handleAddAdvisor}
          className="mt-3 px-4 py-2 bg-green-600 text-white rounded"
        >
          Tambah Advisor
        </button>

        {/* SAVE */}
        <button
          onClick={save}
          className="w-full mt-6 py-3 bg-blue-600 text-white rounded"
        >
          Simpan
        </button>
      </div>
    </div>
  );
}
