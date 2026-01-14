import React, { useState, useEffect, useCallback } from 'react';

// --- TYPE DEFINITIONS ---
interface ApiWhyChooseUsData {
  id: number;
  title: string;
  point1_title: string;
  point1_desc: string;
  point2_title: string;
  point2_desc: string;
  point3_title: string;
  point3_desc: string;
  point4_title: string;
  point4_desc: string;
}

// --- API CONFIG ---
const API_BASE_URL = 'https://api-ddc.bizpro.my.id/api/home_why_choose_us';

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

// --- DEFAULT DATA ---
const DEFAULT_WCU_DATA: ApiWhyChooseUsData = {
  id: 0,
  title: 'Mengapa Memilih Kami?',
  point1_title: 'Professional Team',
  point1_desc: 'Our team consists of certified and experienced doctors and therapists.',
  point2_title: 'Advanced Technology',
  point2_desc: 'We use the latest and safest technology for all our treatments.',
  point3_title: 'Guaranteed Safety',
  point3_desc: 'All products and procedures are certified and clinically tested for your safety.',
  point4_title: 'Personalized Service',
  point4_desc: 'We provide consultations and treatments tailored to your unique needs.',
};

const WhyChooseUsPage: React.FC = () => {
  const [wcuData, setWcuData] = useState<ApiWhyChooseUsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [notification, setNotification] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  // GET data
  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/`);
      if (!response.ok) throw new Error('Failed to fetch data.');
      const result = await response.json();

      if (result.success && result.data.length > 0) {
        setWcuData(result.data[0]); // hanya ambil 1 data
      } else {
        setWcuData(DEFAULT_WCU_DATA);
      }
    } catch (error) {
      showNotification(error instanceof Error ? error.message : 'An unknown error occurred.', 'error');
      setWcuData(DEFAULT_WCU_DATA);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const showNotification = (message: string, type: 'success' | 'error') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 5000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (!wcuData) return;
    setWcuData({ ...wcuData, [e.target.name]: e.target.value });
  };

  // CREATE / UPDATE
  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!wcuData) return;

    setIsSubmitting(true);
    setNotification(null);

    const isCreating = wcuData.id === 0;
    const url = isCreating ? `${API_BASE_URL}/` : `${API_BASE_URL}/${wcuData.id}`;
    const method = isCreating ? 'POST' : 'PUT';

    try {
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(wcuData),
      });

      const result = await response.json();
      if (!response.ok || (result.success !== undefined && !result.success)) {
        throw new Error(result.message || `Failed to ${isCreating ? 'create' : 'update'} section.`);
      }

      showNotification(`Why Choose Us section ${isCreating ? 'created' : 'updated'} successfully!`, 'success');
      fetchData();
    } catch (error) {
      showNotification(error instanceof Error ? error.message : 'An error occurred.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  // DELETE
  const handleDelete = async () => {
    if (!wcuData || wcuData.id === 0 || !window.confirm('Are you sure you want to delete this section?')) {
      return;
    }
    setIsSubmitting(true);
    try {
      const response = await fetch(`${API_BASE_URL}/${wcuData.id}`, { method: 'DELETE' });
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ message: 'Failed to delete' }));
        throw new Error(errorData.message);
      }
      showNotification('Section deleted successfully!', 'success');
      fetchData();
    } catch (error) {
      showNotification(error instanceof Error ? error.message : 'An error occurred.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderPointInputs = (index: 1 | 2 | 3 | 4) => {
    if (!wcuData) return null;
    const titleKey = `point${index}_title` as keyof ApiWhyChooseUsData;
    const descKey = `point${index}_desc` as keyof ApiWhyChooseUsData;

    return (
      <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-lg border dark:border-slate-700">
        <h3 className="font-semibold text-lg mb-4 text-brand-dark dark:text-slate-200">Point {index}</h3>
        <div className="space-y-4">
          <div>
            <label htmlFor={titleKey} className="block text-sm font-medium text-gray-700 dark:text-slate-300">Title</label>
            <input type="text" name={titleKey} id={titleKey} value={wcuData[titleKey] as string} onChange={handleChange} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm dark:bg-slate-700 dark:border-slate-600" />
          </div>
          <div>
            <label htmlFor={descKey} className="block text-sm font-medium text-gray-700 dark:text-slate-300">Description</label>
            <input type="text" name={descKey} id={descKey} value={wcuData[descKey] as string} onChange={handleChange} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm dark:bg-slate-700 dark:border-slate-600" />
          </div>
        </div>
      </div>
    );
  };

  return (
    <>
      <div className="relative bg-white dark:bg-slate-800 p-6 rounded-lg shadow-sm mb-8">
        <h1 className="text-2xl md:text-3xl text-brand-dark dark:text-slate-100 font-bold font-serif">Manajemen Why Choose Us</h1>
        <p className="text-gray-500 dark:text-slate-400 mt-1">Kelola poin-poin keunggulan yang ditampilkan di beranda.</p>
      </div>
      {notification && (
        <div className={`p-4 rounded-lg mb-6 text-sm ${notification.type === 'success' ? 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300' : 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300'}`}>
          {notification.message}
        </div>
      )}
      <div className="bg-white dark:bg-slate-800 p-8 rounded-lg shadow-sm">
        {loading ? (
          <div className="animate-pulse space-y-6">
            <div className="h-10 w-full bg-slate-200 dark:bg-slate-700 rounded"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="h-32 bg-slate-200 dark:bg-slate-700 rounded-lg"></div>
              <div className="h-32 bg-slate-200 dark:bg-slate-700 rounded-lg"></div>
              <div className="h-32 bg-slate-200 dark:bg-slate-700 rounded-lg"></div>
              <div className="h-32 bg-slate-200 dark:bg-slate-700 rounded-lg"></div>
            </div>
          </div>
        ) : wcuData ? (
          <form onSubmit={handleSave} className="space-y-8">
            <div>
              <label htmlFor="title" className="block text-sm font-medium text-gray-700 dark:text-slate-300 text-xl mb-2">Main Title</label>
              <input type="text" name="title" id="title" value={wcuData.title} onChange={handleChange} required className="mt-1 block w-full rounded-md text-lg p-3 border-gray-300 shadow-sm dark:bg-slate-700 dark:border-slate-600" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {renderPointInputs(1)}
              {renderPointInputs(2)}
              {renderPointInputs(3)}
              {renderPointInputs(4)}
            </div>
            <div className="pt-4 border-t dark:border-slate-700 flex justify-between items-center">
              <button type="submit" disabled={isSubmitting} className="inline-flex items-center justify-center px-6 py-3 bg-brand-primary text-white font-semibold rounded-full hover:bg-opacity-90 disabled:bg-gray-400">
                <SaveIcon />
                {isSubmitting ? 'Menyimpan...' : (wcuData.id === 0 ? 'Buat Section' : 'Simpan Perubahan')}
              </button>
              {wcuData.id !== 0 && (
                <button type="button" onClick={handleDelete} disabled={isSubmitting} className="inline-flex items-center justify-center px-6 py-3 bg-red-600 text-white font-semibold rounded-full hover:bg-red-700 disabled:bg-gray-400">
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

export default WhyChooseUsPage;
