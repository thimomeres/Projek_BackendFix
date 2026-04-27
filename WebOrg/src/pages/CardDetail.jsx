import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getOrgById } from "../RestAPI";

export default function CardDetail() {
  const { id } = useParams();
  const [org, setOrg] = useState(null);

  useEffect(() => {
    getOrgById(id)
      .then((data) => setOrg(data))
      .catch(() => setOrg(null));
  }, [id]);

  if (!org) {
    return <p className="text-center p-5">Loading...</p>;
  }

  // 🔥 SAFE IMAGE FUNCTION
  const safeImage = (img) => {
  return typeof img === "string" && img.trim() !== ""
    ? img
    : "/no-image.png";
};

  return (
    <div className="max-w-4xl mx-auto p-8 text-white">

      {/* IMAGE */}
      <img
        src={safeImage(org.image)}
        alt={org.name}
        className="w-40 h-40 object-cover mx-auto mt-4 rounded-lg shadow-md"
      />

      {/* TITLE */}
      <h1 className="text-4xl font-bold text-center mb-4">
        {org.name}
      </h1>

      {/* DESCRIPTION */}
      <div className="text-lg text-center mb-6">
        {Array.isArray(org.description)
          ? org.description.map((d, i) => <p key={i}>{d}</p>)
          : <p>{org.description}</p>}
      </div>

      {/* PENGURUS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {Object.entries(org.pengurus || {}).map(([role, value]) => (
          <div key={role} className="bg-white text-black p-5 rounded-xl">

            <h3 className="font-bold capitalize text-indigo-600 mb-2">
              {role}
            </h3>

            {/* OBJECT */}
            {value && typeof value === "object" && !Array.isArray(value) && (
              <div className="flex gap-3 items-center">
                <img
                  src={safeImage(value.image)}
                  className="w-16 h-16 object-cover rounded"
                />
                <p>{value.nama}</p>
              </div>
            )}

            {/* ARRAY */}
            {Array.isArray(value) &&
              value.map((v, i) => (
                <div key={i} className="flex gap-3 items-center mt-2">
                  <img
                    src={safeImage(v.image)}
                    className="w-16 h-16 object-cover rounded"
                  />
                  <p>{v.nama}</p>
                </div>
              ))}

          </div>
        ))}
      </div>
    </div>
  );
}