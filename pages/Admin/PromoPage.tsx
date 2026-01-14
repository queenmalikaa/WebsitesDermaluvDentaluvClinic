import React, { useState, useEffect, useCallback } from 'react';

// --- API Type Definition ---
interface ApiPromotion {
  promo_id: number;
  promo_name: string;
  description: string;
  photo_url: string;
  expiry_date: string;
}

// --- Internal Type ---
interface Promotion {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  expiryDate: string;
}

// --- Helper Functions & Components ---
const API_BASE_URL = 'https://api-ddc.bizpro.my.id';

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

const mapApiToPromo = (apiData: ApiPromotion[]): Promotion[] => {
  return apiData.map((p) => ({
    id: String(p.promo_id),
    name: p.promo_name,
    description: p.description,
    imageUrl: p.photo_url || 'https://via.placeholder.com/400x300.png?text=No+Image',
    expiryDate: new Date(p.expiry_date).toISOString().split('T')[0],
  }));
};

const PromoCardSkeleton: React.FC = () => (
  <div className="bg-white dark:bg-slate-800 rounded-lg shadow-sm overflow-hidden animate-pulse">
    <div className="w-full h-40 bg-slate-200 dark:bg-slate-700"></div>
    <div className="p-4">
      <div className="h-5 bg-slate-200 dark:bg-slate-700 rounded w-3/4 mb-2"></div>
      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-1/2"></div>
    </div>
    <div className="p-2 bg-slate-50 dark:bg-slate-800/50 h-10"></div>
  </div>
);

const PromoCard: React.FC<{
  promo: Promotion;
  onEdit: (p: Promotion) => void;
  onDelete: (id: string) => void;
  onView: (p: Promotion) => void;
}> = ({ promo, onEdit, onDelete, onView }) => (
  <div className="bg-white dark:bg-slate-800 rounded-lg shadow-sm overflow-hidden flex flex-col group">
    <img
      src={promo.imageUrl}
      alt={promo.name}
      className="w-full h-40 object-cover"
    />
    <div className="p-4 flex-grow flex flex-col">
      <h3 className="font-bold text-brand-dark dark:text-slate-100">{promo.name}</h3>
      <p className="text-xs text-gray-500 dark:text-slate-400 mt-2">
        Expires: {new Date(promo.expiryDate).toLocaleDateString('id-ID', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        })}
      </p>
    </div>
    <div className="p-2 bg-slate-50 dark:bg-slate-800/50 flex justify-end gap-2">
      <button
        onClick={() => onView(promo)}
        className="p-2 text-xs font-medium text-gray-600 bg-gray-100 rounded-md hover:bg-gray-200 dark:bg-slate-700 dark:text-slate-300 dark:hover:bg-slate-600"
        aria-label={`View ${promo.name}`}
      >
        <ViewIcon />
      </button>
      <button
        onClick={() => onEdit(promo)}
        className="p-2 text-xs font-medium text-blue-600 bg-blue-100 rounded-md hover:bg-blue-200 dark:bg-blue-900/50 dark:text-blue-400 dark:hover:bg-blue-900"
        aria-label={`Edit ${promo.name}`}
      >
        <EditIcon />
      </button>
      <button
        onClick={() => onDelete(promo.id)}
        className="p-2 text-xs font-medium text-red-600 bg-red-100 rounded-md hover:bg-red-200 dark:bg-red-900/50 dark:text-red-400 dark:hover:bg-red-900"
        aria-label={`Delete ${promo.name}`}
      >
        <DeleteIcon />
      </button>
    </div>
  </div>
);

const DetailItem: React.FC<{ label: string; children: React.ReactNode }> = ({
  label,
  children,
}) => (
  <div>
    <p className="block text-sm font-medium text-gray-500 dark:text-slate-400">
      {label}
    </p>
    <div className="mt-1 text-gray-900 dark:text-slate-100 bg-gray-50 dark:bg-slate-700/50 p-3 rounded-md">
      {children}
    </div>
  </div>
);

const PromoFormModal: React.FC<{
  promo: Promotion | null;
  onSave: (data: { promo_name: string; description: string; expiry_date: string; photo_url: string }) => void;
  onClose: () => void;
}> = ({ promo, onSave, onClose }) => {
  const [formData, setFormData] = useState({
    promo_name: promo?.name || '',
    description: promo?.description || '',
    expiry_date: promo?.expiryDate || '',
    photo_url: promo?.imageUrl || '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const today = new Date().toISOString().split('T')[0];
    if (new Date(formData.expiry_date) < new Date(today)) {
      alert('Expiry date cannot be in the past.');
      return;
    }
    if (!formData.promo_name || !formData.description || !formData.expiry_date) {
      alert('Please fill all required fields.');
      return;
    }
    onSave(formData);
  };

  return (
    <div
      className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="bg-white dark:bg-slate-800 rounded-lg shadow-xl w-full max-w-lg max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center p-4 border-b dark:border-slate-700">
          <h2 className="text-xl font-bold text-brand-dark dark:text-slate-100">
            {promo ? 'Edit Promo' : 'Add New Promo'}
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
            <label htmlFor="promo_name" className="block text-sm font-medium dark:text-slate-300">
              Name
            </label>
            <input
              type="text"
              id="promo_name"
              name="promo_name"
              value={formData.promo_name}
              onChange={handleChange}
              required
              className="mt-1 block w-full rounded-md dark:bg-slate-700 dark:border-slate-600"
            />
          </div>
          <div>
            <label htmlFor="expiry_date" className="block text-sm font-medium dark:text-slate-300">
              Expiry Date
            </label>
            <input
              type="date"
              id="expiry_date"
              name="expiry_date"
              value={formData.expiry_date}
              onChange={handleChange}
              required
              className="mt-1 block w-full rounded-md dark:bg-slate-700 dark:border-slate-600"
            />
          </div>
          <div>
            <label htmlFor="description" className="block text-sm font-medium dark:text-slate-300">
              Description
            </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={4}
              required
              className="mt-1 block w-full rounded-md dark:bg-slate-700 dark:border-slate-600"
            ></textarea>
          </div>
          <div>
            <label htmlFor="photo_url" className="block text-sm font-medium dark:text-slate-300">
              Image URL
            </label>
            <input
              type="text"
              id="photo_url"
              name="photo_url"
              value={formData.photo_url}
              onChange={handleChange}
              placeholder="Enter image URL"
              className="mt-1 block w-full rounded-md dark:bg-slate-700 dark:border-slate-600"
            />
            {formData.photo_url && (
              <img
                src={formData.photo_url}
                alt="Preview"
                className="mt-2 h-20 w-auto object-contain rounded"
              />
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
              className="px-4 py-2 text-sm font-medium text-white bg-[#BE8E94] rounded-md hover:bg-opacity-90"
            >
              Save Promo
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const PromoViewModal: React.FC<{ promo: Promotion; onClose: () => void }> = ({
  promo,
  onClose,
}) => (
  <div
    className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 animate-fade-in"
    onClick={onClose}
    role="dialog"
    aria-modal="true"
  >
    <div
      className="bg-white dark:bg-slate-800 rounded-lg shadow-xl w-full max-w-lg max-h-[90vh] flex flex-col"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="flex justify-between items-center p-4 border-b dark:border-slate-700">
        <h2 className="text-xl font-bold text-brand-dark dark:text-slate-100">
          Detail Promo
        </h2>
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
          src={promo.imageUrl}
          alt={promo.name}
          className="w-full h-auto max-h-64 object-cover rounded-md mb-4 bg-slate-100 dark:bg-slate-700 p-2"
        />
        <DetailItem label="Promo Name">
          <p>{promo.name}</p>
        </DetailItem>
        <DetailItem label="Expiry Date">
          <p>
            {new Date(promo.expiryDate).toLocaleDateString('id-ID', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </p>
        </DetailItem>
        <DetailItem label="Description">
          <p className="whitespace-pre-wrap">{promo.description}</p>
        </DetailItem>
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
const PromoPage: React.FC = () => {
  const [promos, setPromos] = useState<Promotion[]>([]);
  const [loading, setLoading] = useState(true);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [selectedPromo, setSelectedPromo] = useState<Promotion | null>(null);
  const [notification, setNotification] = useState<{
    message: string;
    type: 'success' | 'error';
  } | null>(null);

  const fetchPromos = useCallback(async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/api/promotions/`);
      if (!response.ok) throw new Error('Failed to fetch promos.');
      const result = await response.json();
      if (result.success && Array.isArray(result.data)) {
        const data: ApiPromotion[] = result.data;
        setPromos(mapApiToPromo(data));
      } else {
        throw new Error('Invalid API response format.');
      }
    } catch (error) {
      showNotification(
        error instanceof Error ? error.message : 'An unknown error occurred while fetching data.',
        'error'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPromos();
  }, [fetchPromos]);

  const showNotification = (message: string, type: 'success' | 'error') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 5000);
  };

  const handleOpenEditModal = (promo: Promotion | null = null) => {
    setSelectedPromo(promo);
    setIsEditModalOpen(true);
  };

  const handleOpenViewModal = (promo: Promotion) => {
    setSelectedPromo(promo);
    setIsViewModalOpen(true);
  };

  const handleCloseModals = () => {
    setIsEditModalOpen(false);
    setIsViewModalOpen(false);
    setSelectedPromo(null);
  };

  const handleSave = async (formData: {
    promo_name: string;
    description: string;
    expiry_date: string;
    photo_url: string;
  }) => {
    const isEditing = !!selectedPromo;
    const url = isEditing
      ? `${API_BASE_URL}/api/promotions/${selectedPromo.id}`
      : `${API_BASE_URL}/api/promotions/`;
    const method = isEditing ? 'PUT' : 'POST';

    try {
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const result = await response.json().catch(() => ({
        message: `Server returned non-JSON response with status ${response.status}`,
        success: false,
      }));
      if (!response.ok || (result.success !== undefined && !result.success)) {
        throw new Error(
          result.message || `Failed to ${isEditing ? 'update' : 'create'} promotion.`
        );
      }
      showNotification(
        `Promotion successfully ${isEditing ? 'updated' : 'created'}!`,
        'success'
      );
      handleCloseModals();
      fetchPromos();
    } catch (error) {
      showNotification(
        error instanceof Error ? error.message : 'An unknown server error occurred.',
        'error'
      );
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this promotion?')) {
      return;
    }
    try {
      const response = await fetch(`${API_BASE_URL}/api/promotions/${id}`, {
        method: 'DELETE',
      });
      if (response.status === 200 || response.ok) {
        showNotification('Promotion successfully deleted!', 'success');
        fetchPromos();
      } else {
        const errorText = await response.text();
        throw new Error(
          `Failed to delete promotion. Status: ${response.status}, Message: ${
            errorText || 'No details'
          }`
        );
      }
    } catch (error) {
      showNotification(
        error instanceof Error ? error.message : 'A server error occurred during deletion.',
        'error'
      );
    }
  };

  return (
    <>
      <div className="relative bg-white dark:bg-slate-800 p-6 rounded-lg shadow-sm mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-2xl md:text-3xl text-brand-dark dark:text-slate-100 font-bold font-serif">
            Manajemen Promo
          </h1>
          <p className="text-gray-500 dark:text-slate-400 mt-1">
            Kelola semua promosi dan penawaran spesial.
          </p>
        </div>
        <button
          onClick={() => handleOpenEditModal()}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#BE8E94] text-white text-sm font-semibold rounded-full hover:bg-opacity-90 transition-all duration-300 shadow-sm hover:shadow-md whitespace-nowrap"
        >
          <AddIcon />
          <span>Tambah Promo</span>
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
          [...Array(8)].map((_, i) => <PromoCardSkeleton key={i} />)
        ) : promos.length > 0 ? (
          promos.map((promo) => (
            <PromoCard
              key={promo.id}
              promo={promo}
              onEdit={handleOpenEditModal}
              onDelete={handleDelete}
              onView={handleOpenViewModal}
            />
          ))
        ) : (
          <p className="text-center text-gray-500 dark:text-slate-400 col-span-full">
            No promotions available.
          </p>
        )}
      </div>

      {isEditModalOpen && (
        <PromoFormModal promo={selectedPromo} onSave={handleSave} onClose={handleCloseModals} />
      )}
      {isViewModalOpen && selectedPromo && (
        <PromoViewModal promo={selectedPromo} onClose={handleCloseModals} />
      )}
    </>
  );
};

export default PromoPage;