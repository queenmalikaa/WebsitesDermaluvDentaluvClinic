import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { treatments as allTreatments, products as allProducts } from '../data';
import TreatmentCard from '../components/TreatmentCard';
import ProductCard from '../components/ProductCard';
import type { Treatment, Product } from '../types';
import ItemDetailModal from '../components/ItemDetailModal';

// Skeleton components for loading state
const TreatmentCardSkeleton: React.FC = () => (
  <div className="bg-white rounded-md shadow overflow-hidden animate-pulse">
    <div className="bg-gray-200 w-full h-40 sm:h-48"></div>
    <div className="p-6">
      <div className="h-6 bg-gray-200 rounded w-3/4 mb-4"></div>
      <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
      <div className="h-4 bg-gray-200 rounded w-5/6"></div>
      <div className="mt-4 flex justify-end">
        <div className="h-10 w-24 bg-gray-200 rounded-full"></div>
      </div>
    </div>
  </div>
);

const ProductCardSkeleton: React.FC = () => (
  <div className="bg-white border border-gray-200 animate-pulse">
    <div className="relative overflow-hidden bg-gray-200 w-full h-56 sm:h-64"></div>
    <div className="p-4">
      <div className="h-6 bg-gray-200 rounded w-full mb-4"></div>
      <div className="h-5 bg-gray-200 rounded w-1/2"></div>
    </div>
  </div>
);


const SearchResults: React.FC = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';

  const [loading, setLoading] = useState(true);
  const [results, setResults] = useState<{ treatments: Treatment[], products: Product[] }>({ treatments: [], products: [] });
  // FIX: Add state to manage the selected item for the details modal.
  const [selectedItem, setSelectedItem] = useState<Product | Treatment | null>(null);

  useEffect(() => {
    setLoading(true);

    // Simulate a short delay for a better UX, as local search is instant
    const searchTimer = setTimeout(() => {
        if (!query) {
            setResults({ treatments: [], products: [] });
            setLoading(false);
            return;
        }

        const lowerCaseQuery = query.toLowerCase();

        const filteredTreatments = allTreatments.filter(
            t =>
                t.name.toLowerCase().includes(lowerCaseQuery) ||
                t.shortDescription.toLowerCase().includes(lowerCaseQuery) ||
                (t.longDescription && t.longDescription.toLowerCase().includes(lowerCaseQuery))
        );

        const filteredProducts = allProducts.filter(
            p =>
                p.name.toLowerCase().includes(lowerCaseQuery) ||
                p.description.toLowerCase().includes(lowerCaseQuery)
        );

        setResults({ treatments: filteredTreatments, products: filteredProducts });
        setLoading(false);
    }, 300); // 300ms delay

    return () => clearTimeout(searchTimer);

  }, [query]);

  const totalResults = results.treatments.length + results.products.length;

  // FIX: Handlers to open and close the item detail modal.
  const handleItemClick = (item: Product | Treatment) => {
    setSelectedItem(item);
  };
  
  const handleCloseModal = () => {
    setSelectedItem(null);
  };

  const renderContent = () => {
    if (loading) {
      return (
        <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[...Array(3)].map((_, i) => <TreatmentCardSkeleton key={`t-${i}`} />)}
            </div>
             <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 mt-12">
                {[...Array(4)].map((_, i) => <ProductCardSkeleton key={`p-${i}`} />)}
            </div>
        </>
      );
    }
    
    if (totalResults === 0) {
        return (
            <div className="text-center py-20">
                <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-16 w-16 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                <h3 className="mt-2 text-xl font-semibold text-brand-dark">No results found for "{query}"</h3>
                <p className="mt-1 text-gray-500">Try searching for something else.</p>
            </div>
        );
    }
    
    return (
        <>
            {results.treatments.length > 0 && (
                <section>
                    <h2 className="text-2xl font-serif font-bold text-brand-dark mb-6">Treatments ({results.treatments.length})</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {results.treatments.map(treatment => <TreatmentCard key={treatment.id} treatment={treatment} />)}
                    </div>
                </section>
            )}

            {results.products.length > 0 && (
                 <section className={results.treatments.length > 0 ? 'mt-16' : ''}>
                    <h2 className="text-2xl font-serif font-bold text-brand-dark mb-6">Products ({results.products.length})</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                        {/* FIX: Pass the onClick handler to the ProductCard component to open the modal. */}
                        {results.products.map(product => <ProductCard key={product.id} product={product} onClick={() => handleItemClick(product)} />)}
                    </div>
                </section>
            )}
        </>
    );
  }

  return (
    // FIX: Wrap the page in a React.Fragment to include the modal alongside the main content.
    <>
      <div className="bg-brand-secondary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-brand-dark">Search Results</h1>
            {!loading && query && <p className="mt-2 text-gray-600">Showing {totalResults} results for <span className="font-semibold text-brand-primary">"{query}"</span></p>}
          </div>
          
          {renderContent()}
        </div>
      </div>
      {/* FIX: Render the ItemDetailModal to show product details when an item is selected. */}
      <ItemDetailModal item={selectedItem} onClose={handleCloseModal} />
    </>
  );
};

export default SearchResults;