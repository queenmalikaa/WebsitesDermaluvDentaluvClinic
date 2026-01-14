import React, { useState, useEffect, useCallback } from 'react';
import type { Clinic } from '../../types';
import { ClinicLocationCategory } from '../../types';
import { clinics as fallbackClinicsData } from '../../data';

// --- API Type Definition ---
interface ApiClinic {
  clinic_id: number;
  clinic_name: string;
  address: string;
  phone_number: string;
  photo_url: string;
}

// --- Helper Functions & Components ---
const API_BASE_URL = 'https://api-ddc.bizpro.my.id/api/clinics'; // Coba langsung tanpa proxy

const createFullImageUrl = (path: string): string => {
  try {
    return new URL(path, API_BASE_URL.replace('/api/clinics', '')).href;
  } catch (e) {
    return path;
  }
};

const AddIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" /></svg>;
const ViewIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>;
const EditIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.5L16.732 3.732z" /></svg>;
const DeleteIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>;
const CloseIcon = () => <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>;

const mapApiToClinic = (apiData: ApiClinic[]): Clinic[] => {
  return apiData.map(c => ({
    id: String(c.clinic_id),
    name: c.clinic_name,
    address: c.address,
    phone: c.phone_number.replace('Telp: ', ''),
    imageUrl: createFullImageUrl(c.photo_url),
    location: c.clinic_name.toLowerCase().includes('pangkalpinang') ? ClinicLocationCategory.PANGKALPINANG : ClinicLocationCategory.KEBUMEN,
    googleMapsUrl: '#',
  }));
};

// --- Main Page Component ---
const ClinicsPage: React.FC = () => {
  const [clinics, setClinics] = useState<Clinic[]>([]);
  const [loading, setLoading] = useState(true);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [selectedClinic, setSelectedClinic] = useState<Clinic | null>(null);
  const [notification, setNotification] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  const showNotification = (message: string, type: 'success' | 'error') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 5000);
  };

  const fetchClinics = useCallback(async () => {
    setLoading(true);
    try {
      const response = await fetch(API_BASE_URL, {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
        },
      });
      if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);
      const result = await response.json();
      console.log('Fetch response:', result); // Debug log
      if (result.success && Array.isArray(result.data)) {
        setClinics(mapApiToClinic(result.data));
      } else {
        throw new Error('Invalid data format from API.');
      }
    } catch (error) {
      console.error('Fetch error:', error); // Debug log
      const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred.';
      showNotification(`${errorMessage} Loading fallback data instead.`, 'error');
      setClinics(fallbackClinicsData);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchClinics();
  }, [fetchClinics]);

  const handleOpenEditModal = (clinic: Clinic | null = null) => {
    setSelectedClinic(clinic);
    setIsEditModalOpen(true);
  };

  const handleOpenViewModal = (clinic: Clinic) => {
    setSelectedClinic(clinic);
    setIsViewModalOpen(true);
  };

  const handleCloseModals = () => {
    setIsEditModalOpen(false);
    setIsViewModalOpen(false);
    setSelectedClinic(null);
  };

  const handleSave = async (formData: { clinic_name: string; address: string; phone_number: string; photo_url?: string }) => {
    const isEditing = !!selectedClinic;
    const url = isEditing ? `${API_BASE_URL}/${selectedClinic.id}` : API_BASE_URL;
    const method = isEditing ? 'PUT' : 'POST';

    try {
      console.log('Sending request:', { url, method, body: formData }); // Debug log
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify(formData),
      });
      const result = await response.json();
      console.log('Server response:', result); // Debug log

      if (!response.ok || (result.success !== undefined && !result.success)) {
        throw new Error(result.message || `Failed to ${isEditing ? 'update' : 'create'} clinic. Status: ${response.status}`);
      }
      showNotification(`Clinic successfully ${isEditing ? 'updated' : 'created'}!`, 'success');
      handleCloseModals();
      fetchClinics();
    } catch (error) {
      console.error('Save error:', error); // Debug log
      showNotification(error instanceof Error ? error.message : 'An unknown server error occurred.', 'error');
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this clinic?')) {
      return;
    }
    try {
      console.log('Deleting:', `${API_BASE_URL}/${id}`); // Debug log
      const response = await fetch(`${API_BASE_URL}/${id}`, { method: 'DELETE' });
      const result = await response.json().catch(() => ({}));
      console.log('Delete response:', result); // Debug log

      if (response.ok || response.status === 204) {
        showNotification('Clinic successfully deleted!', 'success');
        fetchClinics();
      } else {
        throw new Error(result.message || `Failed to delete clinic. Status: ${response.status}`);
      }
    } catch (error) {
      console.error('Delete error:', error); // Debug log
      showNotification(error instanceof Error ? error.message : 'A server error occurred during deletion.', 'error');
    }
  };

  return (
    <>
      <div className="relative bg-white dark:bg-slate-800 p-6 rounded-lg shadow-sm mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-2xl md:text-3xl text-slate-800 dark:text-slate-100 font-bold">Manajemen Klinik Kami</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">Kelola informasi detail mengenai cabang klinik.</p>
        </div>
        <button onClick={() => handleOpenEditModal()} className="inline-flex items-center gap-2 px-5 py-2.5 bg-brand-primary text-white text-sm font-semibold rounded-full hover:bg-opacity-90 transition-all duration-300 shadow-sm hover:shadow-md whitespace-nowrap">
          <AddIcon />
          <span>Tambah Klinik</span>
        </button>
      </div>

      {notification && (
        <div className={`p-4 rounded-lg mb-6 text-sm ${notification.type === 'success' ? 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300' : 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300'}`}>
          {notification.message}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {loading ? (
          [...Array(2)].map((_, i) => <ClinicCardSkeleton key={i} />)
        ) : (
          clinics.map(clinic => (
            <ClinicCard key={clinic.id} clinic={clinic} onEdit={handleOpenEditModal} onDelete={handleDelete} onView={handleOpenViewModal} />
          ))
        )}
      </div>

      {isEditModalOpen && <ClinicFormModal clinic={selectedClinic} onSave={handleSave} onClose={handleCloseModals} />}
      {isViewModalOpen && selectedClinic && <ClinicViewModal clinic={selectedClinic} onClose={handleCloseModals} />}
    </>
  );
};

const ClinicCardSkeleton: React.FC = () => (
  <div className="bg-white dark:bg-slate-800 rounded-lg shadow-sm overflow-hidden animate-pulse">
    <div className="w-full h-48 bg-slate-200 dark:bg-slate-700"></div>
    <div className="p-4">
      <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded w-3/4 mb-3"></div>
      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-full mb-2"></div>
      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-1/2"></div>
    </div>
    <div className="p-2 bg-slate-50 dark:bg-slate-800/50 h-10"></div>
  </div>
);

const ClinicCard: React.FC<{ clinic: Clinic; onEdit: (c: Clinic) => void; onDelete: (id: string) => void; onView: (c: Clinic) => void; }> = ({ clinic, onEdit, onDelete, onView }) => (
  <div className="bg-white dark:bg-slate-800 rounded-lg shadow-sm overflow-hidden flex flex-col group">
    <img src={clinic.imageUrl} alt={clinic.name} className="w-full h-48 object-cover" />
    <div className="p-4 flex-grow flex flex-col">
      <h3 className="font-bold text-brand-dark dark:text-slate-100">{clinic.name}</h3>
      <p className="text-sm text-gray-500 dark:text-slate-400 mt-1 flex-grow">{clinic.address}</p>
      <p className="text-sm text-brand-primary font-semibold mt-2">{clinic.phone}</p>
    </div>
    <div className="p-2 bg-slate-50 dark:bg-slate-800/50 flex justify-end gap-2">
      <button onClick={() => onView(clinic)} className="p-2 text-xs font-medium text-gray-600 bg-gray-100 rounded-md hover:bg-gray-200 dark:bg-slate-700 dark:text-slate-300 dark:hover:bg-slate-600" aria-label={`View ${clinic.name}`}><ViewIcon /></button>
      <button onClick={() => onEdit(clinic)} className="p-2 text-xs font-medium text-blue-600 bg-blue-100 rounded-md hover:bg-blue-200 dark:bg-blue-900/50 dark:text-blue-400 dark:hover:bg-blue-900" aria-label={`Edit ${clinic.name}`}><EditIcon /></button>
      <button onClick={() => onDelete(clinic.id)} className="p-2 text-xs font-medium text-red-600 bg-red-100 rounded-md hover:bg-red-200 dark:bg-red-900/50 dark:text-red-400 dark:hover:bg-red-900" aria-label={`Delete ${clinic.name}`}><DeleteIcon /></button>
    </div>
  </div>
);

const ClinicFormModal: React.FC<{ clinic: Clinic | null; onSave: (data: { clinic_name: string; address: string; phone_number: string; photo_url?: string }) => void; onClose: () => void; }> = ({ clinic, onSave, onClose }) => {
  const [formData, setFormData] = useState({
    clinic_name: clinic?.name || '',
    address: clinic?.address || '',
    phone_number: clinic?.phone || '',
    photo_url: clinic?.imageUrl || '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.clinic_name || !formData.address || !formData.phone_number) {
      alert('All fields are required.');
      return;
    }
    onSave(formData);
  };

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 animate-fade-in" onClick={onClose} role="dialog" aria-modal="true">
      <div className="bg-white dark:bg-slate-800 rounded-lg shadow-xl w-full max-w-lg max-h-[90vh] flex flex-col" onClick={e => e.stopPropagation()}>
        <div className="flex justify-between items-center p-4 border-b dark:border-slate-700">
          <h2 className="text-xl font-bold text-brand-dark dark:text-slate-100">{clinic ? 'Edit Clinic' : 'Add New Clinic'}</h2>
          <button onClick={onClose} className="p-2 rounded-full text-gray-500 hover:bg-gray-100 dark:text-slate-400 dark:hover:bg-slate-700" aria-label="Close modal"><CloseIcon /></button>
        </div>
        <form onSubmit={handleSubmit} className="overflow-y-auto p-6 space-y-4">
          <div>
            <label htmlFor="clinic_name" className="block text-sm font-medium text-gray-700 dark:text-slate-300">Name</label>
            <input type="text" name="clinic_name" id="clinic_name" value={formData.clinic_name} onChange={handleChange} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm dark:bg-slate-700 dark:border-slate-600"/>
          </div>
          <div>
            <label htmlFor="address" className="block text-sm font-medium text-gray-700 dark:text-slate-300">Address</label>
            <textarea name="address" id="address" value={formData.address} onChange={handleChange} rows={3} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm dark:bg-slate-700 dark:border-slate-600"></textarea>
          </div>
          <div>
            <label htmlFor="phone_number" className="block text-sm font-medium text-gray-700 dark:text-slate-300">Phone</label>
            <input type="tel" name="phone_number" id="phone_number" value={formData.phone_number} onChange={handleChange} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm dark:bg-slate-700 dark:border-slate-600"/>
          </div>
          <div>
            <label htmlFor="photo_url" className="block text-sm font-medium text-gray-700 dark:text-slate-300">Image URL</label>
            <input type="url" name="photo_url" id="photo_url" value={formData.photo_url} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm dark:bg-slate-700 dark:border-slate-600"/>
            {clinic?.imageUrl && !formData.photo_url && <img src={clinic.imageUrl} alt="Current" className="mt-2 h-20 w-20 object-cover rounded"/>}
          </div>
          <div className="flex justify-end gap-4 pt-4 border-t dark:border-slate-700 mt-6">
            <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium rounded-md border dark:border-slate-600 hover:bg-gray-50 dark:hover:bg-slate-700">Cancel</button>
            <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-brand-primary rounded-md hover:bg-opacity-90">Save Clinic</button>
          </div>
        </form>
      </div>
    </div>
  );
};

const DetailItem: React.FC<{ label: string; children: React.ReactNode }> = ({ label, children }) => (
  <div>
    <p className="block text-sm font-medium text-gray-500 dark:text-slate-400">{label}</p>
    <div className="mt-1 text-gray-900 dark:text-slate-100 bg-gray-50 dark:bg-slate-700/50 p-3 rounded-md">{children}</div>
  </div>
);

const ClinicViewModal: React.FC<{ clinic: Clinic; onClose: () => void; }> = ({ clinic, onClose }) => (
  <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 animate-fade-in" onClick={onClose} role="dialog" aria-modal="true">
    <div className="bg-white dark:bg-slate-800 rounded-lg shadow-xl w-full max-w-lg max-h-[90vh] flex flex-col" onClick={e => e.stopPropagation()}>
      <div className="flex justify-between items-center p-4 border-b dark:border-slate-700">
        <h2 className="text-xl font-bold text-brand-dark dark:text-slate-100">Detail Klinik</h2>
        <button onClick={onClose} className="p-2 rounded-full text-gray-500 hover:bg-gray-100 dark:text-slate-400 dark:hover:bg-slate-700" aria-label="Close modal"><CloseIcon /></button>
      </div>
      <div className="overflow-y-auto p-6 space-y-4">
        <img src={clinic.imageUrl} alt={clinic.name} className="w-full h-auto max-h-64 object-cover rounded-md mb-4 bg-slate-100 dark:bg-slate-700 p-2"/>
        <DetailItem label="Clinic Name"><p>{clinic.name}</p></DetailItem>
        <DetailItem label="Address"><p className="whitespace-pre-wrap">{clinic.address}</p></DetailItem>
        <DetailItem label="Phone"><p>{clinic.phone}</p></DetailItem>
      </div>
      <div className="flex justify-end gap-4 p-4 border-t dark:border-slate-700 mt-auto">
        <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium rounded-md border dark:border-slate-600 hover:bg-gray-50 dark:hover:bg-slate-700">Close</button>
      </div>
    </div>
  </div>
);

export default ClinicsPage;