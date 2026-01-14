import React, { useState, useEffect, useCallback } from 'react';
import type { BeforeAfterEntry } from '../../types';
import { beforeAfterEntries as fallbackEntries } from '../../data';

// --- API Type Definition ---
interface ApiBeforeAfterEntry {
  ba_id: number;
  treatment_name: string;
  before_photo_url: string;
  after_photo_url: string;
  description: string;
}

// --- API Config ---
const API_BASE_URL = 'https://api-ddc.bizpro.my.id/api/beforeAfter';

// --- Icons ---
const AddIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" /></svg>;
const ViewIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>;
const EditIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.5L16.732 3.732z" /></svg>;
const DeleteIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>;
const CloseIcon = () => <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>;

// --- Mapper ---
const mapApiToBeforeAfter = (apiData: ApiBeforeAfterEntry[]): BeforeAfterEntry[] =>
  apiData.map(item => ({
    id: String(item.ba_id),
    treatmentName: item.treatment_name,
    beforeUrl: item.before_photo_url || 'https://via.placeholder.com/400x300.png?text=No+Image',
    afterUrl: item.after_photo_url || item.before_photo_url || 'https://via.placeholder.com/400x300.png?text=No+Image',
    description: item.description,
  }));

// --- Main Page ---
const BeforeAfterPage: React.FC = () => {
  const [entries, setEntries] = useState<BeforeAfterEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [selectedEntry, setSelectedEntry] = useState<BeforeAfterEntry | null>(null);
  const [notification, setNotification] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  const showNotification = (message: string, type: 'success' | 'error') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 4000);
  };

  const fetchEntries = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(API_BASE_URL);
      const json = await res.json();
      if (json && json.success && Array.isArray(json.data)) setEntries(mapApiToBeforeAfter(json.data));
      else throw new Error('Invalid data');
    } catch (e) {
      setEntries(fallbackEntries);
      showNotification('Gagal memuat dari API, menampilkan data lokal.', 'error');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchEntries(); }, [fetchEntries]);

  const handleSave = async (formData: any) => {
    const isEdit = !!selectedEntry;
    const url = isEdit ? `${API_BASE_URL}/${selectedEntry?.id}` : API_BASE_URL;
    const method = isEdit ? 'PUT' : 'POST';

    try {
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',  // Perbaikan: Ganti ke application/json agar match backend get_json()
          'Accept': 'application/json'
        },
        body: JSON.stringify(formData)  // Perbaikan: Kirim sebagai JSON string, bukan URLSearchParams
      });
      let result;
      try {
        result = await response.json();
      } catch (jsonErr) {
        const text = await response.text();
        console.error('Non-JSON response:', text);
        if (text.includes("'success'")) {
          const fixed = text.replace(/'/g, '"');
          result = JSON.parse(fixed);
        } else {
          throw new Error(text || 'Invalid response');
        }
      }
      if (!response.ok) {
        throw new Error(result?.message || `HTTP ${response.status}`);
      }
      if (result.success) {
        showNotification(`Data berhasil ${isEdit ? 'diperbarui' : 'ditambahkan'}`, 'success');
        handleClose();
        fetchEntries();
      } else {
        throw new Error(result.message || 'Operasi gagal');
      }
    } catch (err) {
      console.error('Save error:', err);
      showNotification('Server error saat menyimpan data: ' + (err instanceof Error ? err.message : 'Unknown error'), 'error');
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Yakin ingin menghapus data ini?')) return;
    try {
      const response = await fetch(`${API_BASE_URL}/${id}`, { method: 'DELETE' });
      let result;
      try {
        result = await response.json();
      } catch {
        const text = await response.text();
        if (text.includes("'success'")) {
          const fixed = text.replace(/'/g, '"');
          result = JSON.parse(fixed);
        } else {
          result = { success: response.ok };  // Perbaikan minor: Jika json gagal total, andalkan response.ok untuk avoid error
        }
      }
      if (!response.ok || !result.success) throw new Error('Gagal hapus');
      showNotification('Data berhasil dihapus.', 'success');
      fetchEntries();
    } catch (e) {
      showNotification('Server error saat menghapus data: ' + (e instanceof Error ? e.message : 'Unknown'), 'error');
    }
  };

  const handleOpenEdit = (entry: BeforeAfterEntry | null = null) => {
    setSelectedEntry(entry);
    setIsEditModalOpen(true);
  };

  const handleView = (entry: BeforeAfterEntry) => {
    setSelectedEntry(entry);
    setIsViewModalOpen(true);
  };

  const handleClose = () => {
    setIsEditModalOpen(false);
    setIsViewModalOpen(false);
    setSelectedEntry(null);
  };

  return (
    <div className="text-slate-900 dark:text-slate-100">
      <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow mb-6 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">Manajemen Galeri Before/After</h1>
          <p className="text-slate-500 dark:text-slate-400">Kelola foto before dan after treatment.</p>
        </div>
        <button onClick={() => handleOpenEdit()} className="bg-brand-primary text-white px-4 py-2 rounded-full flex items-center gap-2">
          <AddIcon /> Tambah Entri
        </button>
      </div>

      {notification && (
        <div className={`p-3 mb-4 rounded ${notification.type === 'success' ? 'bg-green-200 text-green-900' : 'bg-red-200 text-red-900'}`}>
          {notification.message}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {loading
          ? <p>Loading...</p>
          : entries.length === 0 ? <p>No data available</p> : entries.map(entry => (
              <div key={entry.id} className="bg-white dark:bg-slate-800 rounded-lg shadow overflow-hidden">
                <h3 className="p-4 font-semibold text-center">{entry.treatmentName}</h3>
                <div className="relative aspect-square group">
                  <img src={entry.beforeUrl} alt="Before" className="w-full h-full object-cover rounded-md transition-opacity group-hover:opacity-0" />
                  <img src={entry.afterUrl} alt="After" className="w-full h-full object-cover absolute top-0 left-0 opacity-0 group-hover:opacity-100 rounded-md" />
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 p-3">{entry.description}</p>
                <div className="flex justify-end gap-2 p-2 bg-slate-50 dark:bg-slate-700/50">
                  <button onClick={() => handleView(entry)} className="p-2 bg-gray-100 dark:bg-slate-700 rounded"><ViewIcon /></button>
                  <button onClick={() => handleOpenEdit(entry)} className="p-2 bg-blue-100 dark:bg-blue-900/50 text-blue-500 rounded"><EditIcon /></button>
                  <button onClick={() => handleDelete(entry.id)} className="p-2 bg-red-100 dark:bg-red-900/50 text-red-500 rounded"><DeleteIcon /></button>
                </div>
              </div>
            ))}
      </div>

      {isEditModalOpen && (
        <FormModal entry={selectedEntry} onSave={handleSave} onClose={handleClose} />
      )}
      {isViewModalOpen && selectedEntry && (
        <ViewModal entry={selectedEntry} onClose={handleClose} />
      )}
    </div>
  );
};

// --- Form Modal ---
const FormModal: React.FC<{ entry: BeforeAfterEntry | null; onSave: (data: any) => void; onClose: () => void }> = ({ entry, onSave, onClose }) => {
  const [form, setForm] = useState({
    treatment_name: entry?.treatmentName || '',
    description: entry?.description || '',
    before_photo_url: entry?.beforeUrl || '',
    after_photo_url: entry?.afterUrl || '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => 
    setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = (e: React.FormEvent) => { 
    e.preventDefault(); 
    if (!form.treatment_name || !form.description || !form.before_photo_url || !form.after_photo_url) {
      alert('Semua field harus diisi.');
      return;
    }
    console.log('Sending form data:', form); // Debug log
    onSave(form); 
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-50" onClick={onClose}>
      <div className="bg-white dark:bg-slate-800 p-6 rounded-lg w-full max-w-lg" onClick={e => e.stopPropagation()}>
        <h2 className="text-xl font-bold mb-4">{entry ? 'Edit Entri' : 'Tambah Entri'}</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input name="treatment_name" value={form.treatment_name} onChange={handleChange} placeholder="Treatment Name" className="w-full p-2 border rounded" required />
          <textarea name="description" value={form.description} onChange={handleChange} placeholder="Deskripsi" rows={3} className="w-full p-2 border rounded" required></textarea>
          <input name="before_photo_url" value={form.before_photo_url} onChange={handleChange} placeholder="Before Photo URL" className="w-full p-2 border rounded" required />
          <input name="after_photo_url" value={form.after_photo_url} onChange={handleChange} placeholder="After Photo URL" className="w-full p-2 border rounded" required />
          <div className="flex justify-end gap-2">
            <button type="button" onClick={onClose} className="px-4 py-2 border rounded">Batal</button>
            <button type="submit" className="px-4 py-2 bg-brand-primary text-white rounded">Simpan</button>
          </div>
        </form>
      </div>
    </div>
  );
};

// --- View Modal ---
const ViewModal: React.FC<{ entry: BeforeAfterEntry; onClose: () => void }> = ({ entry, onClose }) => (
  <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-50" onClick={onClose}>
    <div className="bg-white dark:bg-slate-800 p-6 rounded-lg w-full max-w-3xl" onClick={e => e.stopPropagation()}>
      <div className="flex justify-between mb-3">
        <h2 className="text-xl font-bold">Detail Galeri</h2>
        <button onClick={onClose}><CloseIcon /></button>
      </div>
      <p className="font-semibold mb-2">{entry.treatmentName}</p>
      <div className="grid grid-cols-2 gap-4">
        <img src={entry.beforeUrl} alt="Before" className="rounded" />
        <img src={entry.afterUrl} alt="After" className="rounded" />
      </div>
      <p className="mt-3">{entry.description}</p>
    </div>
  </div>
);

export default BeforeAfterPage;