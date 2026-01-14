// AboutPage.tsx
import React, { useState, useEffect, useCallback } from 'react';

// --- TYPE DEFINITIONS ---
interface ApiAboutData {
  id: number;
  title: string;
  description: string;
  image: string;
  created_at?: string;
}

// --- API CONFIG ---
const API_BASE_URL = "https://api-ddc.bizpro.my.id";
const API_ENDPOINT = `${API_BASE_URL}/api/home_about_section/`; // <-- gunakan trailing slash
const UPLOAD_ENDPOINT = `${API_BASE_URL}/api/upload`;           // endpoint upload file (multipart/form-data)

// --- ICONS ---
const SaveIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
  </svg>
);

const DeleteIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
  </svg>
);

const DEFAULT_ABOUT_DATA: ApiAboutData = {
  id: 0,
  title: "Tentang Dermaluv & Dentaluv",
  description: "Tulis deskripsi tentang klinik Anda di sini.",
  image: "",
};

const AboutPage: React.FC = () => {
  const [aboutData, setAboutData] = useState<ApiAboutData | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [notification, setNotification] = useState<{ message: string; type: "success" | "error" } | null>(null);

  // --- Fetch Data ---
  const fetchAboutData = useCallback(async () => {
    setLoading(true);
    try {
      const response = await fetch(API_ENDPOINT, { method: "GET", mode: "cors" });
      // network errors => thrown, server responses => check body
      const json = await response.json();
      if (json && json.success && Array.isArray(json.data)) {
        if (json.data.length > 0) {
          const item = json.data[0];
          setAboutData({
            id: item.id,
            title: item.title,
            description: item.description,
            image: item.image,
            created_at: item.created_at,
          });
          setImagePreview(item.image || null);
        } else {
          setAboutData(DEFAULT_ABOUT_DATA);
          setImagePreview(null);
        }
      } else {
        // if server returns non-standard structure, fallback
        console.warn("Unexpected GET /home_about_section response:", json);
        setAboutData(DEFAULT_ABOUT_DATA);
      }
    } catch (err: any) {
      console.error("Fetch About data error:", err);
      showNotification("Gagal memuat data: " + (err.message || err), "error");
      setAboutData(DEFAULT_ABOUT_DATA);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAboutData();
  }, [fetchAboutData]);

  useEffect(() => {
    if (imageFile) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(imageFile);
    } else {
      // keep imagePreview to current aboutData.image if set
      setImagePreview(aboutData?.image || null);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [imageFile]);

  // --- Notifications ---
  const showNotification = (message: string, type: "success" | "error") => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 4500);
  };

  // --- Handlers ---
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (!aboutData) return;
    setAboutData({ ...aboutData, [e.target.name]: e.target.value } as ApiAboutData);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setImageFile(e.target.files[0]);
    }
  };

  // upload file to /api/upload -> return url string
  const uploadFile = async (file: File): Promise<string> => {
    const fd = new FormData();
    fd.append("file", file);
    try {
      const res = await fetch(UPLOAD_ENDPOINT, { method: "POST", body: fd, mode: "cors" });
      const json = await res.json();
      if (!res.ok) {
        throw new Error(json?.message || `Upload failed (status ${res.status})`);
      }
      // handle variations: json.data.url or json.url or json.data
      const url = json?.data?.url || json?.url || (typeof json?.data === "string" ? json.data : null);
      if (!url) throw new Error("Upload succeeded but no URL returned");
      return url;
    } catch (err: any) {
      console.error("Upload error:", err);
      throw err;
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aboutData) return;

    setIsSubmitting(true);
    setNotification(null);

    const isCreating = aboutData.id === 0;
    const url = isCreating ? API_ENDPOINT : `${API_ENDPOINT}${aboutData.id}/`;
    const method = isCreating ? "POST" : "PUT";

    try {
      // if user selected a file, upload first
      let imageUrl = aboutData.image || "";
      if (imageFile) {
        imageUrl = await uploadFile(imageFile);
      }

      // if creating, ensure image exists (backend expects image)
      if (isCreating && (!imageUrl || imageUrl.length === 0)) {
        showNotification("Harap pilih gambar sebelum membuat section baru.", "error");
        setIsSubmitting(false);
        return;
      }

      const payload = {
        title: aboutData.title,
        description: aboutData.description,
        image: imageUrl,
      };

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        mode: "cors",
      });

      // if server returns 204 No Content (some delete/update patterns) handle accordingly
      let json: any = null;
      try { json = await res.json(); } catch (_) { /* ignore if no json */ }

      if (!res.ok) {
        const msg = (json && (json.message || json.error)) || `Request failed (${res.status})`;
        throw new Error(msg);
      }

      // optional: check json.success if backend uses that
      if (json && "success" in json && !json.success) {
        throw new Error(json.message || "Server rejected request");
      }

      showNotification(`About Us section ${isCreating ? "dibuat" : "diperbarui"} berhasil!`, "success");
      await fetchAboutData();
      setImageFile(null);
    } catch (err: any) {
      console.error("Submit error:", err);
      showNotification("Gagal menyimpan: " + (err.message || err), "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!aboutData || aboutData.id === 0) return;
    if (!window.confirm("Are you sure you want to delete this About Us section?")) return;

    setIsSubmitting(true);
    try {
      const res = await fetch(`${API_ENDPOINT}${aboutData.id}/`, { method: "DELETE", mode: "cors" });
      // some backends return 204, some return JSON { success: true }
      if (!res.ok && res.status !== 204) {
        let json: any = null;
        try { json = await res.json(); } catch (_) {}
        throw new Error((json && json.message) || `Delete failed (${res.status})`);
      }
      showNotification("About Us section deleted successfully!", "success");
      await fetchAboutData();
    } catch (err: any) {
      console.error("Delete error:", err);
      showNotification("Gagal menghapus: " + (err.message || err), "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <div className="relative bg-white dark:bg-slate-800 p-6 rounded-lg shadow-sm mb-8">
        <h1 className="text-2xl md:text-3xl text-brand-dark dark:text-slate-100 font-bold font-serif">Manajemen About Us</h1>
        <p className="text-gray-500 dark:text-slate-400 mt-1">Ubah konten dan gambar pada bagian "Tentang Kami".</p>
      </div>

      {notification && (
        <div
          className={`p-4 rounded-lg mb-6 text-sm ${
            notification.type === "success"
              ? "bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300"
              : "bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300"
          }`}
        >
          {notification.message}
        </div>
      )}

      <div className="bg-white dark:bg-slate-800 p-8 rounded-lg shadow-sm">
        {loading ? (
          <div className="animate-pulse space-y-6">
            <div className="h-6 w-1/3 bg-slate-200 dark:bg-slate-700 rounded"></div>
            <div className="h-10 w-full bg-slate-200 dark:bg-slate-700 rounded"></div>
            <div className="h-6 w-1/3 bg-slate-200 dark:bg-slate-700 rounded"></div>
            <div className="h-32 w-full bg-slate-200 dark:bg-slate-700 rounded"></div>
            <div className="h-40 w-full bg-slate-200 dark:bg-slate-700 rounded"></div>
          </div>
        ) : aboutData ? (
          <form onSubmit={handleSave} className="space-y-6">
            <div>
              <label htmlFor="title" className="block text-sm font-medium text-gray-700 dark:text-slate-300">
                Judul
              </label>
              <input
                type="text"
                name="title"
                id="title"
                value={aboutData.title}
                onChange={handleChange}
                required
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm dark:bg-slate-700 dark:border-slate-600"
              />
            </div>
            <div>
              <label htmlFor="description" className="block text-sm font-medium text-gray-700 dark:text-slate-300">
                Deskripsi
              </label>
              <textarea
                name="description"
                id="description"
                value={aboutData.description}
                onChange={handleChange}
                required
                rows={8}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm dark:bg-slate-700 dark:border-slate-600"
              ></textarea>
            </div>
            <div>
              <label htmlFor="image" className="block text-sm font-medium text-gray-700 dark:text-slate-300">
                Gambar
              </label>
              <input
                type="file"
                name="image"
                id="image"
                onChange={handleFileChange}
                accept="image/*"
                className="mt-1 block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-brand-primary/10 file:text-brand-primary hover:file:bg-brand-primary/20"
              />
              <div className="mt-4">
                <p className="text-xs text-gray-500 dark:text-slate-400">Preview:</p>
                <img
                  src={imagePreview || aboutData.image}
                  alt="About Us Preview"
                  className="mt-2 h-40 w-auto object-contain rounded-md border p-2 dark:border-slate-600"
                />
              </div>
            </div>
            <div className="pt-4 border-t dark:border-slate-700 flex justify-between items-center">
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center justify-center px-6 py-3 bg-brand-primary text-white font-semibold rounded-full hover:bg-opacity-90 disabled:bg-gray-400"
              >
                <SaveIcon />
                {isSubmitting ? "Menyimpan..." : aboutData.id === 0 ? "Buat Section" : "Simpan Perubahan"}
              </button>
              {aboutData.id !== 0 && (
                <button
                  type="button"
                  onClick={handleDelete}
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center px-6 py-3 bg-red-600 text-white font-semibold rounded-full hover:bg-red-700 disabled:bg-gray-400"
                >
                  <DeleteIcon />
                  Hapus
                </button>
              )}
            </div>
          </form>
        ) : (
          <div className="text-center py-10 text-red-500">
            <p>Gagal memuat data. Silakan coba muat ulang halaman.</p>
          </div>
        )}
      </div>
    </>
  );
};

export default AboutPage;
