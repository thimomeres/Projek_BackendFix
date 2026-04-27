import { useEffect, useState } from "react";
import { getOrgById, updateOrg } from "../../RestAPI";
import { useNavigate, useParams } from "react-router-dom";

export default function EditOrg() {
  const { id } = useParams();
  const nav = useNavigate();

  const defaultPengurus = {
    ketua: { nama: "", image: "" },
    wakil: { nama: "", image: "" },
    sekretaris: { nama: "", image: "" },
    bendahara: { nama: "", image: "" },
    advisor: []
  };

  const [form, setForm] = useState({
    name: "",
    image: "",
    description: "",
    pengurus: defaultPengurus
  });

  // 🔥 SAFE IMAGE
  const safeImage = (img) => {
  return typeof img === "string" && img.trim() !== ""
    ? img
    : "/no-image.png";
};

  useEffect(() => {
    getOrgById(id).then((data) => {
      if (!data) return;

      // 🔥 FIX NULL DARI BACKEND
      const p = {
        ketua: data.pengurus?.ketua || { nama: "", image: "" },
        wakil: data.pengurus?.wakil || { nama: "", image: "" },
        sekretaris: data.pengurus?.sekretaris || { nama: "", image: "" },
        bendahara: data.pengurus?.bendahara || { nama: "", image: "" },
        advisor: data.pengurus?.advisor || []
      };

      setForm({
        name: data.name || "",
        image: data.image || "",
        description: data.description?.[0] || "",
        pengurus: p
      });
    });
  }, [id]);

  // =====================
  const changePengurus = (role, field, value, index = null) => {
    const p = { ...form.pengurus };

    if (role === "advisor") {
      p.advisor[index][field] = value;
    } else {
      p[role] = {
        ...p[role],
        [field]: value
      };
    }

    setForm({ ...form, pengurus: p });
  };

  // =====================
  const addAdvisor = () => {
    setForm({
      ...form,
      pengurus: {
        ...form.pengurus,
        advisor: [...form.pengurus.advisor, { nama: "", image: "" }]
      }
    });
  };

  // =====================
  const save = async () => {
    await updateOrg(id, {
      ...form,
      description: [form.description]
    });

    nav("/admin");
  };

  return (
    <div className="p-6 mt-20 max-w-4xl mx-auto bg-white rounded-xl">

      <h1 className="text-3xl mb-6 font-bold">Edit Organisasi</h1>

      {/* BASIC */}
      <input
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
        className="w-full p-2 border mb-3"
        placeholder="Nama"
      />

      <input
        value={form.image}
        onChange={(e) => setForm({ ...form, image: e.target.value })}
        className="w-full p-2 border mb-3"
        placeholder="Foto"
      />

      <textarea
        value={form.description}
        onChange={(e) => setForm({ ...form, description: e.target.value })}
        className="w-full p-2 border mb-5"
        placeholder="Deskripsi"
      />

      {/* 🔥 PENGURUS */}
      {["ketua", "wakil", "sekretaris", "bendahara"].map((role) => {
        const data = form.pengurus[role] || { nama: "", image: "" };

        return (
          <div key={role} className="mb-4 border p-3 rounded">

            <h3 className="font-bold capitalize">{role}</h3>

            <img
              src={safeImage(data.image)}
              className="w-20 h-20 object-cover mb-2"
            />

            <input
              value={data.nama}
              onChange={(e) =>
                changePengurus(role, "nama", e.target.value)
              }
              className="w-full p-2 border mb-2"
              placeholder="Nama"
            />

            <input
              value={data.image}
              onChange={(e) =>
                changePengurus(role, "image", e.target.value)
              }
              className="w-full p-2 border"
              placeholder="Foto URL"
            />
          </div>
        );
      })}

      {/* 🔥 ADVISOR */}
      <h2 className="font-bold mt-5">Advisor</h2>

      {form.pengurus.advisor.map((adv, i) => (
        <div key={i} className="border p-3 mb-3">

          <img
            src={safeImage(adv?.image)}
            className="w-20 h-20 mb-2 object-cover"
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
            className="w-full p-2 border"
            placeholder="Foto URL"
          />
        </div>
      ))}

      <button
        onClick={addAdvisor}
        className="bg-green-500 text-white p-2"
      >
        Tambah Advisor
      </button>

      <button
        onClick={save}
        className="bg-blue-600 text-white p-3 w-full mt-5"
      >
        Simpan
      </button>
    </div>
  );
}