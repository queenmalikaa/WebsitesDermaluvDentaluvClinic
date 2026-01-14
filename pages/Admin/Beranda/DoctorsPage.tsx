import React, { useEffect, useState } from "react";

const API_BASE = "https://api-ddc.bizpro.my.id/api/home_doctors";
const API = API_BASE;

type Doctor = {
  id: number;
  section_title?: string;
  section_desc?: string;
  name: string;
  title_prefix?: string;
  specialization?: string;
  image?: string;
};

export default function AdminHomeDoctors() {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [notif, setNotif] = useState<{ type: "success" | "error"; msg: string } | null>(null);
  const [modalType, setModalType] = useState<null | "add" | "edit" | "view">(null);
  const [active, setActive] = useState<Doctor | null>(null);
  const [form, setForm] = useState({
    section_title: "",
    section_desc: "",
    name: "",
    title_prefix: "",
    specialization: "",
    image: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // === FETCH LIST ===
  useEffect(() => {
    fetchList();
  }, []);

  const fetchList = async () => {
    try {
      const res = await fetch(`${API}/`);
      const json = await res.json();
      if (json.success && Array.isArray(json.data)) {
        setDoctors(json.data);
      } else {
        setDoctors([]);
      }
    } catch (err) {
      showNotif("error", "Gagal memuat data dokter.");
    } finally {
      setLoading(false);
    }
  };

  // === NOTIF ===
  const showNotif = (type: "success" | "error", msg: string, ms = 3000) => {
    setNotif({ type, msg });
    // gunakan clearTimeout biar ga tabrakan
    const t = setTimeout(() => setNotif(null), ms);
    return () => clearTimeout(t);
  };

  // === MODAL HANDLERS ===
  const openAdd = () => {
    setForm({
      section_title: doctors[0]?.section_title || "",
      section_desc: doctors[0]?.section_desc || "",
      name: "",
      title_prefix: "dr.",
      specialization: "",
      image: "",
    });
    setModalType("add");
    setActive(null);
  };

  const openEdit = (doc: Doctor) => {
    setForm({
      section_title: doc.section_title || "",
      section_desc: doc.section_desc || "",
      name: doc.name || "",
      title_prefix: doc.title_prefix || "dr.",
      specialization: doc.specialization || "",
      image: doc.image || "",
    });
    setActive(doc);
    setModalType("edit");
  };

  const openView = (doc: Doctor) => {
    setActive(doc);
    setModalType("view");
  };

  const closeModal = () => {
    setModalType(null);
    setActive(null);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  // === CREATE (stabil, menunggu backend selesai) ===
  const submitCreate = async () => {
    if (!form.name.trim()) {
      showNotif("error", "Nama dokter wajib diisi.");
      return;
    }
    setIsSubmitting(true);
    try {
      const res = await fetch(`${API}/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const json = await res.json().catch(() => ({}));

      if (!res.ok || json.success === false) {
        throw new Error(json.message || "Gagal menambahkan dokter.");
      }

      // tampilkan notif langsung
      showNotif("success", "Dokter berhasil ditambahkan.");

      // beri delay kecil agar backend sempat commit data
      await new Promise(r => setTimeout(r, 800));

      await fetchList(); // reload data
      closeModal();      // tutup modal
    } catch (err: any) {
      showNotif("error", err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  // === UPDATE ===
  const submitUpdate = async () => {
    if (!active) return;
    setIsSubmitting(true);
    try {
      const res = await fetch(`${API}/update/${active.id}/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const json = await res.json().catch(() => ({}));

      if (!res.ok || json.success === false) {
        throw new Error(json.message || "Gagal memperbarui dokter.");
      }

      showNotif("success", "Perubahan berhasil disimpan.");
      await new Promise(r => setTimeout(r, 500));
      await fetchList();
      closeModal();
    } catch (err: any) {
      showNotif("error", err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  // === DELETE ===
  const submitDelete = async (id: number) => {
    if (!confirm("Yakin ingin menghapus dokter ini?")) return;
    try {
      const res = await fetch(`${API}/${id}/`, { method: "DELETE" });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.message || "Gagal menghapus dokter.");
      showNotif("success", "Dokter berhasil dihapus.");
      await new Promise(r => setTimeout(r, 400));
      fetchList();
    } catch (err: any) {
      showNotif("error", err.message);
    }
  };

  // === UI ===
  return (
    <div className="p-8 bg-gray-50 dark:bg-slate-900 min-h-screen">
      {/* Header */}
      <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm mb-8 border border-gray-200 dark:border-slate-700 flex justify-between items-center">
        <div>
          <h1 className="text-2xl md:text-3xl text-brand-dark dark:text-slate-100 font-bold font-serif">
            Manajemen Tim Dokter
          </h1>
          <p className="text-gray-500 dark:text-slate-400 mt-1">Kelola profil dokter di halaman beranda.</p>
        </div>
        <button
          onClick={openAdd}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#c08c8c] text-white text-sm font-semibold rounded-full hover:bg-opacity-90 transition-all duration-300 shadow-sm hover:shadow-md"
        >
          + Tambah Dokter
        </button>
      </div>

      {/* Notifikasi */}
      {notif && (
        <div
          className={`mb-6 p-3 rounded-lg text-sm ${
            notif.type === "success"
              ? "bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300"
              : "bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300"
          }`}
        >
          {notif.msg}
        </div>
      )}

      {/* Grid Card */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {loading ? (
          Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="bg-white dark:bg-slate-800 rounded-xl shadow p-4 border border-gray-200 dark:border-slate-700 animate-pulse"></div>
          ))
        ) : doctors.length === 0 ? (
          <div className="col-span-full text-center py-10 bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700">
            Belum ada dokter.
          </div>
        ) : (
          doctors.map(doc => (
            <div
              key={doc.id}
              className="bg-white dark:bg-slate-800 rounded-xl shadow p-4 border border-gray-200 dark:border-slate-700"
            >
              <div className="h-48 mb-3">
                <img
                  src={doc.image || "https://via.placeholder.com/300x400?text=No+Image"}
                  alt={doc.name}
                  className="w-full h-full object-contain bg-white dark:bg-slate-700 rounded"
                />
              </div>
              <h2 className="text-sm font-semibold text-gray-800 dark:text-white">
                {doc.title_prefix || ""} {doc.name}
              </h2>
              <p className="text-xs text-gray-500 dark:text-gray-300">{doc.specialization}</p>
              <p className="text-xs text-gray-400 dark:text-gray-400 mt-2">{doc.section_title}</p>
              <div className="flex gap-2 mt-4">
                <button onClick={() => openView(doc)} className="px-3 py-1 bg-gray-100 dark:bg-slate-700 rounded text-xs">👁</button>
                <button onClick={() => openEdit(doc)} className="px-3 py-1 bg-blue-100 dark:bg-blue-900/50 rounded text-xs">✏️</button>
                <button onClick={() => submitDelete(doc.id)} className="px-3 py-1 bg-red-100 dark:bg-red-900/50 rounded text-xs">🗑️</button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Modal */}
      {modalType && (
        <Modal
          onClose={closeModal}
          title={
            modalType === "add"
              ? "Tambah Dokter"
              : modalType === "edit"
              ? "Edit Dokter"
              : "Detail Dokter"
          }
        >
          {modalType === "view" && active && (
            <div>
              <img
                src={active.image || "https://via.placeholder.com/300x400?text=No+Image"}
                alt={active.name}
                className="w-full h-60 object-contain rounded mb-4 bg-slate-50 dark:bg-slate-700 p-2"
              />
              <p className="text-sm font-semibold">
                {active.title_prefix} {active.name}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-300">{active.specialization}</p>
              <p className="mt-3 text-xs text-gray-400">{active.section_title}</p>
              <p className="mt-2 text-xs text-gray-400">{active.section_desc}</p>
              <div className="mt-4 text-right">
                <button onClick={closeModal} className="px-4 py-2 bg-gray-100 dark:bg-slate-700 rounded">
                  Tutup
                </button>
              </div>
            </div>
          )}

          {(modalType === "add" || modalType === "edit") && (
            <DoctorForm
              form={form}
              setForm={setForm}
              onSubmit={modalType === "add" ? submitCreate : submitUpdate}
              isSubmitting={isSubmitting}
              onCancel={closeModal}
              submitLabel={modalType === "add" ? "Tambah Dokter" : "Simpan Perubahan"}
            />
          )}
        </Modal>
      )}
    </div>
  );
}

/* --- Modal --- */
function Modal({ children, onClose, title }: { children: React.ReactNode; onClose: () => void; title?: string }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div
        className="bg-white dark:bg-slate-800 rounded-lg shadow-xl w-full max-w-2xl"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex justify-between items-center p-4 border-b dark:border-slate-700">
          <h3 className="text-lg font-semibold dark:text-slate-100">{title}</h3>
          <button onClick={onClose} className="px-3 py-1 bg-gray-100 dark:bg-slate-700 rounded">✕</button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}

/* --- Form --- */
function DoctorForm({ form, setForm, onSubmit, isSubmitting, onCancel, submitLabel }: any) {
  const change = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  return (
    <form
      onSubmit={e => {
        e.preventDefault();
        onSubmit();
      }}
      className="space-y-4"
    >
      <div>
        <label className="block text-sm text-gray-600 dark:text-gray-300">Section Title</label>
        <input name="section_title" value={form.section_title} onChange={change} className="mt-1 block w-full rounded-md border-gray-300 dark:border-slate-600 dark:bg-slate-700 p-2" />
      </div>
      <div>
        <label className="block text-sm text-gray-600 dark:text-gray-300">Section Description</label>
        <textarea name="section_desc" value={form.section_desc} onChange={change} rows={3} className="mt-1 block w-full rounded-md border-gray-300 dark:border-slate-600 dark:bg-slate-700 p-2" />
      </div>
      <div>
        <label className="block text-sm text-gray-600 dark:text-gray-300">Name</label>
        <input name="name" value={form.name} onChange={change} required className="mt-1 block w-full rounded-md border-gray-300 dark:border-slate-600 dark:bg-slate-700 p-2" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div>
          <label className="block text-sm text-gray-600 dark:text-gray-300">Title Prefix</label>
          <input name="title_prefix" value={form.title_prefix} onChange={change} className="mt-1 block w-full rounded-md border-gray-300 dark:border-slate-600 dark:bg-slate-700 p-2" />
        </div>
        <div>
          <label className="block text-sm text-gray-600 dark:text-gray-300">Specialization</label>
          <input name="specialization" value={form.specialization} onChange={change} className="mt-1 block w-full rounded-md border-gray-300 dark:border-slate-600 dark:bg-slate-700 p-2" />
        </div>
      </div>
      <div>
        <label className="block text-sm text-gray-600 dark:text-gray-300">Image URL</label>
        <input name="image" value={form.image} onChange={change} placeholder="https://..." className="mt-1 block w-full rounded-md border-gray-300 dark:border-slate-600 dark:bg-slate-700 p-2" />
      </div>
      <div className="flex justify-between items-center pt-4 border-t dark:border-slate-700">
        <button type="button" onClick={onCancel} className="px-4 py-2 rounded-md border dark:border-slate-600">
          Batal
        </button>
        <button type="submit" disabled={isSubmitting} className="px-6 py-2 bg-[#c08c8c] text-white rounded-full">
          {isSubmitting ? "Menyimpan..." : submitLabel}
        </button>
      </div>
    </form>
  );
}
