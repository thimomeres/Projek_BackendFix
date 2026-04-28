import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const nav = useNavigate();

  const [form, setForm] = useState({
    username: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  // =========================
  // HANDLE SUBMIT
  // =========================
  const handleSubmit = async () => {
    // VALIDASI
    if (!form.username || !form.password) {
      alert("Isi semua field!");
      return;
    }

    try {
      setLoading(true);

      // 🔥 FIX: HARUS ADA const res
      const res = await axios.post("http://localhost:5001/api/register", form);

      console.log("REGISTER RESPONSE:", res.data);

      if (res.data.status === "SUCCESS") {
        alert("Berhasil daftar!");
        nav("/user-login");
      } else {
        alert(res.data.message);
      }
    } catch (err) {
      console.error("REGISTER ERROR:", err);
      alert("Server error!");
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // UI
  // =========================
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-500 to-blue-500">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md">
        <h1 className="text-2xl font-bold mb-6 text-center">Register User</h1>

        <input
          placeholder="Username"
          className="border p-3 w-full mb-4 rounded"
          value={form.username}
          onChange={(e) => setForm({ ...form, username: e.target.value })}
        />

        <input
          type="password"
          placeholder="Password"
          className="border p-3 w-full mb-6 rounded"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        <button
          onClick={handleSubmit}
          disabled={loading}
          className="bg-green-600 text-white w-full py-3 rounded hover:bg-green-700 transition"
        >
          {loading ? "Loading..." : "Daftar"}
        </button>

        <p
          onClick={() => nav("/user-login")}
          className="text-center mt-4 text-blue-600 cursor-pointer hover:underline"
        >
          Sudah punya akun? Login
        </p>
      </div>
    </div>
  );
}
