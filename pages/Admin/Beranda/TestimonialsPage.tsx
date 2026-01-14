import React, { useState, useEffect, useCallback } from 'react';

// --- TYPE DEFINITIONS ---
interface ApiReview {
  review_id: number;
  username: string;
  comment: string;
  photo_url: string;
  rating: number;
}

// --- API CONFIG ---
const API_BASE_URL = 'https://api-ddc.bizpro.my.id'; // Tanpa PROXY_URL

// --- ICONS ---
const AddIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" /></svg>;
const ViewIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>;
const EditIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.5L16.732 3.732z" /></svg>;
const DeleteIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>;
const CloseIcon = () => <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>;
const StarIcon: React.FC<{ filled: boolean }> = ({ filled }) => <svg className={`w-5 h-5 ${filled ? 'text-yellow-400' : 'text-gray-300'}`} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>;

const TestimonialsPage: React.FC = () => {
  const [reviews, setReviews] = useState<ApiReview[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [currentThread, setCurrentThread] = useState<ApiReview | null>(null);
  const [notification, setNotification] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false); // Ditambahkan di sini

  const fetchReviews = useCallback(async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/api/home_reviews/`);
      if (!response.ok) throw new Error('Failed to fetch testimonials.');

      const apiResponse = await response.json();
      let reviewsData: ApiReview[] = [];

      if (apiResponse && apiResponse.success && Array.isArray(apiResponse.data)) {
        reviewsData = apiResponse.data;
      } else if (Array.isArray(apiResponse)) {
        reviewsData = apiResponse;
      } else {
        console.warn('Received invalid data format for testimonials from API.');
      }
      setReviews(reviewsData);
    } catch (error) {
      showNotification(error instanceof Error ? error.message : 'An unknown error occurred.', 'error');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchReviews();
  }, [fetchReviews]);

  const showNotification = (message: string, type: 'success' | 'error') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 5000);
  };

  const handleOpenModal = (review: ApiReview | null = null) => {
    setCurrentThread(review);
    setIsModalOpen(true);
  };

  const handleOpenViewModal = (review: ApiReview) => {
    setCurrentThread(review);
    setIsViewModalOpen(true);
  };

  const handleCloseModals = () => {
    setIsModalOpen(false);
    setIsViewModalOpen(false);
    setCurrentThread(null);
  };

  const handleSave = async (formData: { username: string; comment: string; rating: number; photo_url?: string }) => {
    const isEditing = !!currentThread;
    const url = isEditing ? `${API_BASE_URL}/api/home_reviews/${currentThread.review_id}` : `${API_BASE_URL}/api/home_reviews/`;
    const method = isEditing ? 'PUT' : 'POST';

    if (!formData.username.trim()) {
      showNotification('Username is required.', 'error');
      return;
    }
    if (formData.rating < 1 || formData.rating > 5) {
      showNotification('Rating must be between 1 and 5.', 'error');
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: formData.username,
          comment: formData.comment,
          rating: formData.rating,
          photo_url: formData.photo_url || (currentThread?.photo_url || ''),
        }),
      });
      const json = await response.json().catch(() => ({}));

      if (!response.ok || json.success === false) {
        throw new Error(json.message || `Failed to ${isEditing ? 'update' : 'create'} testimonial.`);
      }

      showNotification(`Testimonial successfully ${isEditing ? 'updated' : 'created'}!`, 'success');
      handleCloseModals();
      fetchReviews();
    } catch (error) {
      showNotification(error instanceof Error ? error.message : 'An unknown server error occurred.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('Are you sure you want to delete this testimonial?')) return;
    try {
      const response = await fetch(`${API_BASE_URL}/api/home_reviews/${id}`, { method: 'DELETE' });
      const json = await response.json().catch(() => ({}));
      if (!response.ok && response.status !== 204) {
        throw new Error(json.message || 'Failed to delete entry.');
      }
      showNotification('Testimonial successfully deleted!', 'success');
      fetchReviews();
    } catch (error) {
      showNotification(error instanceof Error ? error.message : 'An error occurred during deletion.', 'error');
    }
  };

  return (
    <>
      <div className="relative bg-white dark:bg-slate-800 p-6 rounded-lg shadow-sm mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-2xl md:text-3xl text-brand-dark dark:text-slate-100 font-bold font-serif">Manajemen Testimonials</h1>
          <p className="text-gray-500 dark:text-slate-400 mt-1">Kelola testimoni pelanggan yang ditampilkan di beranda.</p>
        </div>
        <button onClick={() => handleOpenModal()} className="inline-flex items-center gap-2 px-5 py-2.5 bg-brand-primary text-white text-sm font-semibold rounded-full hover:bg-opacity-90 transition-all duration-300 shadow-sm hover:shadow-md whitespace-nowrap">
          <AddIcon />
          <span>Tambah Testimoni</span>
        </button>
      </div>

      {notification && (
        <div className={`p-4 rounded-lg mb-6 text-sm ${notification.type === 'success' ? 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300' : 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300'}`}>
          {notification.message}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          [...Array(3)].map((_, i) => <ReviewCardSkeleton key={i} />)
        ) : reviews.map(review => (
          <ReviewCard key={review.review_id} review={review} onEdit={handleOpenModal} onDelete={handleDelete} onView={handleOpenViewModal} />
        ))}
      </div>

      {isModalOpen && (
        <ReviewFormModal review={currentThread} onSave={handleSave} onClose={handleCloseModals} isSubmitting={isSubmitting} />
      )}
      {isViewModalOpen && currentThread && (
        <ReviewViewModal review={currentThread} onClose={handleCloseModals} />
      )}
    </>
  );
};

const ReviewCardSkeleton = () => (
  <div className="bg-white dark:bg-slate-800 rounded-lg shadow-sm p-5 animate-pulse">
    <div className="flex items-center mb-4">
      <div className="w-12 h-12 rounded-full bg-slate-200 dark:bg-slate-700"></div>
      <div className="ml-4 flex-1">
        <div className="h-5 bg-slate-200 dark:bg-slate-700 rounded w-3/4"></div>
      </div>
    </div>
    <div className="space-y-2">
      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded"></div>
      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-5/6"></div>
    </div>
  </div>
);

const ReviewCard: React.FC<{ review: ApiReview; onEdit: (r: ApiReview) => void; onDelete: (id: number) => void; onView: (r: ApiReview) => void; }> = ({ review, onEdit, onDelete, onView }) => (
  <div className="bg-white dark:bg-slate-800 rounded-lg shadow-sm p-5 flex flex-col h-full">
    <div className="flex items-start mb-4">
      <img src={review.photo_url} alt={review.username} className="w-12 h-12 rounded-full object-cover mr-4" />
      <div className="flex-1">
        <h3 className="font-bold text-brand-dark dark:text-slate-100">{review.username}</h3>
        <div className="flex items-center">{[...Array(5)].map((_, i) => <StarIcon key={i} filled={i < review.rating} />)}</div>
      </div>
    </div>
    <p className="text-sm text-gray-600 dark:text-slate-400 flex-grow">"{review.comment}"</p>
    <div className="pt-4 mt-4 border-t dark:border-slate-700 flex justify-end gap-2">
      <button onClick={() => onView(review)} className="p-2 text-xs font-medium text-gray-600 bg-gray-100 rounded-md hover:bg-gray-200 dark:bg-slate-700 dark:text-slate-300 dark:hover:bg-slate-600" aria-label={`View ${review.username}`}><ViewIcon /></button>
      <button onClick={() => onEdit(review)} className="p-2 text-xs font-medium text-blue-600 bg-blue-100 rounded-md hover:bg-blue-200 dark:bg-blue-900/50 dark:text-blue-400 dark:hover:bg-blue-900"><EditIcon /></button>
      <button onClick={() => onDelete(review.review_id)} className="p-2 text-xs font-medium text-red-600 bg-red-100 rounded-md hover:bg-red-200 dark:bg-red-900/50 dark:text-red-400 dark:hover:bg-red-900"><DeleteIcon /></button>
    </div>
  </div>
);

const ReviewFormModal: React.FC<{ review: ApiReview | null; onSave: (data: { username: string; comment: string; rating: number; photo_url?: string }) => void; onClose: () => void; isSubmitting: boolean; }> = ({ review, onSave, onClose, isSubmitting }) => {
  const [formData, setFormData] = useState({
    username: review?.username || '',
    comment: review?.comment || '',
    rating: review?.rating || 5,
    photo_url: review?.photo_url || '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    const newValue = name === 'rating' ? Math.max(1, Math.min(5, Number(value))) : value;
    setFormData(prev => ({ ...prev, [name]: newValue }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSave(formData);
  };

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 animate-fade-in" onClick={onClose}>
      <div className="bg-white dark:bg-slate-800 rounded-lg shadow-xl w-full max-w-lg" onClick={e => e.stopPropagation()}>
        <div className="flex justify-between items-center p-4 border-b dark:border-slate-700">
          <h2 className="text-xl font-bold">{review ? 'Edit Testimonial' : 'Add New Testimonial'}</h2>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-100"><CloseIcon /></button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
          <div>
            <label htmlFor="username" className="block text-sm font-medium text-gray-700 dark:text-slate-300">Name</label>
            <input type="text" name="username" value={formData.username} onChange={handleChange} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm dark:bg-slate-700 dark:border-slate-600" />
          </div>
          <div>
            <label htmlFor="comment" className="block text-sm font-medium text-gray-700 dark:text-slate-300">Quote</label>
            <textarea name="comment" value={formData.comment} onChange={handleChange} required rows={4} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm dark:bg-slate-700 dark:border-slate-600" />
          </div>
          <div>
            <label htmlFor="rating" className="block text-sm font-medium text-gray-700 dark:text-slate-300">Rating (1-5)</label>
            <input type="number" name="rating" value={formData.rating} onChange={handleChange} required min="1" max="5" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm dark:bg-slate-700 dark:border-slate-600" />
          </div>
          <div>
            <label htmlFor="photo_url" className="block text-sm font-medium text-gray-700 dark:text-slate-300">Photo URL</label>
            <input type="text" name="photo_url" value={formData.photo_url} onChange={handleChange} placeholder="https://..." className="mt-1 block w-full rounded-md border-gray-300 shadow-sm dark:bg-slate-700 dark:border-slate-600" />
            {formData.photo_url && <img src={formData.photo_url} alt="Preview" className="mt-2 h-16 w-16 object-cover rounded-full" />}
          </div>
          <div className="flex justify-end gap-4 pt-4 border-t dark:border-slate-700">
            <button type="button" onClick={onClose} className="px-4 py-2 rounded-md border">Cancel</button>
            <button type="submit" disabled={isSubmitting} className="px-4 py-2 text-white bg-brand-primary rounded-md disabled:bg-gray-400">
              {isSubmitting ? 'Saving...' : 'Save'}
            </button>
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

const ReviewViewModal: React.FC<{ review: ApiReview; onClose: () => void; }> = ({ review, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 animate-fade-in" onClick={onClose} role="dialog" aria-modal="true">
      <div className="bg-white dark:bg-slate-800 rounded-lg shadow-xl w-full max-w-lg max-h-[90vh] flex flex-col" onClick={e => e.stopPropagation()}>
        <div className="flex justify-between items-center p-4 border-b dark:border-slate-700">
          <h2 className="text-xl font-bold text-brand-dark dark:text-slate-100">Detail Testimoni</h2>
          <button onClick={onClose} className="p-2 rounded-full text-gray-500 hover:bg-gray-100 dark:text-slate-400 dark:hover:bg-slate-700" aria-label="Close modal"><CloseIcon /></button>
        </div>
        <div className="overflow-y-auto p-6 space-y-4">
          <img src={review.photo_url} alt={review.username} className="w-24 h-24 object-cover rounded-full mb-4 bg-slate-100 dark:bg-slate-700 p-1 mx-auto" />
          <DetailItem label="Username"><p>{review.username}</p></DetailItem>
          <DetailItem label="Rating">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => <StarIcon key={i} filled={i < review.rating} />)}
              <span className="ml-2 text-sm text-gray-600 dark:text-slate-400">({review.rating} out of 5)</span>
            </div>
          </DetailItem>
          <DetailItem label="Comment"><p className="whitespace-pre-wrap">{review.comment}</p></DetailItem>
        </div>
        <div className="flex justify-end gap-4 p-4 border-t dark:border-slate-700 mt-auto">
          <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium rounded-md border dark:border-slate-600 hover:bg-gray-50 dark:hover:bg-slate-700">Close</button>
        </div>
      </div>
    </div>
  );
};

export default TestimonialsPage;