import React, { useState, useEffect } from "react";
import { FiEdit, FiTrash2, FiPlus, FiEye } from "react-icons/fi";

const API_BASE_URL = "https://api-ddc.bizpro.my.id";

interface BestTreatment {
  id: number;
  section_title: string;
  section_desc: string;
  name: string;
  image: string;
}

export default function BestTreatmentsPage() {
  const [treatments, setTreatments] = useState<BestTreatment[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);
  const [notif, setNotif] = useState<string | null>(null);

  const [selectedTreatment, setSelectedTreatment] = useState<BestTreatment | null>(null);

  const [formData, setFormData] = useState({
    section_title: "",
    section_desc: "",
    name: "",
    image: "",
  });

  useEffect(() => {
    fetchData();
  }, []);

  // Auto hide notif
  useEffect(() => {
    if (notif) {
      const timer = setTimeout(() => setNotif(null), 3000); // 3 detik
      return () => clearTimeout(timer);
    }
  }, [notif]);

  const fetchData = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/home_best_treatments/`);
      const json = await res.json();
      setTreatments(json.data || []);
    } catch (err) {
      console.error("Fetch error:", err);
      setNotif("❌ Gagal memuat data");
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const url = isEdit
        ? `${API_BASE_URL}/api/home_best_treatments/${editId}`
        : `${API_BASE_URL}/api/home_best_treatments/`;

      const res = await fetch(url, {
        method: isEdit ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) throw new Error("Gagal simpan data");

      setNotif(isEdit ? "✅ Berhasil update data!" : "✅ Berhasil tambah data!");
      setIsModalOpen(false);
      setFormData({
        section_title: "",
        section_desc: "",
        name: "",
        image: "",
      });
      setIsEdit(false);
      setEditId(null);
      fetchData();
    } catch (err) {
      console.error("Save error:", err);
      setNotif("❌ Gagal simpan data");
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("Yakin ingin menghapus treatment ini?")) return;
    try {
      const res = await fetch(`${API_BASE_URL}/api/home_best_treatments/${id}`, {
        method: "DELETE",
        headers: { Accept: "application/json" },
      });

      if (!res.ok) throw new Error("Gagal hapus data");
      setNotif("✅ Berhasil hapus data!");
      fetchData();
    } catch (err) {
      console.error("Delete error:", err);
      setNotif("❌ Gagal hapus data");
    }
  };

  const openEditModal = (t: BestTreatment) => {
    setFormData({
      section_title: t.section_title,
      section_desc: t.section_desc,
      name: t.name,
      image: t.image,
    });
    setEditId(t.id);
    setIsEdit(true);
    setIsModalOpen(true);
  };

  const openViewModal = (t: BestTreatment) => {
    setSelectedTreatment(t);
    setIsViewModalOpen(true);
  };

  return (
    <div className="p-6 bg-gray-100 dark:bg-gray-900 min-h-screen transition-colors">
      {/* Header */}
      <div className="flex justify-between items-center mb-3 bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 dark:text-white">
            Manajemen Best Treatments
          </h1>
          <p className="text-gray-500 dark:text-gray-300 text-sm">
            Kelola treatment terbaik yang ditampilkan di beranda.
          </p>
        </div>
        <button
          onClick={() => {
            setIsEdit(false);
            setFormData({
              section_title: "",
              section_desc: "",
              name: "",
              image: "",
            });
            setIsModalOpen(true);
          }}
          className="bg-[#BE8E94] hover:bg-[#a06f76] text-white px-4 py-2 rounded-full text-sm shadow flex items-center gap-2"
        >
          <FiPlus /> Tambah Treatment
        </button>
      </div>

      {/* Notifikasi */}
 {notif && (
  <div
    className={`mb-4 px-4 py-2 rounded text-sm shadow transition-opacity duration-500
      ${notif.startsWith("✅") 
        ? "bg-green-100 text-green-800 dark:bg-green-700 dark:text-green-100" 
        : "bg-red-100 text-red-800 dark:bg-red-700 dark:text-red-100"
      }`}
  >
    {notif}
  </div>
)}

      {/* Card Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {treatments.map((t) => (
          <div
            key={t.id}
            className="bg-white dark:bg-gray-800 rounded-xl shadow hover:shadow-lg overflow-hidden transition"
          >
            {t.image && (
              <img
                src={t.image}
                alt={t.name}
                className="w-full h-40 object-cover"
              />
            )}
            <div className="p-4">
              <h3 className="text-md font-bold text-gray-800 dark:text-gray-100">
                {t.name}
              </h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm mb-3 line-clamp-2">
                {t.section_desc}
              </p>
              <div className="flex gap-2">
                <button
                  onClick={() => openViewModal(t)}
                  className="p-2 bg-gray-500 hover:bg-gray-600 text-white rounded-lg"
                  title="Lihat"
                >
                  <FiEye />
                </button>
                <button
                  onClick={() => openEditModal(t)}
                  className="p-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg"
                  title="Edit"
                >
                  <FiEdit />
                </button>
                <button
                  onClick={() => handleDelete(t.id)}
                  className="p-2 bg-red-500 hover:bg-red-600 text-white rounded-lg"
                  title="Hapus"
                >
                  <FiTrash2 />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal Tambah/Edit */}
      {isModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 w-full max-w-lg">
            <h2 className="text-lg font-bold mb-4 text-gray-800 dark:text-white">
              {isEdit ? "Edit Treatment" : "Tambah Treatment Baru"}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                type="text"
                name="section_title"
                placeholder="Section Title"
                value={formData.section_title}
                onChange={handleChange}
                className="w-full px-3 py-2 border rounded-md dark:bg-gray-700 dark:text-white"
              />
              <textarea
                name="section_desc"
                placeholder="Section Desc"
                value={formData.section_desc}
                onChange={handleChange}
                className="w-full px-3 py-2 border rounded-md dark:bg-gray-700 dark:text-white"
              />
              <input
                type="text"
                name="name"
                placeholder="Nama Treatment"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-3 py-2 border rounded-md dark:bg-gray-700 dark:text-white"
              />
              <input
                type="text"
                name="image"
                placeholder="Image URL"
                value={formData.image}
                onChange={handleChange}
                className="w-full px-3 py-2 border rounded-md dark:bg-gray-700 dark:text-white"
              />
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-md border dark:border-gray-600 text-gray-600 dark:text-gray-300"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-md bg-[#BE8E94] hover:bg-[#a06f76] text-white"
                >
                  {isEdit ? "Update" : "Simpan"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal View */}
      {isViewModalOpen && selectedTreatment && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 w-full max-w-lg">
            <h2 className="text-lg font-bold mb-4 text-gray-800 dark:text-white">
              Detail Treatment
            </h2>
            {selectedTreatment.image && (
              <img
                src={selectedTreatment.image}
                alt={selectedTreatment.name}
                className="w-full h-48 object-cover rounded-md mb-4"
              />
            )}
            <p className="text-sm text-gray-600 dark:text-gray-300">
              <strong>Judul Section:</strong> {selectedTreatment.section_title}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              <strong>Deskripsi:</strong> {selectedTreatment.section_desc}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              <strong>Nama Treatment:</strong> {selectedTreatment.name}
            </p>
            <div className="flex justify-end pt-4">
              <button
                onClick={() => setIsViewModalOpen(false)}
                className="px-4 py-2 rounded-md bg-gray-500 hover:bg-gray-600 text-white"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
