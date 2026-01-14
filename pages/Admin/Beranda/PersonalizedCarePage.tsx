import React, { useState, useEffect } from "react";
import { FaSave, FaTrash } from "react-icons/fa";

const API_BASE = "https://api-ddc.bizpro.my.id/api/home_personalized_care";

interface PersonalizedCare {
  id: number;
  title: string;
  description: string;
  button_text: string;
  button_link: string;
}

const AdminHomePersonalizedCare: React.FC = () => {
  const [formData, setFormData] = useState<Omit<PersonalizedCare, "id">>({
    title: "",
    description: "",
    button_text: "",
    button_link: "",
  });
  const [id, setId] = useState<number | null>(null);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const fetchData = async () => {
    try {
      const res = await fetch(API_BASE + "/");
      const json = await res.json();
      if (json.success && json.data.length > 0) {
        const item = json.data[0];
        setFormData({
          title: item.title || "",
          description: item.description || "",
          button_text: item.button_text || "",
          button_link: item.button_link || "",
        });
        setId(item.id);
      }
    } catch {
      setErrorMsg("Gagal memuat data.");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id) return;

    setSuccessMsg("");
    setErrorMsg("");

    try {
      const res = await fetch(`${API_BASE}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (!res.ok) throw new Error("Update gagal");
      setSuccessMsg("✅ Perubahan berhasil disimpan!");
    } catch {
      setErrorMsg("❌ Gagal menyimpan perubahan.");
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Yakin hapus data ini?")) return;
    try {
      const res = await fetch(`${API_BASE}/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Delete gagal");
      setFormData({ title: "", description: "", button_text: "", button_link: "" });
      setSuccessMsg("✅ Data berhasil dihapus!");
    } catch {
      setErrorMsg("❌ Gagal menghapus data.");
    }
  };

  return (
    <div className="p-8 bg-gray-50 dark:bg-slate-900 min-h-screen transition-colors">
      {/* Header */}
      <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm mb-6 border border-gray-200 dark:border-slate-700 transition-colors">
        <h1 className="text-3xl font-serif font-bold text-gray-700 dark:text-gray-200">
          Personalized Care
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">
          Kelola konten banner Personalized Care di halaman beranda.
        </p>
      </div>

      {/* Notifikasi */}
      {successMsg && (
        <div className="mb-4 p-3 rounded-lg bg-green-100 dark:bg-green-800 text-green-700 dark:text-green-100 border border-green-300 dark:border-green-700 shadow-sm transition-colors">
          {successMsg}
        </div>
      )}
      {errorMsg && (
        <div className="mb-4 p-3 rounded-lg bg-red-100 dark:bg-red-800 text-red-700 dark:text-red-100 border border-red-300 dark:border-red-700 shadow-sm transition-colors">
          {errorMsg}
        </div>
      )}

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-md border border-gray-200 dark:border-slate-700 space-y-5 transition-colors"
      >
        <div>
          <label className="block text-sm font-medium text-gray-600 dark:text-gray-300">
            Title
          </label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            className="w-full border border-gray-300 dark:border-slate-600 rounded-lg p-2 mt-1 bg-gray-50 dark:bg-slate-700 text-gray-800 dark:text-white focus:ring-2 focus:ring-[#c08c8c] focus:outline-none transition-colors"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-600 dark:text-gray-300">
            Description
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            className="w-full border border-gray-300 dark:border-slate-600 rounded-lg p-2 mt-1 bg-gray-50 dark:bg-slate-700 text-gray-800 dark:text-white focus:ring-2 focus:ring-[#c08c8c] focus:outline-none transition-colors"
            rows={4}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-600 dark:text-gray-300">
              Button Text
            </label>
            <input
              type="text"
              name="button_text"
              value={formData.button_text}
              onChange={handleChange}
              className="w-full border border-gray-300 dark:border-slate-600 rounded-lg p-2 mt-1 bg-gray-50 dark:bg-slate-700 text-gray-800 dark:text-white focus:ring-2 focus:ring-[#c08c8c] focus:outline-none transition-colors"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600 dark:text-gray-300">
              Button Link
            </label>
            <input
              type="text"
              name="button_link"
              value={formData.button_link}
              onChange={handleChange}
              className="w-full border border-gray-300 dark:border-slate-600 rounded-lg p-2 mt-1 bg-gray-50 dark:bg-slate-700 text-gray-800 dark:text-white focus:ring-2 focus:ring-[#c08c8c] focus:outline-none transition-colors"
            />
          </div>
        </div>

        {/* Tombol */}
        <div className="flex justify-between mt-6">
          <button
            type="submit"
            className="px-6 py-2 flex items-center gap-2 bg-[#c08c8c] hover:bg-[#a96d6d] text-white font-medium rounded-full shadow transition-colors"
          >
            <FaSave /> Simpan Perubahan
          </button>
          <button
            type="button"
            onClick={handleDelete}
            className="px-6 py-2 flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white font-medium rounded-full shadow transition-colors"
          >
            <FaTrash /> Hapus
          </button>
        </div>
      </form>
    </div>
  );
};

export default AdminHomePersonalizedCare;
