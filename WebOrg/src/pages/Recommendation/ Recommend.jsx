import { useState } from "react";
import axios from "axios";

export default function Recommend() {
  const [interest, setInterest] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRecommend = async () => {
    if (!interest) {
      alert("Isi minat dulu!");
      return;
    }

    try {
      setLoading(true);

      const res = await axios.post(
        "http://localhost:5001/api/organizations/recommend",
        {
          interest: interest,
        },
      );

      console.log("AI RESULT:", res.data);

      setResult(res.data.result); // 🔥 ini penting
    } catch (err) {
      console.error(err);
      alert("Gagal ambil rekomendasi!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center bg-cover bg-center"
      style={{ backgroundImage: "url('/uk.jpg')" }}
    >
      <div className="bg-black/60 backdrop-blur-lg p-10 rounded-2xl w-full max-w-xl text-white">
        <h1 className="text-3xl font-bold mb-6 text-center">
          🤖 Rekomendasi Organisasi
        </h1>

        <input
          type="text"
          placeholder="Contoh: teknologi, desain, olahraga"
          value={interest}
          onChange={(e) => setInterest(e.target.value)}
          className="w-full p-3 rounded-lg text-black mb-4"
        />

        <button
          onClick={handleRecommend}
          className="w-full py-3 bg-blue-600 rounded-lg hover:bg-blue-700"
        >
          {loading ? "Loading..." : "Cari"}
        </button>

        {/* 🔥 HASIL AI */}
        {result && (
          <div className="mt-6 bg-white/10 p-4 rounded-lg whitespace-pre-line">
            {result}
          </div>
        )}
      </div>
    </div>
  );
}
