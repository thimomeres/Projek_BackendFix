import { useState } from "react";
import { createOrg } from "../../RestAPI";
import { useNavigate } from "react-router-dom";
import { X, Image } from "lucide-react";

export default function AddOrg() {
  const nav = useNavigate();

  const [imageFile, setImageFile] = useState(null);
  const [kegiatanFiles, setKegiatanFiles] = useState([]);
  const [kegiatanPreviews, setKegiatanPreviews] = useState([]);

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
        setPengurusFiles({ ...pengurusFiles, advisor: newAdvisor });
      } else {
        setPengurusFiles({ ...pengurusFiles, [role]: file });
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

  const removeKegiatanPhoto = (id) => {
    setKegiatanFiles((prev) =>
      prev.filter(
        (_, idx) => idx !== kegiatanPreviews.findIndex((p) => p.id === id),
      ),
    );
    setKegiatanPreviews((prev) => prev.filter((p) => p.id !== id));
  };

  const convertToBase64 = (file) => {
    return new Promise((resolve) => {
      if (!file) return resolve("");
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result);
      reader.readAsDataURL(file);
    });
  };

  const save = async () => {
    try {
      const fotoOrgBase64 = await convertToBase64(imageFile);

      const roles = ["ketua", "wakil", "sekretaris", "bendahara"];
      const corePengurus = await Promise.all(
        roles.map(async (role) => ({
          jabatan: role.charAt(0).toUpperCase() + role.slice(1),
          nama: form.pengurus[role].nama,
          foto: await convertToBase64(pengurusFiles[role]),
        })),
      );

      const advisorPengurus = await Promise.all(
        form.pengurus.advisor.map(async (adv, idx) => ({
          jabatan: "Advisor",
          nama: adv.nama,
          foto: await convertToBase64(pengurusFiles.advisor[idx]),
        })),
      );

      const payload = {
        namaOrganisasi: form.name,
        fotoOrganisasi: fotoOrgBase64,
        deskripsi: form.description[0],
        pengurus: [...corePengurus, ...advisorPengurus],
        fotoKegiatan: kegiatanFiles,
      };

      await createOrg(payload);
      nav("/admin");
    } catch (err) {
      console.error(err);
      alert("Gagal menyimpan data");
    }
  };

  return (
    <div className="min-h-screen flex justify-center pt-20 px-4 bg-blue-50">
      <div className="w-full max-w-5xl bg-white p-8 rounded-2xl shadow-xl">
        <h1 className="text-3xl font-bold mb-6 text-center text-blue-700">
          Tambah Organisasi
        </h1>

        <div className="space-y-4">
          <div>
            <label className="block font-semibold mb-1">Nama Organisasi</label>
            <input
              name="name"
              value={form.name}
              onChange={handleBasicChange}
              placeholder="Masukkan nama organisasi..."
              className="w-full p-3 border rounded shadow-sm focus:ring-2 focus:ring-blue-400 outline-none"
            />
          </div>

          <div>
            <label className="block font-semibold mb-1">Logo Organisasi</label>
            <div className="flex items-center gap-4 p-4 border-2 border-dashed rounded-lg">
              {imageFile && (
                <img
                  src={URL.createObjectURL(imageFile)}
                  alt="preview"
                  className="w-24 h-24 object-cover rounded shadow"
                />
              )}
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setImageFile(e.target.files[0])}
                className="text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block font-semibold mb-1">Deskripsi</label>
            <textarea
              rows={4}
              value={form.description[0]}
              onChange={(e) =>
                setForm({ ...form, description: [e.target.value] })
              }
              placeholder="Tuliskan deskripsi singkat..."
              className="w-full p-3 border rounded shadow-sm focus:ring-2 focus:ring-blue-400 outline-none"
            />
          </div>

          <div className="pt-4">
            <h2 className="text-xl font-bold text-gray-800 border-b pb-2 mb-4">
              Struktur Pengurus
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {["ketua", "wakil", "sekretaris", "bendahara"].map((role) => (
                <div key={role} className="p-4 border rounded-xl bg-gray-50">
                  <p className="capitalize font-bold text-blue-600 mb-2">
                    {role}
                  </p>
                  <input
                    placeholder={`Nama ${role}`}
                    value={form.pengurus[role].nama}
                    onChange={handlePengurusChange(role)}
                    className="w-full p-2 border rounded mb-3 outline-none focus:border-blue-400"
                  />
                  <div className="flex items-center gap-3">
                    <label className="flex items-center gap-2 px-3 py-1.5 bg-blue-600 text-white text-xs rounded cursor-pointer hover:bg-blue-700">
                      <Image size={14} /> Upload Foto
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={handlePengurusFile(role)}
                      />
                    </label>
                    {pengurusFiles[role] && (
                      <span className="text-[10px] text-green-600 font-medium truncate max-w-[100px]">
                        {pengurusFiles[role].name}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4">
            <h2 className="text-xl font-bold text-gray-800 border-b pb-2 mb-4">
              Advisor
            </h2>
            <div className="space-y-3">
              {form.pengurus.advisor.map((adv, idx) => (
                <div
                  key={idx}
                  className="flex flex-col md:flex-row gap-3 p-4 border rounded-xl bg-green-50"
                >
                  <input
                    placeholder="Nama Advisor"
                    value={adv.nama}
                    onChange={handlePengurusChange("advisor", idx)}
                    className="flex-1 p-2 border rounded outline-none focus:border-green-400"
                  />
                  <div className="flex items-center gap-3">
                    <label className="flex items-center gap-2 px-3 py-1.5 bg-green-600 text-white text-xs rounded cursor-pointer">
                      <Image size={14} /> Foto
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={handlePengurusFile("advisor", idx)}
                      />
                    </label>
                    {pengurusFiles.advisor[idx] && (
                      <span className="text-[10px] text-green-600 font-medium">
                        {pengurusFiles.advisor[idx].name}
                      </span>
                    )}
                  </div>
                </div>
              ))}
              <button
                onClick={handleAddAdvisor}
                className="text-sm font-semibold text-green-700 hover:underline"
              >
                + Tambah Advisor
              </button>
            </div>
          </div>

          <div className="pt-4">
            <h2 className="text-xl font-bold text-gray-800 border-b pb-2 mb-4">
              Foto Kegiatan
            </h2>
            <div className="p-4 border-2 border-dashed rounded-xl">
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={handleKegiatanUpload}
                className="mb-4 text-sm"
              />
              <div className="grid grid-cols-3 md:grid-cols-5 gap-3">
                {kegiatanPreviews.map((p) => (
                  <div key={p.id} className="relative group">
                    <img
                      src={p.url}
                      className="w-full h-24 object-cover rounded-lg border"
                    />
                    <button
                      onClick={() => removeKegiatanPhoto(p.id)}
                      className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 shadow-lg"
                    >
                      <X size={12} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <button
            onClick={save}
            className="w-full mt-8 py-4 bg-blue-700 text-white font-bold rounded-xl shadow-lg hover:bg-blue-800 transition-all active:scale-[0.98]"
          >
            SIMPAN ORGANISASI
          </button>
        </div>
      </div>
    </div>
  );
}
