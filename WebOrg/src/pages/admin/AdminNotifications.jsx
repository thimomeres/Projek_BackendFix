import React, { useEffect, useState } from "react";
import { getPendaftaranAll } from "../../RestAPI";
import {
  Bell,
  User,
  Calendar,
  BookOpen,
  AlertCircle,
  RefreshCw,
  Mail,
  Layers,
} from "lucide-react";

export default function AdminNotifications() {
  const [notif, setNotif] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = () => {
    setLoading(true);
    setError(null);

    getPendaftaranAll()
      .then((res) => {
        if (res && res.data && Array.isArray(res.data)) {
          setNotif(res.data);
        } else {
          setNotif([]);
        }
      })
      .catch((err) => {
        console.error("GET NOTIFIKASI ERROR:", err);
        if (err.response?.status === 403) {
          setError("Akses Ditolak: Akun Anda tidak memiliki otoritas ADMIN.");
        } else {
          setError("Gagal terhubung ke server.");
        }
      })
      .finally(() => setLoading(false));
  };

  // 🔥 DOUBLE CHECK LOGIC: Mengelompokkan data berdasarkan Nama Organisasi
  const groupedData = notif.reduce((acc, item) => {
    const category = item.organization?.namaOrganisasi || "Umum";
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(item);
    return acc;
  }, {});

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center p-20 space-y-4">
        <RefreshCw className="animate-spin text-blue-600" size={48} />
        <p className="text-blue-600 font-bold animate-pulse text-xl">
          Memuat Notifikasi...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center p-20 text-center space-y-6">
        <AlertCircle className="text-red-500" size={64} />
        <h2 className="text-2xl font-black text-gray-800">
          Waduh, Ada Masalah!
        </h2>
        <p className="text-gray-600">{error}</p>
        <button
          onClick={fetchData}
          className="px-6 py-3 bg-blue-600 text-white rounded-xl font-bold"
        >
          Coba Muat Ulang
        </button>
      </div>
    );
  }

  return (
    <div className="p-6 mt-16 max-w-6xl mx-auto min-h-screen">
      {/* HEADER SECTION */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-4">
        <div className="flex items-center gap-4">
          <div className="p-4 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl shadow-lg">
            <Bell className="text-white" size={32} />
          </div>
          <div>
            <h1 className="text-3xl font-black text-gray-800 tracking-tight">
              Notifikasi
            </h1>
            <p className="text-gray-500 font-medium">
              Manajemen Pendaftaran Anggota Baru
            </p>
          </div>
        </div>
        <div className="bg-white px-4 py-2 rounded-xl border border-gray-200 shadow-sm">
          <span className="text-sm text-gray-500 font-bold">Total: </span>
          <span className="text-sm text-blue-600 font-black">
            {notif.length} Pendaftar
          </span>
        </div>
      </div>

      {/* NOTIFICATION LIST BY CATEGORY */}
      <div className="space-y-12">
        {Object.keys(groupedData).length > 0 ? (
          Object.keys(groupedData).map((categoryName) => (
            <div key={categoryName} className="space-y-4">
              {/* Category Badge Header */}
              <div className="flex items-center gap-3 border-b-2 border-blue-100 pb-2">
                <Layers className="text-blue-600" size={24} />
                <h2 className="text-xl font-black text-green-700 uppercase tracking-wider">
                  {categoryName}
                </h2>
                <span className="bg-blue-100 text-blue-600 text-xs font-black px-2 py-1 rounded-full">
                  {groupedData[categoryName].length} Orang
                </span>
              </div>

              {/* Grid for Cards in this Category */}
              <div className="grid gap-6">
                {groupedData[categoryName].map((item) => (
                  <div
                    key={item.id}
                    className="group bg-white border border-gray-100 p-6 rounded-2xl shadow-sm hover:shadow-xl hover:border-blue-200 transition-all duration-300 relative overflow-hidden"
                  >
                    <div className="absolute top-0 right-0 bg-blue-600 text-white text-[10px] font-black px-4 py-1 rounded-bl-xl uppercase tracking-widest">
                      New Application
                    </div>

                    <div className="flex flex-col md:flex-row justify-between items-start gap-4">
                      <div className="flex-1">
                        <h3 className="text-2xl font-bold text-gray-800 flex items-center gap-3">
                          <div className="p-2 bg-gray-100 rounded-lg group-hover:bg-blue-100 transition-colors">
                            <User
                              size={20}
                              className="text-gray-600 group-hover:text-blue-600"
                            />
                          </div>
                          {item.namaLengkap}
                          <span className="text-gray-400 font-normal text-base tracking-tight">
                            ({item.nim})
                          </span>
                        </h3>
                      </div>

                      <div className="text-right">
                        <p className="text-xs text-orange-400 font-bold flex items-center justify-end gap-2 bg-gray-50 px-3 py-2 rounded-lg border border-gray-100">
                          <Calendar size={14} />
                          {item.tanggalDaftar
                            ? new Date(item.tanggalDaftar).toLocaleString(
                                "id-ID",
                                {
                                  dateStyle: "medium",
                                  timeStyle: "short",
                                },
                              )
                            : "-"}
                        </p>
                      </div>
                    </div>

                    <div className="mt-6 p-5 bg-slate-50 rounded-2xl border border-slate-100 group-hover:bg-blue-50/30 transition-colors">
                      <div className="flex items-center gap-2 mb-3 text-slate-500">
                        <BookOpen size={16} />
                        <span className="text-xs font-black uppercase tracking-wider">
                          Alasan Bergabung
                        </span>
                      </div>
                      <p className="text-orange-700 italic leading-relaxed text-sm border-l-4 border-blue-200 pl-4">
                        "
                        {item.alasanJoin || "Tidak memberikan alasan spesifik."}
                        "
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between pt-4 border-t border-gray-50">
                      <div className="text-xs text-gray-400 font-medium">
                        ID: #{item.id}
                      </div>
                      <a
                        href={`mailto:${item.email}`}
                        className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white rounded-xl font-bold text-xs hover:bg-blue-700 transition-all active:scale-95 shadow-md"
                      >
                        <Mail size={16} />
                        Balas Email: {item.email}
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))
        ) : (
          /* Empty State */
          <div className="flex flex-col items-center justify-center py-24 bg-white rounded-3xl border-2 border-dashed border-gray-100">
            <Bell size={64} className="text-gray-200 mb-4" />
            <h3 className="text-xl font-bold text-gray-400 italic">
              Belum ada pendaftaran masuk.
            </h3>
          </div>
        )}
      </div>
    </div>
  );
}
