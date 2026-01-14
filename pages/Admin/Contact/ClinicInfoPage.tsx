
import React, { useState, useEffect, useCallback } from 'react';

// --- TYPE DEFINITIONS ---
interface ApiContactInfo {
  id: number;
  name: string;
  address: string;
  phone: string;
  opening_hours: string;
  map_embed: string;
  map_link: string; // Added field
}

// --- API CONFIG ---
const API_BASE_URL = 'https://api-ddc.bizpro.my.id';
const PROXY_URL = 'https://cors.eu.org/';

// --- ICONS ---
const SaveIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
    </svg>
);
const DeleteIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
    </svg>
);

const DEFAULT_INFO: ApiContactInfo = {
    id: 0,
    name: 'D&D Clinic',
    address: 'Jl. Jenderal Sudirman No. 123',
    phone: '0812-3456-7890',
    opening_hours: '09:00 - 21:00 (Senin - Sabtu)',
    map_embed: '<iframe src="..."></iframe>',
    map_link: 'https://maps.app.goo.gl/...'
};

const ClinicInfoPage: React.FC = () => {
    const [info, setInfo] = useState<ApiContactInfo | null>(null);
    const [loading, setLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [notification, setNotification] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

    const fetchInfo = useCallback(async () => {
        setLoading(true);
        try {
            const response = await fetch(`${PROXY_URL}${API_BASE_URL}/api/contact_page/`);
            if (!response.ok) throw new Error('Failed to fetch clinic info.');
            const result = await response.json();
            if (result.success && Array.isArray(result.data) && result.data.length > 0) {
                setInfo(result.data[0]);
            } else {
                setInfo(DEFAULT_INFO);
            }
        } catch (error) {
            showNotification(error instanceof Error ? error.message : 'An unknown error occurred.', 'error');
            setInfo(DEFAULT_INFO);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchInfo();
    }, [fetchInfo]);

    const showNotification = (message: string, type: 'success' | 'error') => {
        setNotification({ message, type });
        setTimeout(() => setNotification(null), 5000);
    };
    
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        if (!info) return;
        const { name, value } = e.target;
        setInfo({ ...info, [name]: value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!info) return;

        setIsSubmitting(true);
        setNotification(null);

        const formData = new FormData();
        Object.entries(info).forEach(([key, value]) => {
            if (key !== 'id' && key !== 'created_at' && key !== 'updated_at') {
                formData.append(key, String(value));
            }
        });

        const isCreating = info.id === 0;
        const url = isCreating 
            ? `${PROXY_URL}${API_BASE_URL}/api/contact_page/`
            : `${PROXY_URL}${API_BASE_URL}/api/contact_page/update/${info.id}/`;
        const method = 'POST';

        try {
            const response = await fetch(url, {
                method,
                body: formData,
            });
            const result = await response.json();
            if (!response.ok || (result.success !== undefined && !result.success)) throw new Error(result.message || 'Failed to update info.');
            showNotification('Clinic info updated successfully!', 'success');
            fetchInfo();
        } catch (error) {
            showNotification(error instanceof Error ? error.message : 'An error occurred.', 'error');
        } finally {
            setIsSubmitting(false);
        }
    };
    
    const handleDelete = async () => {
        if (!info || info.id === 0 || !window.confirm('Are you sure you want to delete this info section?')) return;
        
        setIsSubmitting(true);
        try {
            const response = await fetch(`${PROXY_URL}${API_BASE_URL}/api/contact_page/${info.id}/`, { method: 'DELETE' });
            if (!response.ok && response.status !== 204) {
                const errorData = await response.json().catch(() => ({ message: 'Failed to delete' }));
                throw new Error(errorData.message);
            }
            showNotification('Info section deleted successfully!', 'success');
            fetchInfo(); // refetch to go back to create mode
        } catch (error) {
            showNotification(error instanceof Error ? error.message : 'An error occurred.', 'error');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <>
            <div className="relative bg-white dark:bg-slate-800 p-6 rounded-lg shadow-sm mb-8">
                <h1 className="text-2xl md:text-3xl text-brand-dark dark:text-slate-100 font-bold font-serif">Informasi Kontak Klinik</h1>
                <p className="text-gray-500 dark:text-slate-400 mt-1">Perbarui alamat, nomor telepon, dan detail kontak lainnya yang ditampilkan di halaman Kontak.</p>
            </div>

            {notification && (
                <div className={`p-4 rounded-lg mb-6 text-sm ${notification.type === 'success' ? 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300' : 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300'}`}>
                    {notification.message}
                </div>
            )}

            <div className="bg-white dark:bg-slate-800 p-8 rounded-lg shadow-sm">
                {loading ? (
                    <div className="animate-pulse space-y-6">
                        {[...Array(6)].map((_, i) => (<div key={i}><div className="h-4 w-1/4 bg-slate-200 dark:bg-slate-700 rounded mb-2"></div><div className="h-10 w-full bg-slate-200 dark:bg-slate-700 rounded"></div></div>))}
                        <div className="h-12 w-32 bg-slate-200 dark:bg-slate-700 rounded-full mt-4"></div>
                    </div>
                ) : info ? (
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div><label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-slate-300">Nama Klinik</label><input type="text" name="name" id="name" value={info.name} onChange={handleChange} className="mt-1 block w-full rounded-md dark:bg-slate-700 dark:border-slate-600" required /></div>
                        <div><label htmlFor="address" className="block text-sm font-medium text-gray-700 dark:text-slate-300">Alamat</label><textarea name="address" id="address" value={info.address} onChange={handleChange} rows={3} className="mt-1 block w-full rounded-md dark:bg-slate-700 dark:border-slate-600" required></textarea></div>
                        <div><label htmlFor="phone" className="block text-sm font-medium text-gray-700 dark:text-slate-300">Telepon</label><input type="text" name="phone" id="phone" value={info.phone} onChange={handleChange} className="mt-1 block w-full rounded-md dark:bg-slate-700 dark:border-slate-600" required /></div>
                        <div><label htmlFor="opening_hours" className="block text-sm font-medium text-gray-700 dark:text-slate-300">Jam Buka</label><input type="text" name="opening_hours" id="opening_hours" value={info.opening_hours} onChange={handleChange} className="mt-1 block w-full rounded-md dark:bg-slate-700 dark:border-slate-600" required /></div>
                        <div><label htmlFor="map_link" className="block text-sm font-medium text-gray-700 dark:text-slate-300">Google Maps URL</label><input type="url" name="map_link" id="map_link" value={info.map_link} onChange={handleChange} className="mt-1 block w-full rounded-md dark:bg-slate-700 dark:border-slate-600" required /></div>
                        <div><label htmlFor="map_embed" className="block text-sm font-medium text-gray-700 dark:text-slate-300">Google Maps Embed Code</label><textarea name="map_embed" id="map_embed" value={info.map_embed} onChange={handleChange} rows={4} className="mt-1 block w-full rounded-md font-mono text-xs dark:bg-slate-700 dark:border-slate-600" required></textarea></div>
                        <div className="pt-4 border-t dark:border-slate-700 flex justify-between items-center">
                            <button type="submit" disabled={isSubmitting} className="inline-flex items-center justify-center px-6 py-3 bg-brand-primary text-white font-semibold rounded-full hover:bg-opacity-90 disabled:bg-gray-400">
                                <SaveIcon />
                                {isSubmitting ? 'Menyimpan...' : (info.id === 0 ? 'Buat Section' : 'Simpan Perubahan')}
                            </button>
                             {info.id !== 0 && (
                                <button type="button" onClick={handleDelete} disabled={isSubmitting} className="inline-flex items-center justify-center px-6 py-3 bg-red-600 text-white font-semibold rounded-full hover:bg-red-700 disabled:bg-gray-400">
                                    <DeleteIcon />
                                    Hapus
                                </button>
                            )}
                        </div>
                    </form>
                ) : (
                    <p className="text-center text-gray-500 dark:text-slate-400">Gagal memuat informasi klinik.</p>
                )}
            </div>
        </>
    );
};

export default ClinicInfoPage;
