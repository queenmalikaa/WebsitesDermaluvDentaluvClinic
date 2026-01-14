import React, { useEffect, useState, useCallback } from "react";
import axios from "axios";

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


interface HeroData {
  id: number;
  title: string;
  description: string;
  background_image: string;
  button1_text: string;
  button1_link: string;
  button2_text: string;
  button2_link: string;
}

const API_BASE = "https://api-ddc.bizpro.my.id/api/home_hero_section";

const HeroSectionAdmin: React.FC = () => {
  const [hero, setHero] = useState<HeroData | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [notification, setNotification] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  const showNotification = (message: string, type: 'success' | 'error') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 4500);
  };

  const fetchHero = useCallback(async () => {
    try {
      setLoading(true);
      const res = await axios.get(API_BASE + "/");
      if (res.data.success && res.data.data.length > 0) {
        setHero(res.data.data[0]);
        setImagePreview(res.data.data[0].background_image);
      } else {
        setHero(null);
        setImagePreview(null);
      }
    } catch (err) {
      console.error("Failed to fetch hero:", err);
      showNotification("Gagal memuat data Hero Section.", "error");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchHero();
  }, [fetchHero]);

  useEffect(() => {
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  }, [file]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (!hero) return;
    setHero({ ...hero, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!hero) return;
    
    setIsSubmitting(true);
    setNotification(null);

    try {
      const formData = new FormData();
      formData.append("title", hero.title);
      formData.append("description", hero.description);
      formData.append("button1_text", hero.button1_text);
      formData.append("button1_link", hero.button1_link);
      formData.append("button2_text", hero.button2_text);
      formData.append("button2_link", hero.button2_link);

      if (file) {
        formData.append("background_image", file);
      }

      const res = await axios.put(`${API_BASE}/${hero.id}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (res.data.success) {
        showNotification("Hero Section berhasil diperbarui!", "success");
        fetchHero();
        setFile(null);
      } else {
        throw new Error(res.data.message || "Gagal memperbarui Hero Section.");
      }
    } catch (err) {
      console.error("Update error:", err);
      const errorMessage = (err as any).response?.data?.message || (err as Error).message || "Gagal update Hero Section.";
      showNotification(errorMessage, "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!hero) return;
    if (!window.confirm("Apakah kamu yakin ingin menghapus Hero Section ini?")) return;
    
    setIsSubmitting(true);
    try {
      const res = await axios.delete(`${API_BASE}/${hero.id}`);
      if (res.status === 200 || res.status === 204) {
        showNotification("Hero Section berhasil dihapus!", "success");
        setHero(null);
      } else {
        throw new Error("Gagal menghapus Hero Section.");
      }
    } catch (err) {
      console.error("Delete error:", err);
      const errorMessage = (err as any).response?.data?.message || (err as Error).message || "Gagal delete Hero Section.";
      showNotification(errorMessage, "error");
    } finally {
        setIsSubmitting(false);
    }
  };
  
  return (
    <>
      <div className="relative bg-white dark:bg-slate-800 p-6 rounded-lg shadow-sm mb-8">
        <h1 className="text-2xl md:text-3xl text-brand-dark dark:text-slate-100 font-bold font-serif">Manajemen Hero Section</h1>
        <p className="text-gray-500 dark:text-slate-400 mt-1">
          Kelola konten utama, judul, dan tombol CTA di bagian atas beranda.
        </p>
      </div>

      {notification && (
        <div className={`p-4 rounded-lg mb-6 text-sm ${ notification.type === "success" ? "bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300" : "bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300" }`}>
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
        ) : hero ? (
          <form onSubmit={handleUpdate} className="space-y-6">
            <div>
              <label htmlFor="title" className="block text-sm font-medium text-gray-700 dark:text-slate-300">Judul</label>
              <input type="text" name="title" id="title" value={hero.title} onChange={handleChange} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm dark:bg-slate-700 dark:border-slate-600"/>
            </div>
            <div>
              <label htmlFor="description" className="block text-sm font-medium text-gray-700 dark:text-slate-300">Deskripsi</label>
              <textarea name="description" id="description" value={hero.description} onChange={handleChange} required rows={3} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm dark:bg-slate-700 dark:border-slate-600"></textarea>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t dark:border-slate-700">
                <div>
                    <h3 className="text-base font-medium text-gray-800 dark:text-slate-200 mb-2">Tombol Primary</h3>
                    <div className="space-y-4">
                        <div>
                            <label htmlFor="button1_text" className="block text-sm font-medium text-gray-700 dark:text-slate-300">Teks Tombol</label>
                            <input type="text" name="button1_text" id="button1_text" value={hero.button1_text} onChange={handleChange} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm dark:bg-slate-700 dark:border-slate-600"/>
                        </div>
                        <div>
                            <label htmlFor="button1_link" className="block text-sm font-medium text-gray-700 dark:text-slate-300">Link Tombol</label>
                            <input type="text" name="button1_link" id="button1_link" value={hero.button1_link} onChange={handleChange} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm dark:bg-slate-700 dark:border-slate-600"/>
                        </div>
                    </div>
                </div>
                 <div>
                    <h3 className="text-base font-medium text-gray-800 dark:text-slate-200 mb-2">Tombol Secondary</h3>
                    <div className="space-y-4">
                        <div>
                            <label htmlFor="button2_text" className="block text-sm font-medium text-gray-700 dark:text-slate-300">Teks Tombol</label>
                            <input type="text" name="button2_text" id="button2_text" value={hero.button2_text} onChange={handleChange} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm dark:bg-slate-700 dark:border-slate-600"/>
                        </div>
                        <div>
                            <label htmlFor="button2_link" className="block text-sm font-medium text-gray-700 dark:text-slate-300">Link Tombol</label>
                            <input type="text" name="button2_link" id="button2_link" value={hero.button2_link} onChange={handleChange} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm dark:bg-slate-700 dark:border-slate-600"/>
                        </div>
                    </div>
                </div>
            </div>
            
            <div>
              <label htmlFor="background_image" className="block text-sm font-medium text-gray-700 dark:text-slate-300">Gambar Background</label>
              <input type="file" name="background_image" id="background_image" onChange={handleFileChange} accept="image/*" className="mt-1 block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-brand-primary/10 file:text-brand-primary hover:file:bg-brand-primary/20"/>
              {imagePreview && (
                <div className="mt-4">
                  <p className="text-xs text-gray-500 dark:text-slate-400">Preview:</p>
                  <img src={imagePreview} alt="Background Preview" className="mt-2 h-40 w-auto object-cover rounded-md border p-2 dark:border-slate-600"/>
                </div>
              )}
            </div>
            
            <div className="pt-4 border-t dark:border-slate-700 flex justify-between items-center">
              <button type="submit" disabled={isSubmitting} className="inline-flex items-center justify-center px-6 py-3 bg-brand-primary text-white font-semibold rounded-full hover:bg-opacity-90 disabled:bg-gray-400">
                <SaveIcon />
                {isSubmitting ? "Menyimpan..." : "Simpan Perubahan"}
              </button>
              <button type="button" onClick={handleDelete} disabled={isSubmitting} className="inline-flex items-center justify-center px-6 py-3 bg-red-600 text-white font-semibold rounded-full hover:bg-red-700 disabled:bg-gray-400">
                <DeleteIcon />
                Hapus
              </button>
            </div>
          </form>
        ) : (
          <div className="text-center py-10 text-gray-500 dark:text-slate-400">
            <p>Tidak ada data Hero Section yang ditemukan.</p>
            <p className="text-sm mt-1">Data mungkin perlu dibuat di database terlebih dahulu.</p>
          </div>
        )}
      </div>
    </>
  );
};

export default HeroSectionAdmin;
