import React, { useState, useEffect } from "react";
import { FiEdit, FiTrash2, FiPlus, FiEye } from "react-icons/fi";

const API_BASE_URL = "https://api-ddc.bizpro.my.id";

interface PopularTreatment {
  id: number;
  section_title: string;
  section_desc: string;
  name: string;
  description: string;
  image: string;
  button_text: string;
  button_link: string;
}

export default function PopularTreatmentsPage() {
  const [treatments, setTreatments] = useState<PopularTreatment[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [isView, setIsView] = useState(false);
  const [viewData, setViewData] = useState<PopularTreatment | null>(null);
  const [editId, setEditId] = useState<number | null>(null);
  const [notif, setNotif] = useState("");
  const [formData, setFormData] = useState({
    section_title: "",
    section_desc: "",
    name: "",
    description: "",
    image: "",
    button_text: "",
    button_link: "",
  });

  // Ambil data awal
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/home_popular_treatments/`);
      const json = await res.json();
      setTreatments(json.data || []);
    } catch (err) {
      console.error("Fetch error:", err);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const showNotif = (msg: string) => {
    setNotif(msg);
    setTimeout(() => setNotif(""), 3000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const url = isEdit
        ? `${API_BASE_URL}/api/home_popular_treatments/${editId}`
        : `${API_BASE_URL}/api/home_popular_treatments/`;

      const res = await fetch(url, {
        method: isEdit ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) throw new Error("Gagal simpan data");

      if (isEdit) {
        setTreatments((prev) =>
          prev.map((t) => (t.id === editId ? { ...t, ...formData } : t))
        );
        showNotif("✅ Berhasil update treatment!");
      } else {
        const result = await res.json();
        setTreatments((prev) => [...prev, { id: result.data.id, ...formData }]);
        showNotif("✅ Berhasil tambah treatment!");
      }

      setIsModalOpen(false);
      setFormData({
        section_title: "",
        section_desc: "",
        name: "",
        description: "",
        image: "",
        button_text: "",
        button_link: "",
      });
      setIsEdit(false);
      setEditId(null);
    } catch (err) {
      console.error("Save error:", err);
      showNotif("❌ Gagal simpan data");
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("Yakin ingin menghapus treatment ini?")) return;
    try {
      const res = await fetch(`${API_BASE_URL}/api/home_popular_treatments/${id}`, {
        method: "DELETE",
        headers: { Accept: "application/json" },
      });

      if (!res.ok) throw new Error("Gagal hapus data");

      setTreatments((prev) => prev.filter((t) => t.id !== id));
      showNotif("🗑️ Berhasil hapus treatment!");
    } catch (err) {
      console.error("Delete error:", err);
      showNotif("❌ Gagal hapus data");
    }
  };

  const openEditModal = (t: PopularTreatment) => {
    setFormData({
      section_title: t.section_title,
      section_desc: t.section_desc,
      name: t.name,
      description: t.description,
      image: t.image,
      button_text: t.button_text,
      button_link: t.button_link,
    });
    setEditId(t.id);
    setIsEdit(true);
    setIsModalOpen(true);
  };

  const openViewModal = (t: PopularTreatment) => {
    setViewData(t);
    setIsView(true);
  };

  return (
    <div className="p-6 bg-gray-100 dark:bg-gray-900 min-h-screen transition-colors">
      {/* Header */}
      <div className="flex justify-between items-center mb-3 bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 dark:text-white">
            Manajemen Popular Treatments
          </h1>
          <p className="text-gray-500 dark:text-gray-300 text-sm">
            Kelola treatment populer yang ditampilkan di beranda.
          </p>
        </div>
        <button
          onClick={() => {
            setIsEdit(false);
            setFormData({
              section_title: "",
              section_desc: "",
              name: "",
              description: "",
              image: "",
              button_text: "",
              button_link: "",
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
          className={`mb-6 p-3 rounded-lg font-medium shadow transition 
            ${notif.startsWith("✅") || notif.startsWith("🗑️")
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
              <img src={t.image} alt={t.name} className="w-full h-40 object-cover" />
            )}
            <div className="p-4">
              <h3 className="text-md font-bold text-gray-800 dark:text-gray-100">
                {t.name}
              </h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm mb-3 line-clamp-2">
                {t.description}
              </p>
              <div className="flex gap-2">
                <button
                  onClick={() => openViewModal(t)}
                  className="p-2 bg-gray-500 hover:bg-gray-600 text-white rounded-lg"
                  title="View"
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
              <input type="text" name="section_title" placeholder="Section Title"
                value={formData.section_title} onChange={handleChange}
                className="w-full px-3 py-2 border rounded-md dark:bg-gray-700 dark:text-white"/>
              <textarea name="section_desc" placeholder="Section Desc"
                value={formData.section_desc} onChange={handleChange}
                className="w-full px-3 py-2 border rounded-md dark:bg-gray-700 dark:text-white"/>
              <input type="text" name="name" placeholder="Nama Treatment"
                value={formData.name} onChange={handleChange}
                className="w-full px-3 py-2 border rounded-md dark:bg-gray-700 dark:text-white"/>
              <textarea name="description" placeholder="Deskripsi"
                value={formData.description} onChange={handleChange}
                className="w-full px-3 py-2 border rounded-md dark:bg-gray-700 dark:text-white"/>
              <input type="text" name="image" placeholder="Image URL"
                value={formData.image} onChange={handleChange}
                className="w-full px-3 py-2 border rounded-md dark:bg-gray-700 dark:text-white"/>
              <input type="text" name="button_text" placeholder="Button Text"
                value={formData.button_text} onChange={handleChange}
                className="w-full px-3 py-2 border rounded-md dark:bg-gray-700 dark:text-white"/>
              <input type="text" name="button_link" placeholder="Button Link"
                value={formData.button_link} onChange={handleChange}
                className="w-full px-3 py-2 border rounded-md dark:bg-gray-700 dark:text-white"/>
              <div className="flex justify-end gap-3 pt-2">
                <button type="button" onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-md border dark:border-gray-600 text-gray-600 dark:text-gray-300">
                  Batal
                </button>
                <button type="submit"
                  className="px-4 py-2 rounded-md bg-[#BE8E94] hover:bg-[#a06f76] text-white">
                  {isEdit ? "Update" : "Simpan"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal View */}
      {isView && viewData && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 w-full max-w-lg">
            <h2 className="text-lg font-bold mb-4 text-gray-800 dark:text-white">
              Detail Treatment
            </h2>
            {viewData.image && (
              <img src={viewData.image} alt={viewData.name}
                   className="w-full h-48 object-cover rounded mb-3"/>
            )}
            <p className="text-gray-800 dark:text-gray-200 font-bold">{viewData.name}</p>
            <p className="text-gray-600 dark:text-gray-300 text-sm mb-2">
              {viewData.description}
            </p>
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              Section: {viewData.section_title} - {viewData.section_desc}
            </p>
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              Button: {viewData.button_text} ({viewData.button_link})
            </p>
            <div className="flex justify-end mt-4">
              <button
                onClick={() => setIsView(false)}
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
