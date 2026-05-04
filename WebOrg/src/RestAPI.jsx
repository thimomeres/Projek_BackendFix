import axios from "axios";

const API_URL = "http://localhost:5001/api/organizations";

// =======================
// AMBIL TOKEN
// =======================
const getToken = () => {
  return localStorage.getItem("token");
};

// =======================
// HEADER AUTH (GLOBAL)
// =======================
const authHeader = () => {
  const token = getToken();

  return {
    headers: {
      "Content-Type": "application/json",
      Authorization: token ? `Bearer ${token}` : "",
    },
  };
};

// =======================
// GET ALL (PUBLIC)
// =======================
export const getAllOrgs = async () => {
  try {
    const res = await axios.get(API_URL);
    return res.data;
  } catch (err) {
    console.error("Gagal mengambil semua data:", err);
    return [];
  }
};

// =======================
// GET BY ID (PUBLIC)
// =======================
export const getOrgById = async (id) => {
  try {
    const res = await axios.get(`${API_URL}/${id}`);
    return res.data;
  } catch (err) {
    console.error("Gagal mengambil data organisasi:", err);
    return null;
  }
};

// =======================
// CREATE (FIX UTAMA)
// =======================
export const createOrg = async (data) => {
  try {
    console.log("CREATE PAYLOAD:", data); // 🔥 DEBUG

    const res = await axios.post(API_URL, data, authHeader());

    return res.data;
  } catch (err) {
    console.error("CREATE ERROR:", err.response?.data || err);

    if (err.response?.status === 400) {
      alert(err.response.data);
    }

    if (err.response?.status === 401) {
      alert("Session habis, silakan login ulang!");
      localStorage.removeItem("token");
      window.location.href = "/login";
    }

    return null;
  }
};

// =======================
// UPDATE (PROTECTED)
// =======================
export const updateOrg = async (id, data) => {
  try {
    console.log("UPDATE PAYLOAD:", data); // 🔥 DEBUG

    const res = await axios.put(`${API_URL}/${id}`, data, authHeader());

    return res.data;
  } catch (err) {
    console.error("UPDATE ERROR:", err.response?.data || err);

    if (err.response?.status === 401) {
      alert("Session habis, silakan login ulang!");
      localStorage.removeItem("token");
      window.location.href = "/login";
    }

    return null;
  }
};

// =======================
// DELETE (PROTECTED)
// =======================
export const deleteOrg = async (id) => {
  try {
    const res = await axios.delete(`${API_URL}/${id}`, authHeader());
    return res.data;
  } catch (err) {
    console.error("DELETE ERROR:", err.response?.data || err);

    if (err.response?.status === 401) {
      alert("Session habis, silakan login ulang!");
      localStorage.removeItem("token");
      window.location.href = "/login";
    }

    return null;
  }
};

// =======================
// REGISTRATION (NEW)
// =======================
export const registerToOrg = async (data) => {
  try {
    console.log("REGISTRATION PAYLOAD:", data);

    const res = await axios.post("http://localhost:5001/registrations", data);

    return res.data;
  } catch (err) {
    console.error("REGISTRATION ERROR:", err.response?.data || err);

    if (err.response?.status === 400) {
      alert("Error: " + (err.response?.data?.error || "Validasi gagal"));
    }

    return null;
  }
};

// Get registrations for organization
export const getRegistrations = async (orgId) => {
  try {
    const res = await axios.get(
      `http://localhost:5001/registrations/org/${orgId}`,
    );
    return res.data;
  } catch (err) {
    console.error("GET REGISTRATIONS ERROR:", err);
    return [];
  }
};
