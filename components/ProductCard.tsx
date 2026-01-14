import React from 'react';
import type { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onClick: () => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onClick }) => {
  const formatCurrency = (amount: number) => {
    return `Rp${amount.toLocaleString('id-ID')}`;
  };

  return (
    <button type="button" onClick={onClick} className="bg-white border border-gray-200 text-left group w-full transition-shadow hover:shadow-lg rounded-lg overflow-hidden">
      <div className="relative overflow-hidden bg-gray-50">
        <img 
          src={product.imageUrl} 
          alt={product.name} 
          className="w-full h-56 sm:h-64 object-contain transition-transform duration-300 ease-in-out group-hover:scale-105 p-2" 
          loading="lazy" 
        />
      </div>
      <div className="p-4">
        <h3 className="text-md text-brand-dark h-16 leading-tight font-semibold">{product.name}</h3>
        <div className="mt-2 flex items-baseline space-x-2">
          <p className="text-red-500 font-bold">{formatCurrency(product.price)}</p>
        </div>
      </div>
    </button>
  );
};

export default ProductCard;