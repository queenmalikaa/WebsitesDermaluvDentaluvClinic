import React, { useState, useEffect, useCallback } from 'react';
import type { Treatment } from '../../types';

// --- API Type Definition ---
interface ApiTreatment {
  id: number;
  treatment_name: string;
  category: string;
  description: string;
  photo_url: string;
}

// --- Helper Functions & Components ---
const API_BASE_URL = 'https://api-ddc.bizpro.my.id';
const PROXY_URL = 'https://cors.eu.org/';

const createFullImageUrl = (path: string): string => {
  if (!path) return 'https://via.placeholder.com/400x300.png?text=Image+Not+Found';
  if (path.startsWith('http')) return path;
  try {
    return new URL(path, API_BASE_URL).href;
  } catch (e) {
    return path;
  }
};

const AddIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-5 w-5"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
  </svg>
);
const ViewIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-4 w-4"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
    />
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
    />
  </svg>
);
const EditIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-4 w-4"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.5L16.732 3.732z"
    />
  </svg>
);
const DeleteIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-4 w-4"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
    />
  </svg>
);
const CloseIcon = () => (
  <svg
    className="h-6 w-6"
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M6 18L18 6M6 6l12 12"
    />
  </svg>
);

const mapApiToTreatment = (apiData: ApiTreatment[]): Treatment[] => {
  return apiData.map(t => ({
    id: String(t.id),
    name: t.treatment_name.trim(),
    category: t.category,
    shortDescription: t.description,
    longDescription: t.description,
    imageUrl: createFullImageUrl(t.photo_url),
  }));
};

const TreatmentCardSkeleton: React.FC = () => (
  <div className="bg-white dark:bg-slate-800 rounded-lg shadow-sm overflow-hidden animate-pulse">
    <div className="w-full h-40 bg-slate-200 dark:bg-slate-700"></div>
    <div className="p-4">
      <div className="h-5 bg-slate-200 dark:bg-slate-700 rounded w-3/4 mb-2"></div>
      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-1/2"></div>
    </div>
    <div className="p-2 bg-slate-50 dark:bg-slate-800/50 h-10"></div>
  </div>
);

const TreatmentCard: React.FC<{
  treatment: Treatment;
  onEdit: (t: Treatment) => void;
  onDelete: (id: string) => void;
  onView: (t: Treatment) => void;
}> = ({ treatment, onEdit, onDelete, onView }) => (
  <div className="bg-white dark:bg-slate-800 rounded-lg shadow-sm overflow-hidden flex flex-col group">
    <img src={treatment.imageUrl} alt={treatment.name} className="w-full h-40 object-cover" />
    <div className="p-4 flex-grow flex flex-col">
      <h3 className="font-bold text-brand-dark dark:text-slate-100">{treatment.name}</h3>
      <p className="text-sm text-gray-500 dark:text-slate-400">{treatment.category}</p>
    </div>
    <div className="p-2 bg-slate-50 dark:bg-slate-800/50 flex justify-end gap-2">
      <button
        onClick={() => onView(treatment)}
        className="p-2 text-xs font-medium text-gray-600 bg-gray-100 rounded-md hover:bg-gray-200 dark:bg-slate-700 dark:text-slate-300 dark:hover:bg-slate-600"
        aria-label={`View ${treatment.name}`}
      >
        <ViewIcon />
      </button>
      <button
        onClick={() => onEdit(treatment)}
        className="p-2 text-xs font-medium text-blue-600 bg-blue-100 rounded-md hover:bg-blue-200 dark:bg-blue-900/50 dark:text-blue-400 dark:hover:bg-blue-900"
        aria-label={`Edit ${treatment.name}`}
      >
        <EditIcon />
      </button>
      <button
        onClick={() => onDelete(treatment.id)}
        className="p-2 text-xs font-medium text-red-600 bg-red-100 rounded-md hover:bg-red-200 dark:bg-red-900/50 dark:text-red-400 dark:hover:bg-red-900"
        aria-label={`Delete ${treatment.name}`}
      >
        <DeleteIcon />
      </button>
    </div>
  </div>
);

const DetailItem: React.FC<{ label: string; children: React.ReactNode }> = ({ label, children }) => (
  <div>
    <p className="block text-sm font-medium text-gray-500 dark:text-slate-400">{label}</p>
    <div className="mt-1 text-gray-900 dark:text-slate-100 bg-gray-50 dark:bg-slate-700/50 p-3 rounded-md">
      {children}
    </div>
  </div>
);

const TreatmentFormModal: React.FC<{ treatment: Treatment | null; onSave: (data: FormData) => void; onClose: () => void }> = ({ treatment, onSave, onClose }) => {
  const [formData, setFormData] = useState({
    treatment_name: treatment?.name || '',
    category: treatment?.category || '',
    description: treatment?.shortDescription || '',
    photo_url: treatment?.imageUrl || '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.photo_url && !treatment) {
      alert('Please provide an image URL for the new treatment.');
      return;
    }
    setIsSubmitting(true);
    const data = new FormData();
    data.append('treatment_name', formData.treatment_name);
    data.append('category', formData.category);
    data.append('description', formData.description);
    data.append('photo_url', formData.photo_url);
    try {
      await onSave(data);
    } catch (error) {
      console.error('Save error:', error);
      alert('Failed to save treatment. Check console for details.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div className="bg-white dark:bg-slate-800 rounded-lg shadow-xl w-full max-w-lg max-h-[90vh] flex flex-col" onClick={e => e.stopPropagation()}>
        <div className="flex justify-between items-center p-4 border-b dark:border-slate-700">
          <h2 className="text-xl font-bold text-brand-dark dark:text-slate-100">
            {treatment ? 'Edit Treatment' : 'Add New Treatment'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 rounded-full text-gray-500 hover:bg-gray-100 dark:text-slate-400 dark:hover:bg-slate-700"
            aria-label="Close modal"
          >
            <CloseIcon />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="overflow-y-auto p-6 space-y-4">
          <div>
            <label htmlFor="treatment_name" className="block text-sm font-medium text-gray-700 dark:text-slate-300">
              Name
            </label>
            <input
              type="text"
              name="treatment_name"
              id="treatment_name"
              value={formData.treatment_name}
              onChange={handleChange}
              required
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm dark:bg-slate-700 dark:border-slate-600"
            />
          </div>
          <div>
            <label htmlFor="category" className="block text-sm font-medium text-gray-700 dark:text-slate-300">
              Category
            </label>
            <input
              type="text"
              name="category"
              id="category"
              value={formData.category}
              onChange={handleChange}
              required
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm dark:bg-slate-700 dark:border-slate-600"
            />
          </div>
          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 dark:text-slate-300">
              Description
            </label>
            <textarea
              name="description"
              id="description"
              value={formData.description}
              onChange={handleChange}
              rows={6}
              required
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm dark:bg-slate-700 dark:border-slate-600"
            ></textarea>
          </div>
          <div>
            <label htmlFor="photo_url" className="block text-sm font-medium text-gray-700 dark:text-slate-300">
              Image URL
            </label>
            <input
              type="text"
              name="photo_url"
              id="photo_url"
              value={formData.photo_url}
              onChange={handleChange}
              placeholder="Enter image URL (e.g., https://example.com/image.jpg)"
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm dark:bg-slate-700 dark:border-slate-600"
            />
            {formData.photo_url && (
              <img src={formData.photo_url} alt="Preview" className="mt-2 h-20 w-20 object-cover rounded" />
            )}
          </div>
          <div className="flex justify-end gap-4 pt-4 border-t dark:border-slate-700 mt-6">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium rounded-md border dark:border-slate-600 hover:bg-gray-50 dark:hover:bg-slate-700"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-4 py-2 text-sm font-medium text-white bg-[#BE8E94] rounded-md hover:bg-opacity-90 disabled:bg-gray-400"
            >
              {isSubmitting ? 'Saving...' : 'Save Treatment'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const TreatmentViewModal: React.FC<{ treatment: Treatment; onClose: () => void }> = ({ treatment, onClose }) => (
  <div
    className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 animate-fade-in"
    onClick={onClose}
    role="dialog"
    aria-modal="true"
  >
    <div className="bg-white dark:bg-slate-800 rounded-lg shadow-xl w-full max-w-lg max-h-[90vh] flex flex-col" onClick={e => e.stopPropagation()}>
      <div className="flex justify-between items-center p-4 border-b dark:border-slate-700">
        <h2 className="text-xl font-bold text-brand-dark dark:text-slate-100">Detail Treatment</h2>
        <button
          onClick={onClose}
          className="p-2 rounded-full text-gray-500 hover:bg-gray-100 dark:text-slate-400 dark:hover:bg-slate-700"
          aria-label="Close modal"
        >
          <CloseIcon />
        </button>
      </div>
      <div className="overflow-y-auto p-6 space-y-4">
        <img
          src={treatment.imageUrl}
          alt={treatment.name}
          className="w-full h-auto max-h-64 object-cover rounded-md mb-4 bg-slate-100 dark:bg-slate-700 p-2"
        />
        <DetailItem label="Name"><p>{treatment.name}</p></DetailItem>
        <DetailItem label="Category"><p>{treatment.category}</p></DetailItem>
        <DetailItem label="Description"><p className="whitespace-pre-line">{treatment.shortDescription}</p></DetailItem>
      </div>
      <div className="flex justify-end gap-4 p-4 border-t dark:border-slate-700 mt-auto">
        <button
          type="button"
          onClick={onClose}
          className="px-4 py-2 text-sm font-medium rounded-md border dark:border-slate-600 hover:bg-gray-50 dark:hover:bg-slate-700"
        >
          Close
        </button>
      </div>
    </div>
  </div>
);

// --- Main Page Component ---
const AdminTreatmentsPage: React.FC = () => {
  const [treatments, setTreatments] = useState<Treatment[]>([]);
  const [loading, setLoading] = useState(true);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [selectedTreatment, setSelectedTreatment] = useState<Treatment | null>(null);
  const [notification, setNotification] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  const fetchTreatments = useCallback(async () => {
    setLoading(true);
    try {
      const response = await fetch(`${PROXY_URL}${API_BASE_URL}/api/treatment/`);
      if (!response.ok) throw new Error('Failed to fetch treatments from the server.');
      const result: ApiTreatment[] = await response.json();
      if (!Array.isArray(result)) throw new Error('Invalid API response format.');
      setTreatments(mapApiToTreatment(result));
    } catch (error) {
      showNotification(error instanceof Error ? error.message : 'An unknown error occurred while fetching data.', 'error');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTreatments();
  }, [fetchTreatments]);

  const showNotification = (message: string, type: 'success' | 'error') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 5000);
  };

  const handleOpenEditModal = (treatment: Treatment | null = null) => {
    setSelectedTreatment(treatment);
    setIsEditModalOpen(true);
  };

  const handleOpenViewModal = (treatment: Treatment) => {
    setSelectedTreatment(treatment);
    setIsViewModalOpen(true);
  };

  const handleCloseModals = () => {
    setIsEditModalOpen(false);
    setIsViewModalOpen(false);
    setSelectedTreatment(null);
  };

  const handleSave = async (formData: FormData) => {
    const isEditing = !!selectedTreatment;
    const url = isEditing
      ? `${PROXY_URL}${API_BASE_URL}/api/treatment/update/${selectedTreatment.id}/`
      : `${PROXY_URL}${API_BASE_URL}/api/treatment/`;
    const method = 'POST';

    try {
      const response = await fetch(url, { method, body: formData });
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ message: `Failed to ${isEditing ? 'update' : 'create'} treatment.` }));
        throw new Error(errorData.message);
      }
      showNotification(`Treatment successfully ${isEditing ? 'updated' : 'created'}!`, 'success');
      handleCloseModals();
      fetchTreatments();
    } catch (error) {
      showNotification(error instanceof Error ? error.message : 'An unknown server error occurred.', 'error');
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this treatment? This action cannot be undone.')) return;
    try {
      console.log('Deleting ID:', id); // Debugging
      const response = await fetch(`${PROXY_URL}${API_BASE_URL}/api/treatment/delete/${id}/`, { method: 'DELETE' });
      if (response.status === 200 || response.ok) {
        const json = await response.json().catch(() => ({}));
        showNotification('Treatment removed successfully!', 'success');
        fetchTreatments();
      } else {
        const errorData = await response.json().catch(() => ({ message: 'Deletion failed.' }));
        throw new Error(errorData.message || 'Deletion failed.');
      }
    } catch (error) {
      showNotification(error instanceof Error ? error.message : 'An error occurred.', 'error');
      console.error('Delete error:', error); // Debugging
    }
  };

  return (
    <>
      <div className="relative bg-white dark:bg-slate-800 p-6 rounded-lg shadow-sm mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-2xl md:text-3xl text-brand-dark dark:text-slate-100 font-bold font-serif">Manajemen Treatment</h1>
          <p className="text-gray-500 dark:text-slate-400 mt-1">Tambah, edit, atau hapus data treatment di sini.</p>
        </div>
        <button
          onClick={() => handleOpenEditModal()}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#BE8E94] text-white text-sm font-semibold rounded-full hover:bg-opacity-90 transition-all duration-300 shadow-sm hover:shadow-md whitespace-nowrap"
        >
          <AddIcon />
          <span>Tambah Treatment</span>
        </button>
      </div>

      {notification && (
        <div
          className={`p-4 rounded-lg mb-6 text-sm ${
            notification.type === 'success'
              ? 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300'
              : 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300'
          }`}
        >
          {notification.message}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {loading ? (
          [...Array(8)].map((_, i) => <TreatmentCardSkeleton key={i} />)
        ) : (
          treatments.map(treatment => (
            <TreatmentCard
              key={treatment.id}
              treatment={treatment}
              onEdit={handleOpenEditModal}
              onDelete={handleDelete}
              onView={handleOpenViewModal}
            />
          ))
        )}
      </div>

      {isEditModalOpen && <TreatmentFormModal treatment={selectedTreatment} onSave={handleSave} onClose={handleCloseModals} />}
      {isViewModalOpen && selectedTreatment && <TreatmentViewModal treatment={selectedTreatment} onClose={handleCloseModals} />}
    </>
  );
};

export default AdminTreatmentsPage;