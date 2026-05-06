import axios from "axios";

const BASE_URL = "http://localhost:5001/api";
const ORG_URL = `${BASE_URL}/organizations`;
const PENDAFTARAN_URL = `${BASE_URL}/pendaftaran`;

const getToken = () => localStorage.getItem("token");

const authHeader = () => {
  const token = getToken();
  return {
    headers: {
      "Content-Type": "application/json",
      Authorization: token ? `Bearer ${token}` : "",
    },
  };
};

const handleAuthError = (err) => {
  // Hanya logout otomatis jika statusnya 401 (Unauthorized/Token Expired)
  if (err.response?.status === 401) {
    alert("Sesi habis, silakan login ulang!");
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    window.location.href = "/";
  }
  // Jika 403, jangan pindah halaman dulu agar error bisa ditangkap oleh UI
  else if (err.response?.status === 403) {
    console.warn("Akses ditolak: User tidak memiliki otoritas ADMIN.");
  }
};

// --- FITUR PENDAFTARAN & NOTIFIKASI ---

export const submitPendaftaran = async (data) => {
  try {
    const res = await axios.post(`${PENDAFTARAN_URL}/submit`, data);
    return res;
  } catch (err) {
    console.error("SUBMIT ERROR:", err.response?.data || err);
    throw err;
  }
};

export const getPendaftaranAll = async () => {
  try {
    // 🔥 PERBAIKAN: Menambahkan authHeader() agar token terkirim
    const res = await axios.get(`${PENDAFTARAN_URL}/all`, authHeader());
    return res;
  } catch (err) {
    console.error("GET NOTIFIKASI ERROR:", err);
    handleAuthError(err);
    throw err;
  }
};

// --- CRUD ORGANISASI ---

export const getAllOrgs = async () => {
  try {
    const res = await axios.get(ORG_URL);
    return res.data;
  } catch (err) {
    return [];
  }
};

export const getOrgById = async (id) => {
  try {
    const res = await axios.get(`${ORG_URL}/${id}`);
    return res.data;
  } catch (err) {
    return null;
  }
};

export const createOrg = async (data) => {
  try {
    const res = await axios.post(ORG_URL, data, authHeader());
    return res.data;
  } catch (err) {
    handleAuthError(err);
    return null;
  }
};

export const updateOrg = async (id, data) => {
  try {
    const res = await axios.put(`${ORG_URL}/${id}`, data, authHeader());
    return res.data;
  } catch (err) {
    handleAuthError(err);
    return null;
  }
};

export const deleteOrg = async (id) => {
  try {
    const res = await axios.delete(`${ORG_URL}/${id}`, authHeader());
    return res.data;
  } catch (err) {
    handleAuthError(err);
    return null;
  }
};
