import React, { useEffect, useState } from "react";

const API_BASE = "https://api-ddc.bizpro.my.id/api/home_products";
const API = API_BASE;

type Product = {
  id: number;
  name: string;
  image: string;
  section_title?: string;
  section_desc?: string;
  description?: string;
};

export default function AdminHomeProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [notif, setNotif] = useState<{ type: "success" | "error"; msg: string } | null>(null);
  const [modalType, setModalType] = useState<null | "add" | "edit" | "view">(null);
  const [active, setActive] = useState<Product | null>(null);
  const [form, setForm] = useState({
    section_title: "",
    section_desc: "",
    name: "",
    image: "",
    description: "",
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
        setProducts(json.data);
      } else {
        setProducts([]);
      }
    } catch (err) {
      showNotif("error", "Gagal memuat data produk.");
    } finally {
      setLoading(false);
    }
  };

  // === NOTIFIKASI ===
  const showNotif = (type: "success" | "error", msg: string, ms = 3000) => {
    setNotif({ type, msg });
    const t = setTimeout(() => setNotif(null), ms);
    return () => clearTimeout(t);
  };

  // === MODAL HANDLERS ===
  const openAdd = () => {
    setForm({ section_title: "", section_desc: "", name: "", image: "", description: "" });
    setModalType("add");
    setActive(null);
  };

  const openEdit = (prod: Product) => {
    setForm({
      section_title: prod.section_title || "",
      section_desc: prod.section_desc || "",
      name: prod.name || "",
      image: prod.image || "",
      description: prod.description || "",
    });
    setActive(prod);
    setModalType("edit");
  };

  const openView = (prod: Product) => {
    setActive(prod);
    setModalType("view");
  };

  const closeModal = () => {
    setModalType(null);
    setActive(null);
  };

  // === FORM HANDLER ===
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  // === CREATE ===
  const submitCreate = async () => {
    if (!form.name.trim()) {
      showNotif("error", "Nama produk wajib diisi.");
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
        throw new Error(json.message || "Gagal menambahkan produk.");
      }

      showNotif("success", "Produk berhasil ditambahkan.");
      await new Promise(r => setTimeout(r, 600));
      await fetchList();
      closeModal();
    } catch (err: any) {
      showNotif("error", err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  // === UPDATE === (FIX)
  const submitUpdate = async () => {
    if (!active) return;
    setIsSubmitting(true);
    try {
      const res = await fetch(`${API}/${active.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form), // includes description
      });

      const json = await res.json().catch(() => ({}));

      if (!res.ok || json.success === false) {
        throw new Error(json.message || "Gagal memperbarui produk.");
      }

      showNotif("success", "Perubahan berhasil disimpan.");
      await new Promise(r => setTimeout(r, 600));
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
    if (!confirm("Yakin ingin menghapus produk ini?")) return;
    try {
      const res = await fetch(`${API}/${id}`, { method: "DELETE" });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.message || "Gagal menghapus produk.");
      showNotif("success", "Produk berhasil dihapus.");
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
            Manajemen Produk Unggulan
          </h1>
          <p className="text-gray-500 dark:text-slate-400 mt-1">Pilih produk yang akan ditampilkan di beranda.</p>
        </div>
        <button
          onClick={openAdd}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#c08c8c] text-white text-sm font-semibold rounded-full hover:bg-opacity-90 transition-all duration-300 shadow-sm hover:shadow-md"
        >
          + Tambah Produk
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
          Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="bg-white dark:bg-slate-800 rounded-xl shadow p-4 border border-gray-200 dark:border-slate-700 animate-pulse"></div>
          ))
        ) : products.length === 0 ? (
          <div className="col-span-full text-center py-10 bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700">
            Belum ada produk.
          </div>
        ) : (
          products.map(prod => (
            <div
              key={prod.id}
              className="bg-white dark:bg-slate-800 rounded-xl shadow p-4 border border-gray-200 dark:border-slate-700"
            >
              <div className="h-40 mb-3 flex items-center justify-center">
                <img
                  src={prod.image || "https://via.placeholder.com/300x400?text=No+Image"}
                  alt={prod.name}
                  className="max-h-40 object-contain bg-white dark:bg-slate-700 rounded"
                />
              </div>
              <h2 className="text-sm font-semibold text-gray-800 dark:text-white text-center">
                {prod.name}
              </h2>
              <div className="flex gap-2 mt-4 justify-center">
                <button onClick={() => openView(prod)} className="px-3 py-1 bg-gray-100 dark:bg-slate-700 rounded text-xs">👁</button>
                <button onClick={() => openEdit(prod)} className="px-3 py-1 bg-blue-100 dark:bg-blue-900/50 rounded text-xs">✏️</button>
                <button onClick={() => submitDelete(prod.id)} className="px-3 py-1 bg-red-100 dark:bg-red-900/50 rounded text-xs">🗑️</button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Modal */}
      {modalType && (
        <Modal
          onClose={closeModal}
          title={modalType === "add" ? "Tambah Produk" : modalType === "edit" ? "Edit Produk" : "Detail Produk"}
        >
          {modalType === "view" && active && (
            <div>
              <img
                src={active.image || "https://via.placeholder.com/300x400?text=No+Image"}
                alt={active.name}
                className="w-full h-60 object-contain rounded mb-4 bg-slate-50 dark:bg-slate-700 p-2"
              />
              <p className="text-sm font-semibold">{active.name}</p>
              <p className="mt-2 text-xs text-gray-400">{active.section_title}</p>
              <p className="mt-2 text-xs text-gray-400">{active.section_desc}</p>
              <div className="mt-4 text-right">
                <button onClick={closeModal} className="px-4 py-2 bg-gray-100 dark:bg-slate-700 rounded">Tutup</button>
              </div>
            </div>
          )}

          {(modalType === "add" || modalType === "edit") && (
            <ProductForm
              form={form}
              setForm={setForm}
              onSubmit={modalType === "add" ? submitCreate : submitUpdate}
              isSubmitting={isSubmitting}
              onCancel={closeModal}
              submitLabel={modalType === "add" ? "Tambah Produk" : "Simpan Perubahan"}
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

/* --- Form Produk --- */
function ProductForm({ form, setForm, onSubmit, isSubmitting, onCancel, submitLabel }: any) {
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
        <label className="block text-sm text-gray-600 dark:text-gray-300">Nama Produk</label>
        <input name="name" value={form.name} onChange={change} required className="mt-1 block w-full rounded-md border-gray-300 dark:border-slate-600 dark:bg-slate-700 p-2" />
      </div>
      <div>
        <label className="block text-sm text-gray-600 dark:text-gray-300">Image URL</label>
        <input name="image" value={form.image} onChange={change} placeholder="https://..." className="mt-1 block w-full rounded-md border-gray-300 dark:border-slate-600 dark:bg-slate-700 p-2" />
      </div>
      <div>
        <label className="block text-sm text-gray-600 dark:text-gray-300">Section Title</label>
        <input name="section_title" value={form.section_title} onChange={change} className="mt-1 block w-full rounded-md border-gray-300 dark:border-slate-600 dark:bg-slate-700 p-2" />
      </div>
      <div>
        <label className="block text-sm text-gray-600 dark:text-gray-300">Section Description</label>
        <textarea name="section_desc" value={form.section_desc} onChange={change} rows={3} className="mt-1 block w-full rounded-md border-gray-300 dark:border-slate-600 dark:bg-slate-700 p-2" />
      </div>
      <div>
        <label className="block text-sm text-gray-600 dark:text-gray-300">Description</label>
        <textarea name="description" value={form.description} onChange={change} rows={2} className="mt-1 block w-full rounded-md border-gray-300 dark:border-slate-600 dark:bg-slate-700 p-2" />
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
