import React, { useEffect, useState } from "react";

interface ClinicLocation {
  id: number;
  section_title: string;
  section_desc: string;
  branch_name: string;
  address: string;
  phone: string;
  map_link: string;
  map_embed: string;
}

const API_BASE_URL = "https://api-ddc.bizpro.my.id/api/home_clinic_locations";

export default function HomeClinicLocationsPage() {
  const [locations, setLocations] = useState<ClinicLocation[]>([]);
  const [form, setForm] = useState<Omit<ClinicLocation, "id">>({
    section_title: "",
    section_desc: "",
    branch_name: "",
    address: "",
    phone: "",
    map_link: "",
    map_embed: "",
  });
  const [editingId, setEditingId] = useState<number | null>(null);
  const [notif, setNotif] = useState<{ type: "success" | "error"; msg: string } | null>(null);

  // --- Fetch Data ---
  const fetchData = async () => {
    try {
      const res = await fetch(API_BASE_URL);
      const data = await res.json();
      setLocations(data.data || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // --- Handle Input ---
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // --- Save (Create / Update) ---
  const handleSave = async () => {
    try {
      const method = editingId ? "PUT" : "POST";
      const url = editingId ? `${API_BASE_URL}/${editingId}` : API_BASE_URL;

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error("Gagal menyimpan data");

      setNotif({ type: "success", msg: "✅ Perubahan berhasil disimpan!" });
      setForm({
        section_title: "",
        section_desc: "",
        branch_name: "",
        address: "",
        phone: "",
        map_link: "",
        map_embed: "",
      });
      setEditingId(null);
      fetchData();

      setTimeout(() => setNotif(null), 3000);
    } catch (err) {
      setNotif({ type: "error", msg: "❌ Terjadi kesalahan!" });
      setTimeout(() => setNotif(null), 3000);
    }
  };

  // --- Edit ---
  const handleEdit = (loc: ClinicLocation) => {
    setForm({
      section_title: loc.section_title,
      section_desc: loc.section_desc,
      branch_name: loc.branch_name,
      address: loc.address,
      phone: loc.phone,
      map_link: loc.map_link,
      map_embed: loc.map_embed,
    });
    setEditingId(loc.id);
  };

  // --- Delete ---
  const handleDelete = async (id: number) => {
    if (!confirm("Yakin ingin hapus data ini?")) return;
    try {
      await fetch(`${API_BASE_URL}/${id}`, { method: "DELETE" });
      fetchData();
      setNotif({ type: "success", msg: "✅ Data berhasil dihapus!" });
      setTimeout(() => setNotif(null), 3000);
    } catch (err) {
      setNotif({ type: "error", msg: "❌ Gagal menghapus data!" });
    }
  };

  return (
    <div className="p-8 bg-gray-50 dark:bg-gray-900 min-h-screen transition-colors duration-300">
      <h1 className="text-3xl font-semibold text-gray-700 dark:text-gray-100 mb-6">
        Home Clinic Locations
      </h1>

      {/* Notif */}
      {notif && (
        <div
          className={`mb-4 p-3 rounded-lg font-medium shadow-sm transition-colors ${
            notif.type === "success"
              ? "bg-green-200 text-green-800 dark:bg-green-700 dark:text-green-100"
              : "bg-red-200 text-red-800 dark:bg-red-700 dark:text-red-100"
          }`}
        >
          {notif.msg}
        </div>
      )}

      {/* Form */}
      <div className="space-y-4 mb-8 bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md transition-colors">
        <input
          type="text"
          name="section_title"
          value={form.section_title}
          onChange={handleChange}
          placeholder="Section Title"
          className="w-full p-3 border rounded-lg bg-gray-50 dark:bg-gray-700 dark:text-white dark:border-gray-600"
        />
        <textarea
          name="section_desc"
          value={form.section_desc}
          onChange={handleChange}
          placeholder="Section Description"
          className="w-full p-3 border rounded-lg bg-gray-50 dark:bg-gray-700 dark:text-white dark:border-gray-600"
        />
        <input
          type="text"
          name="branch_name"
          value={form.branch_name}
          onChange={handleChange}
          placeholder="Branch Name"
          className="w-full p-3 border rounded-lg bg-gray-50 dark:bg-gray-700 dark:text-white dark:border-gray-600"
        />
        <input
          type="text"
          name="address"
          value={form.address}
          onChange={handleChange}
          placeholder="Address"
          className="w-full p-3 border rounded-lg bg-gray-50 dark:bg-gray-700 dark:text-white dark:border-gray-600"
        />
        <input
          type="text"
          name="phone"
          value={form.phone}
          onChange={handleChange}
          placeholder="Phone"
          className="w-full p-3 border rounded-lg bg-gray-50 dark:bg-gray-700 dark:text-white dark:border-gray-600"
        />
        <input
          type="text"
          name="map_link"
          value={form.map_link}
          onChange={handleChange}
          placeholder="Map Link"
          className="w-full p-3 border rounded-lg bg-gray-50 dark:bg-gray-700 dark:text-white dark:border-gray-600"
        />
        <input
          type="text"
          name="map_embed"
          value={form.map_embed}
          onChange={handleChange}
          placeholder="Map Embed"
          className="w-full p-3 border rounded-lg bg-gray-50 dark:bg-gray-700 dark:text-white dark:border-gray-600"
        />

        <button
          onClick={handleSave}
          className="px-6 py-3 rounded-full text-white font-medium transition-all bg-[#B37BA4] hover:bg-[#A66C8F] shadow-md"
        >
          {editingId ? "💾 Update Data" : "💾 Simpan Perubahan"}
        </button>
      </div>

      {/* Tabel Data */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse border border-gray-200 dark:border-gray-700 shadow-md rounded-lg overflow-hidden">
          <thead className="bg-gray-100 dark:bg-gray-700">
            <tr>
              <th className="border p-2 dark:border-gray-600 text-gray-700 dark:text-gray-100">Branch</th>
              <th className="border p-2 dark:border-gray-600 text-gray-700 dark:text-gray-100">Address</th>
              <th className="border p-2 dark:border-gray-600 text-gray-700 dark:text-gray-100">Phone</th>
              <th className="border p-2 dark:border-gray-600 text-gray-700 dark:text-gray-100">Map Link</th>
              <th className="border p-2 dark:border-gray-600 text-gray-700 dark:text-gray-100">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white dark:bg-gray-800 transition-colors">
            {locations.map((loc) => (
              <tr key={loc.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                <td className="border p-2 dark:border-gray-700 text-gray-700 dark:text-gray-100">{loc.branch_name}</td>
                <td className="border p-2 dark:border-gray-700 text-gray-700 dark:text-gray-100">{loc.address}</td>
                <td className="border p-2 dark:border-gray-700 text-gray-700 dark:text-gray-100">{loc.phone}</td>
                <td className="border p-2 dark:border-gray-700">
                  <a
                    href={loc.map_link}
                    target="_blank"
                    className="text-blue-500 dark:text-blue-400 underline"
                  >
                    View Map
                  </a>
                </td>
                <td className="border p-2 dark:border-gray-700 flex gap-2">
                  <button
                    onClick={() => handleEdit(loc)}
                    className="px-3 py-1 bg-yellow-400 text-white rounded-md hover:bg-yellow-500"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(loc.id)}
                    className="px-3 py-1 bg-red-500 text-white rounded-md hover:bg-red-600"
                  >
                    Hapus
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
