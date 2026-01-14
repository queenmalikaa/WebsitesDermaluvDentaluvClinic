import React, { useState, useEffect, useCallback } from 'react';
import type { Product } from '../../types';

// --- API Type Definition ---
interface ApiProduct {
  product_id: number;
  product_name: string;
  category: string;
  description: string;
  photo_url: string;
  price: string;
}

// --- Helper Functions & Components ---
const API_BASE_URL = 'https://api-ddc.bizpro.my.id';

const createFullImageUrl = (path: string): string => {
  if (!path) return 'https://via.placeholder.com/400x300.png?text=Image+Not+Found';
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

const formatCurrency = (amount: number) => `Rp${amount.toLocaleString('id-ID')}`;

const mapApiToProduct = (apiData: ApiProduct[]): Product[] => {
  return apiData.map(p => ({
    id: String(p.product_id),
    name: p.product_name.trim(),
    category: p.category,
    description: p.description,
    price: parseFloat(p.price) || 0,
    imageUrl: createFullImageUrl(p.photo_url),
  }));
};

const ProductCardSkeleton: React.FC = () => (
  <div className="bg-white dark:bg-slate-800 rounded-lg shadow-sm overflow-hidden animate-pulse">
    <div className="w-full h-40 bg-slate-200 dark:bg-slate-700"></div>
    <div className="p-4">
      <div className="h-5 bg-slate-200 dark:bg-slate-700 rounded w-3/4 mb-2"></div>
      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-1/2"></div>
    </div>
    <div className="p-2 bg-slate-50 dark:bg-slate-800/50 h-10"></div>
  </div>
);

const ProductCard: React.FC<{
  product: Product;
  onEdit: (p: Product) => void;
  onDelete: (id: string) => void;
  onView: (p: Product) => void;
}> = ({ product, onEdit, onDelete, onView }) => (
  <div className="bg-white dark:bg-slate-800 rounded-lg shadow-sm overflow-hidden flex flex-col group">
    <img src={product.imageUrl} alt={product.name} className="w-full h-40 object-cover" />
    <div className="p-4 flex-grow flex flex-col">
      <h3 className="font-bold text-brand-dark dark:text-slate-100">{product.name}</h3>
      <p className="text-sm text-gray-500 dark:text-slate-400">{product.category}</p>
      <p className="text-sm font-semibold text-red-500 mt-2">{formatCurrency(product.price)}</p>
    </div>
    <div className="p-2 bg-slate-50 dark:bg-slate-800/50 flex justify-end gap-2">
      <button
        onClick={() => onView(product)}
        className="p-2 text-xs font-medium text-gray-600 bg-gray-100 rounded-md hover:bg-gray-200 dark:bg-slate-700 dark:text-slate-300 dark:hover:bg-slate-600"
        aria-label={`View product ${product.name}`}
      >
        <ViewIcon />
      </button>
      <button
        onClick={() => onEdit(product)}
        className="p-2 text-xs font-medium text-blue-600 bg-blue-100 rounded-md hover:bg-blue-200 dark:bg-blue-900/50 dark:text-blue-400 dark:hover:bg-blue-900"
        aria-label={`Edit product ${product.name}`}
      >
        <EditIcon />
      </button>
      <button
        onClick={() => onDelete(product.id)}
        className="p-2 text-xs font-medium text-red-600 bg-red-100 rounded-md hover:bg-red-200 dark:bg-red-900/50 dark:text-red-400 dark:hover:bg-red-900"
        aria-label={`Delete product ${product.name}`}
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

const ProductFormModal: React.FC<{ product: Product | null; onSave: (data: { product_name: string; category: string; description: string; price: string; photo_url: string }) => void; onClose: () => void }> = ({ product, onSave, onClose }) => {
  const [formData, setFormData] = useState({
    product_name: product?.name || '',
    category: product?.category || '',
    description: product?.description || '',
    price: product?.price.toString() || '',
    photo_url: product?.imageUrl || '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const isValidUrl = (url: string) => {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.product_name || !formData.category || !formData.description || !formData.price) {
      alert('Please fill all required fields.');
      return;
    }
    if (formData.photo_url && !isValidUrl(formData.photo_url)) {
      alert('Please enter a valid image URL.');
      return;
    }
    setIsSubmitting(true);
    onSave(formData);
    setIsSubmitting(false);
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
            {product ? 'Edit Product' : 'Add New Product'}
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
            <label htmlFor="product_name" className="block text-sm font-medium text-gray-700 dark:text-slate-300">
              Name
            </label>
            <input
              type="text"
              id="product_name"
              name="product_name"
              value={formData.product_name}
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
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm dark:bg-slate-700 dark:border-slate-600"
            />
          </div>
          <div>
            <label htmlFor="price" className="block text-sm font-medium text-gray-700 dark:text-slate-300">
              Price
            </label>
            <input
              type="number"
              id="price"
              name="price"
              value={formData.price}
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
              id="description"
              name="description"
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
              id="photo_url"
              name="photo_url"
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
              {isSubmitting ? 'Saving...' : 'Save Product'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const ProductViewModal: React.FC<{ product: Product; onClose: () => void }> = ({ product, onClose }) => (
  <div
    className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 animate-fade-in"
    onClick={onClose}
    role="dialog"
    aria-modal="true"
  >
    <div className="bg-white dark:bg-slate-800 rounded-lg shadow-xl w-full max-w-lg max-h-[90vh] flex flex-col" onClick={e => e.stopPropagation()}>
      <div className="flex justify-between items-center p-4 border-b dark:border-slate-700">
        <h2 className="text-xl font-bold text-brand-dark dark:text-slate-100">Detail Produk</h2>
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
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-auto max-h-64 object-cover rounded-md mb-4 bg-slate-100 dark:bg-slate-700 p-2"
        />
        <DetailItem label="Name"><p>{product.name}</p></DetailItem>
        <DetailItem label="Category"><p>{product.category}</p></DetailItem>
        <DetailItem label="Price"><p>{formatCurrency(product.price)}</p></DetailItem>
        <DetailItem label="Description"><p className="whitespace-pre-line">{product.description}</p></DetailItem>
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
const ProductsPage: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [notification, setNotification] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError(null);
    let attempt = 0;
    const maxAttempts = 3;

    while (attempt < maxAttempts) {
      try {
        console.log(`Fetching attempt ${attempt + 1} from: ${API_BASE_URL}/api/products/`);
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 5000); // Timeout 5 detik

        const response = await fetch(`${API_BASE_URL}/api/products/`, {
          signal: controller.signal,
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        });
        clearTimeout(timeoutId);
        console.log('Response status:', response.status);

        if (!response.ok) {
          const errorText = await response.text();
          throw new Error(`Failed to fetch products. Status: ${response.status}, Message: ${errorText || 'No details'}`);
        }

        const result = await response.json();
        console.log('Raw data:', result);

        if (Array.isArray(result)) {
          setProducts(mapApiToProduct(result));
        } else if (result.data && Array.isArray(result.data)) {
          setProducts(mapApiToProduct(result.data));
        } else {
          throw new Error('Invalid API response format. Expected an array or object with "data" array.');
        }
        break;
      } catch (error) {
        attempt++;
        if (attempt === maxAttempts || !(error instanceof Error && error.name === 'AbortError')) {
          console.error('Fetch error:', error);
          const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred while fetching data.';
          setError(errorMessage);
          showNotification(errorMessage, 'error');
          break;
        }
        console.log(`Retrying... Attempt ${attempt + 1} of ${maxAttempts}`);
        await new Promise(resolve => setTimeout(resolve, 1000 * attempt));
      } finally {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    console.log('Effect triggered');
    fetchProducts();
  }, [fetchProducts]);

  const showNotification = (message: string, type: 'success' | 'error') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 5000);
  };

  const handleOpenEditModal = (product: Product | null = null) => {
    setSelectedProduct(product);
    setIsEditModalOpen(true);
  };

  const handleOpenViewModal = (product: Product) => {
    setSelectedProduct(product);
    setIsViewModalOpen(true);
  };

  const handleCloseModals = () => {
    setIsEditModalOpen(false);
    setIsViewModalOpen(false);
    setSelectedProduct(null);
  };

  const handleSave = async (formData: { product_name: string; category: string; description: string; price: string; photo_url: string }) => {
    const isEditing = !!selectedProduct;
    const url = isEditing ? `${API_BASE_URL}/api/products/${selectedProduct.id}` : `${API_BASE_URL}/api/products/`; // Hapus trailing slash untuk PUT
    const method = isEditing ? 'PUT' : 'POST';

    try {
      console.log(`Sending ${method} request to: ${url}`, formData);
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 10000); // Timeout 10 detik

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          ...(isEditing ? { product_id: parseInt(selectedProduct.id) } : {}), // Tambahkan product_id hanya untuk edit
          product_name: formData.product_name,
          category: formData.category,
          description: formData.description,
          price: parseFloat(formData.price) || 0,
          photo_url: formData.photo_url || '',
        }),
        signal: controller.signal,
      });
      clearTimeout(timeoutId);
      console.log('Response status:', response.status);

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Failed to ${isEditing ? 'update' : 'create'} product. Status: ${response.status}, Message: ${errorText || 'No details'}`);
      }

      const result = await response.json();
      console.log('Response data:', result);
      showNotification(`Product successfully ${isEditing ? 'updated' : 'created'}!`, 'success');
      handleCloseModals();
      fetchProducts();
    } catch (error) {
      console.error('Save error:', error);
      showNotification(error instanceof Error ? error.message : 'An unknown server error occurred.', 'error');
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this product? This action cannot be undone.')) return;
    try {
      const response = await fetch(`${API_BASE_URL}/api/products/${id}`, { method: 'DELETE' });
      if (response.status === 200 || response.ok) {
        showNotification('Product successfully deleted!', 'success');
        fetchProducts();
      } else {
        const errorText = await response.text();
        throw new Error(`Failed to delete product. Status: ${response.status}, Message: ${errorText || 'No details'}`);
      }
    } catch (error) {
      showNotification(error instanceof Error ? error.message : 'An error occurred.', 'error');
    }
  };

  return (
    <>
      <div className="relative bg-white dark:bg-slate-800 p-6 rounded-lg shadow-sm mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-2xl md:text-3xl text-brand-dark dark:text-slate-100 font-bold font-serif">Manajemen Produk</h1>
          <p className="text-gray-500 dark:text-slate-400 mt-1">Tambah, edit, atau hapus data produk di sini.</p>
        </div>
        <button
          onClick={() => handleOpenEditModal()}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#BE8E94] text-white text-sm font-semibold rounded-full hover:bg-opacity-90 transition-all duration-300 shadow-sm hover:shadow-md whitespace-nowrap"
        >
          <AddIcon />
          <span>Tambah Produk</span>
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

      {error && (
        <div className="p-4 rounded-lg mb-6 text-sm bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300">
          Error: {error}. Please check the server or try again later.
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {loading ? (
          [...Array(8)].map((_, i) => <ProductCardSkeleton key={i} />)
        ) : products.length > 0 ? (
          products.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onEdit={handleOpenEditModal}
              onDelete={handleDelete}
              onView={handleOpenViewModal}
            />
          ))
        ) : (
          <p className="text-center text-gray-500 dark:text-slate-400 col-span-full">
            No products available.
          </p>
        )}
      </div>

      {isEditModalOpen && <ProductFormModal product={selectedProduct} onSave={handleSave} onClose={handleCloseModals} />}
      {isViewModalOpen && selectedProduct && <ProductViewModal product={selectedProduct} onClose={handleCloseModals} />}
    </>
  );
};

export default ProductsPage;