import React from 'react';
import { Link } from 'react-router-dom';
import type { Treatment, Product } from '../types';

const formatCurrency = (amount: number) => `Rp${amount.toLocaleString('id-ID')}`;

// Shopee Icon Component
const ShopeeIcon = () => (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg">
        <path d="M216.8 116.3c-2.3-3.1-5.9-5-9.7-5H168V83.6c0-11.2-9-20.2-20.2-20.2h-11.3c-11.2 0-20.2 9-20.2 20.2v27.7H76.8c-3.8 0-7.4 1.9-9.7 5L28.8 174.6c-2.3 3.1-2.9 7.2-1.4 10.9 1.4 3.7 4.9 6.2 8.9 6.2H75c5.3 0 9.8-3.9 10.8-9.1l4.1-21.2c1-5.1 5.7-8.9 10.9-8.9h48.4c5.2 0 9.8 3.7 10.9 8.9l4.1 21.2c1 5.2 5.5 9.1 10.8 9.1h38.7c4 0 7.4-2.5 8.9-6.2 1.4-3.7.8-7.8-1.5-10.9l-38.3-58.3zM136.5 83.6c0-5.6 4.6-10.2 10.2-10.2h11.3c5.6 0 10.2 4.6 10.2 10.2v22.7h-31.7V83.6z" />
    </svg>
);


interface ItemDetailModalProps {
    item: Treatment | Product | null;
    onClose: () => void;
    closeSearch?: () => void;
}

const ItemDetailModal: React.FC<ItemDetailModalProps> = ({ item, onClose, closeSearch }) => {
  if (!item) return null;

  const isTreatment = 'shortDescription' in item;
  const product = item as Product;

  const handleNavigate = () => {
    onClose();
    if (closeSearch) {
        closeSearch();
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black/60 z-[110] flex items-center justify-center p-4 animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center p-4 border-b">
          <h2 id="modal-title" className="text-xl font-serif font-bold text-brand-dark">
            {item.name}
          </h2>
          <button
            onClick={onClose}
            className="p-2 rounded-full text-gray-500 hover:bg-gray-100"
            aria-label="Close modal"
          >
            <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="overflow-y-auto p-6">
          <div className="grid md:grid-cols-2 gap-6 items-start">
            <div className="bg-gray-50 rounded-md p-2">
                <img src={item.imageUrl} alt={item.name} className="w-full h-auto object-contain rounded-md aspect-square" />
            </div>
            <div>
              <span className="inline-block bg-brand-primary/10 text-brand-primary text-xs font-semibold px-3 py-1 rounded-full mb-3">
                {item.category}
              </span>
              <p className="text-gray-600 leading-relaxed">
                {isTreatment ? ((item as Treatment).longDescription || (item as Treatment).shortDescription) : (item as Product).description}
              </p>
              
              {item.price && (
                <div className="mt-4">
                  <p className="text-2xl font-bold text-brand-dark">{formatCurrency(item.price)}</p>
                  {/* FIX: Add a `typeof` check to ensure `item.originalPrice` is a number before passing to formatCurrency. */}
                  {'originalPrice' in item && typeof item.originalPrice === 'number' && item.originalPrice && (
                    <p className="text-gray-500 line-through">{formatCurrency(item.originalPrice)}</p>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="p-4 bg-gray-50 border-t mt-auto">
          {isTreatment ? (
            <Link
              to="/contact"
              onClick={handleNavigate}
              className="w-full text-center block px-6 py-3 bg-brand-primary text-white font-semibold rounded-full hover:bg-opacity-90 transition-colors"
            >
              Buat Reservasi
            </Link>
          ) : product.shopeeUrl ? (
             <a
              href={product.shopeeUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleNavigate}
              className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-orange-500 text-white font-semibold rounded-full hover:bg-opacity-90 transition-colors"
            >
              <ShopeeIcon />
              Beli di Shopee
            </a>
          ) : (
             <Link
              to="/contact"
              onClick={handleNavigate}
              className="w-full text-center block px-6 py-3 bg-brand-primary text-white font-semibold rounded-full hover:bg-opacity-90 transition-colors"
            >
              Tanya/Pesan Produk
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default ItemDetailModal;
