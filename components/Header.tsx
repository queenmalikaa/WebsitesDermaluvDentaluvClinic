import React, { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import SearchBar from './SearchBar';
import type { Treatment, Product } from '../types';
import ItemDetailModal from './ItemDetailModal';
import { treatments as fallbackTreatments, products as fallbackProducts } from '../data';

// --- Type Definitions for API data ---
interface ApiTreatment {
  id: number;
  treatment_name: string;
  category: string;
  description: string;
  photo_url: string;
}

interface ApiProduct {
  product_id: number;
  product_name: string;
  category: string;
  description: string;
  photo_url: string;
  price: string;
}

// --- Helper to construct full image URL ---
const createFullImageUrl = (path: string): string => {
    if (!path || typeof path !== 'string') {
        return 'https://via.placeholder.com/400x300.png?text=Image+Not+Found';
    }
    // If it's already a full URL, just return it.
    if (path.startsWith('http')) {
        return path;
    }
    // Otherwise, assume it's a relative path from the API base.
    const apiBaseUrl = 'https://api-ddc.bizpro.my.id';
    try {
        return new URL(path, apiBaseUrl).href;
    } catch (e) {
        return path; // Fallback
    }
};


const navLinks = [
  { name: 'Beranda', path: '/' },
  { name: 'Treatment', path: '/treatments' },
  { name: 'Produk', path: '/products' },
  { name: 'Promo', path: '/promos' },
  { name: 'Before/After', path: '/before-after' },
  { name: 'Klinik Kami', path: '/clinics' },
];

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isSearchVisible, setIsSearchVisible] = useState(false);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<{ treatments: Treatment[]; products: Product[] }>({ treatments: [], products: [] });
  const [selectedItem, setSelectedItem] = useState<Treatment | Product | null>(null);

  // State for API data
  const [searchableTreatments, setSearchableTreatments] = useState<Treatment[]>([]);
  const [searchableProducts, setSearchableProducts] = useState<Product[]>([]);
  const [isLoadingSearchData, setIsLoadingSearchData] = useState(true);

  // Effect to fetch all treatments and products for the search index
  useEffect(() => {
    const fetchSearchData = async () => {
      setIsLoadingSearchData(true);
      const apiBaseUrl = 'https://api-ddc.bizpro.my.id';
      const proxyUrl = 'https://cors.eu.org/';

      try {
        const [treatmentsResponse, productsResponse] = await Promise.all([
          fetch(`${proxyUrl}${apiBaseUrl}/api/treatment/`),
          fetch(`${proxyUrl}${apiBaseUrl}/api/products/`)
        ]);

        // Process Treatments
        if (treatmentsResponse.ok) {
          const treatmentsData: ApiTreatment[] = await treatmentsResponse.json();
          if (Array.isArray(treatmentsData)) {
            const mappedTreatments: Treatment[] = treatmentsData.map(t => ({
              id: String(t.id),
              name: t.treatment_name.trim(),
              category: t.category,
              shortDescription: t.description,
              longDescription: t.description,
              imageUrl: createFullImageUrl(t.photo_url),
            }));
            setSearchableTreatments(mappedTreatments);
          } else {
             console.warn('API for treatments returned invalid data format, using local fallback data.');
             setSearchableTreatments(fallbackTreatments);
          }
        } else {
          console.warn('API for treatments failed, using local fallback data.', treatmentsResponse.statusText);
          setSearchableTreatments(fallbackTreatments);
        }

        // Process Products
        if (productsResponse.ok) {
            const productsResult = await productsResponse.json();
            
            if (productsResult && productsResult.success && Array.isArray(productsResult.data)) {
                const productsData: ApiProduct[] = productsResult.data;
                 const mappedProducts: Product[] = productsData.map(p => {
                    return {
                        id: String(p.product_id),
                        name: p.product_name,
                        description: p.description,
                        imageUrl: createFullImageUrl(p.photo_url),
                        category: p.category.trim() || 'Uncategorized',
                        price: parseFloat(p.price),
                        shopeeUrl: 'http://shopee.co.id/dermaluv', // Default Shopee URL
                    };
                });
                setSearchableProducts(mappedProducts);
            } else {
                console.warn('API for products returned invalid data format, using local fallback data.');
                setSearchableProducts(fallbackProducts);
            }
        } else {
          console.warn('API for products failed, using local fallback data.', productsResponse.statusText);
          setSearchableProducts(fallbackProducts);
        }

      } catch (error) {
        console.warn("Network error while fetching search data. Using local fallback data.", error);
        setSearchableTreatments(fallbackTreatments);
        setSearchableProducts(fallbackProducts);
      } finally {
        setIsLoadingSearchData(false);
      }
    };

    fetchSearchData();
  }, []);

  // Debounced search effect
  useEffect(() => {
    if (!isSearchVisible) return;

    const handler = setTimeout(() => {
      if (query.trim() === '') {
        setResults({ treatments: [], products: [] });
        return;
      }

      const lowerCaseQuery = query.toLowerCase();

      const filteredTreatments = searchableTreatments.filter(
        t =>
          t.name.toLowerCase().includes(lowerCaseQuery) ||
          t.shortDescription.toLowerCase().includes(lowerCaseQuery) ||
          (t.longDescription && t.longDescription.toLowerCase().includes(lowerCaseQuery))
      );

      const filteredProducts = searchableProducts.filter(
        p =>
          p.name.toLowerCase().includes(lowerCaseQuery) ||
          p.description.toLowerCase().includes(lowerCaseQuery)
      );

      setResults({ treatments: filteredTreatments, products: filteredProducts });
    }, 250); // 250ms debounce

    return () => {
      clearTimeout(handler);
    };
  }, [query, isSearchVisible, searchableTreatments, searchableProducts]);

  const handleCloseSearch = () => {
    setIsSearchVisible(false);
    setQuery('');
  };
  
  const handleOpenSearch = () => {
    setIsSearchVisible(true);
  }
  
  const handleResultClick = (item: Treatment | Product) => {
    setSelectedItem(item);
  };

  const handleCloseModal = () => {
    setSelectedItem(null);
  };

  const SearchIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
  );

  const CloseIcon = () => (
    <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
    </svg>
  );

  // FIX: Explicitly type SearchResultItem as a React Function Component (React.FC)
  // This helps TypeScript understand that it's a React component that can accept special props like 'key', resolving the error.
  const SearchResultItem: React.FC<{ item: Treatment | Product; onClick: (item: Treatment | Product) => void }> = ({ item, onClick }) => {
    return (
        <button 
            type="button"
            onClick={() => onClick(item)}
            className="flex items-center p-3 -mx-3 rounded-lg hover:bg-gray-100 transition-colors duration-200 text-left w-full"
        >
            <img src={item.imageUrl} alt={item.name} className="h-16 w-16 object-contain bg-gray-50 rounded-md flex-shrink-0 mr-4 border"/>
            <div>
                <p className="font-semibold text-brand-dark">{item.name}</p>
                <p className="text-sm text-gray-500">
                    {'shortDescription' in item ? item.shortDescription : item.description}
                </p>
            </div>
        </button>
    )
  };


  return (
    <>
      <header className="bg-white/95 backdrop-blur-lg shadow-md sticky top-0 z-50 transition-all duration-300">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex-shrink-0">
              <NavLink to="/" className="flex items-center text-xl font-serif font-bold text-brand-dark hover:text-brand-primary transition-colors">
                <img 
                  src="https://img.ws.mms.shopee.co.id/id-11134233-7ras9-m0yrbrdn2i8l66" 
                  alt="Dermaluv & Dentaluv Logo" 
                  className="h-14 w-14 rounded-full mr-3 object-cover" 
                />
                <span className="hidden sm:inline">Dermaluv & Dentaluv</span>
              </NavLink>
            </div>
            
            <nav className="hidden lg:flex items-center space-x-2">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  className={({ isActive }) =>
                    `px-4 py-2 rounded-full text-sm font-semibold transition-colors duration-200 ${
                      isActive ? "bg-brand-primary/10 text-brand-primary" : "text-gray-600 hover:bg-gray-100 hover:text-brand-primary"
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
            </nav>

            <div className="hidden lg:flex items-center gap-2">
               <button 
                onClick={handleOpenSearch} 
                className="p-3 rounded-full text-gray-600 hover:bg-gray-100 hover:text-brand-primary transition-colors" 
                aria-label="Open search"
              >
                <SearchIcon />
              </button>
              <Link to="/contact" className="px-5 py-2.5 bg-brand-primary text-white text-sm font-semibold rounded-full hover:bg-opacity-90 transition-all duration-300 shadow-sm hover:shadow-md whitespace-nowrap">
                Kontak & Reservasi
              </Link>
            </div>

            <div className="lg:hidden flex items-center gap-2">
               <button 
                onClick={handleOpenSearch} 
                className="p-2 rounded-full text-gray-600 hover:bg-gray-100" 
                aria-label="Open search"
              >
                <SearchIcon />
              </button>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-gray-600 hover:text-brand-primary hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-brand-primary"
                aria-label="Open main menu"
              >
                <span className="sr-only">Open main menu</span>
                {isOpen ? (
                  <CloseIcon />
                ) : (
                  <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>

        {isOpen && (
          <div className="lg:hidden absolute w-full bg-white shadow-lg">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    `block px-3 py-2 rounded-md text-base font-medium transition-colors ${
                      isActive ? "bg-brand-primary/10 text-brand-primary" : "text-gray-700 hover:bg-gray-50 hover:text-brand-primary"
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
              <div className="px-2 pt-4 pb-2">
                <Link to="/contact" onClick={() => setIsOpen(false)} className="block w-full text-center px-5 py-2.5 bg-brand-primary text-white text-base font-semibold rounded-full hover:bg-opacity-90 transition-colors">
                  Kontak & Reservasi
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      {isSearchVisible && (
        <div className="fixed inset-0 bg-white z-[100] animate-fade-in">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col">
                <div className="flex items-center justify-between h-20 flex-shrink-0">
                    <div className="flex-shrink-0">
                         <NavLink to="/" onClick={handleCloseSearch} className="flex items-center text-xl font-serif font-bold text-brand-dark hover:text-brand-primary transition-colors">
                            <img 
                                src="https://img.ws.mms.shopee.co.id/id-11134233-7ras9-m0yrbrdn2i8l66" 
                                alt="Dermaluv & Dentaluv Logo" 
                                className="h-14 w-14 rounded-full mr-3 object-cover" 
                            />
                            <span className="hidden sm:inline">Dermaluv & Dentaluv</span>
                        </NavLink>
                    </div>
                    <button onClick={handleCloseSearch} className="p-2 rounded-full text-gray-600 hover:bg-gray-100" aria-label="Close search">
                        <CloseIcon />
                    </button>
                </div>
                <div className="flex-shrink-0 w-full max-w-3xl mx-auto">
                    <SearchBar query={query} onQueryChange={setQuery} />
                </div>
                <div className="flex-grow pt-6 pb-20 overflow-y-auto w-full max-w-3xl mx-auto">
                    {isLoadingSearchData && (
                        <div className="text-center text-gray-500 pt-16">
                            <p>Menyiapkan data pencarian...</p>
                        </div>
                    )}
                    {!isLoadingSearchData && query.trim() === '' && (
                        <div className="text-center text-gray-500 pt-16">
                            <p>Cari perawatan atau produk favorit Anda.</p>
                        </div>
                    )}
                    {!isLoadingSearchData && query.trim() !== '' && results.treatments.length === 0 && results.products.length === 0 && (
                        <div className="text-center text-gray-500 pt-16">
                            <p>Tidak ada hasil yang ditemukan untuk <span className="font-semibold text-brand-dark">"{query}"</span>.</p>
                        </div>
                    )}

                    {results.treatments.length > 0 && (
                        <div>
                            <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3">Treatments</h3>
                            <div className="space-y-1">
                                {results.treatments.map(t => <SearchResultItem key={`t-${t.id}`} item={t} onClick={handleResultClick} />)}
                            </div>
                        </div>
                    )}
                    {results.products.length > 0 && (
                        <div className={results.treatments.length > 0 ? 'mt-8' : ''}>
                            <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3">Produk</h3>
                             <div className="space-y-1">
                                {results.products.map(p => <SearchResultItem key={`p-${p.id}`} item={p} onClick={handleResultClick} />)}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
      )}
      <ItemDetailModal item={selectedItem} onClose={handleCloseModal} closeSearch={handleCloseSearch} />
    </>
  );
};

export default Header;