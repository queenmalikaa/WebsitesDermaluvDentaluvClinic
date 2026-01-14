

import React, { useState, useEffect, useMemo } from 'react';

// --- Type Definitions ---

interface ApiPromotion {
  promo_id: number;
  promo_name: string;
  description: string;
  photo_url: string;
  created_at: string;
  expiry_date: string;
}

type PromoCategory = 'Bulanan' | 'Mingguan';

// --- Fallback Data ---
const fallbackPromos: ApiPromotion[] = [
    { promo_id: 1, promo_name: "Special Gebyar promo kemerdekaan", description: "Discount up to 80% \nMari rayakan kemerdekaan dengan merawat diri dan pancarkan kecantikanmu dari dalam dan luar. ", expiry_date: "Tue, 30 Sep 2025 00:00:00 GMT", photo_url: "https://ik.imagekit.io/rlfrjbznm/ddc1.jpg?updatedAt=1757654196383", created_at: "Tue, 09 Sep 2025 12:22:18 GMT" },
    { promo_id: 2, promo_name: "June Promo", description: "Jangan biarkan juni berlalu tanpa nikmatin promo facial dari kami", expiry_date: "Wed, 15 Oct 2025 00:00:00 GMT", photo_url: "https://ik.imagekit.io/rlfrjbznm/ddc2.jpg?updatedAt=1757657245567", created_at: "Tue, 09 Sep 2025 12:22:18 GMT" },
    { promo_id: 3, promo_name: "Promo Hari Raya!", description: "\nHari Raya telah tiba. Mari kita nikmati treatment kecantikan untuk lebih cerah dan bersinar.", expiry_date: "Fri, 31 Oct 2025 00:00:00 GMT", photo_url: "https://ik.imagekit.io/rlfrjbznm/ddc3.jpg?updatedAt=1757657291990", created_at: "Tue, 09 Sep 2025 12:22:18 GMT" },
    { promo_id: 4, promo_name: "SENJA \n\nSEPTEMBER DISKONYA MANJA\n", description: "Mimpi punya kulit glowing bebas kusam ?\nDapatkan perawatan profesional diklinik kami", expiry_date: "Sun, 28 Sep 2025 00:00:00 GMT", photo_url: "https://ik.imagekit.io/rlfrjbznm/ddc4.jpg?updatedAt=1757657335677", created_at: "Tue, 09 Sep 2025 12:22:18 GMT" },
    { promo_id: 5, promo_name: "One Place For Perfect Beauty", description: "Saatnya manjakan diri tanpa bikin kantong khawatir !", expiry_date: "Wed, 05 Nov 2025 00:00:00 GMT", photo_url: "https://ik.imagekit.io/rlfrjbznm/ddc5.jpg?updatedAt=1757657445251", created_at: "Tue, 09 Sep 2025 12:22:18 GMT" }
];


// --- Helper Functions ---

const API_BASE_URL = 'https://api-ddc.bizpro.my.id';

const createFullImageUrl = (path: string): string => {
    if (!path) return '';
    try {
        // Handles both absolute URLs and relative paths from the API
        return new URL(path, API_BASE_URL).href;
    } catch (e) {
        return path;
    }
};

/**
 * Formats a date string into a readable Indonesian date.
 * e.g., "Tue, 30 Sep 2025 00:00:00 GMT" -> "Berlaku hingga 30 September 2025"
 */
const formatExpiryDate = (dateString: string): string => {
    try {
        const date = new Date(dateString);
        if (isNaN(date.getTime())) return "Tanggal tidak valid";
        
        return `Berlaku hingga ${date.toLocaleDateString('id-ID', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
        })}`;
    } catch (e) {
        return "Tanggal tidak tersedia";
    }
};

/**
 * Determines the category of a promotion.
 */
const getPromoCategory = (promo: ApiPromotion): PromoCategory | null => {
    const promoNameLower = promo.promo_name.toLowerCase();
    if (promoNameLower.includes('mingguan')) return 'Mingguan';
    if (promoNameLower.includes('bulanan')) return 'Bulanan';
    
    // Fallback based on duration if keywords are not present
    const startDate = new Date(promo.created_at);
    const expiryDate = new Date(promo.expiry_date);
    if (isNaN(startDate.getTime()) || isNaN(expiryDate.getTime())) return null;

    const durationInDays = (expiryDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24);
    if (durationInDays > 0 && durationInDays <= 10) return 'Mingguan';
    if (durationInDays > 10) return 'Bulanan';

    return 'Bulanan'; // Default to bulanan if duration is long
};


// --- UI Components ---

const FilterButton: React.FC<{
  label: string;
  filterValue: 'All' | PromoCategory;
  activeFilter: string;
  onClick: (filter: 'All' | PromoCategory) => void;
}> = ({ label, filterValue, activeFilter, onClick }) => {
  const isActive = activeFilter === filterValue;
  return (
    <button
      onClick={() => onClick(filterValue)}
      className={`px-6 py-2 rounded-full text-sm font-semibold transition-colors duration-300 ${
        isActive
          ? 'bg-brand-primary text-white shadow-md'
          : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
      }`}
    >
      {label}
    </button>
  );
};

const PromoCard: React.FC<{ promo: ApiPromotion }> = ({ promo }) => {
    const category = getPromoCategory(promo);
    const expiryText = formatExpiryDate(promo.expiry_date);

    return (
        <div key={promo.promo_id} className="bg-white rounded-lg overflow-hidden flex flex-col shadow-md hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-1">
            <div className="relative bg-gray-50">
                <img 
                    src={createFullImageUrl(promo.photo_url)} 
                    alt={promo.promo_name} 
                    className="w-full aspect-[4/5] object-contain" 
                    loading="lazy" 
                />
                {category && (
                    <span className="absolute top-3 right-3 bg-brand-primary text-white text-xs font-bold px-3 py-1 rounded-full shadow">
                        Promo {category}
                    </span>
                )}
            </div>
            <div className="p-5 flex-grow flex flex-col text-left">
                <h2 className="text-lg font-bold font-serif text-brand-dark mb-2">
                    {promo.promo_name}
                </h2>
                <p className="text-gray-600 text-sm mb-4 h-24 overflow-hidden">
                    {promo.description}
                </p>
                <div className="mt-auto pt-4 border-t border-gray-100">
                    <div className="flex items-center text-sm text-gray-500">
                         <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                        <span>{expiryText}</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

const PromoCardSkeleton: React.FC = () => (
    <div className="bg-white rounded-lg overflow-hidden shadow-md animate-pulse">
        <div className="bg-gray-200 aspect-[4/5] w-full"></div>
        <div className="p-5">
            <div className="h-6 bg-gray-200 rounded w-3/4 mb-4"></div>
            <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
            <div className="h-4 bg-gray-200 rounded w-5/6"></div>
            <div className="mt-8 pt-4 border-t border-gray-100">
                <div className="h-4 bg-gray-200 rounded w-1/2"></div>
            </div>
        </div>
    </div>
);


// --- Main Page Component ---

const Promos: React.FC = () => {
  const [promos, setPromos] = useState<ApiPromotion[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [activeFilter, setActiveFilter] = useState<'All' | PromoCategory>('All');
  
  useEffect(() => {
    const fetchPromos = async () => {
      setLoading(true);
      const apiUrl = 'https://cors.eu.org/https://api-ddc.bizpro.my.id/api/promotions/';
      try {
        const response = await fetch(apiUrl);
        if (!response.ok) {
          throw new Error('API request failed');
        }
        const result = await response.json();
        if (result.success && Array.isArray(result.data)) {
            const data: ApiPromotion[] = result.data;
            setPromos(data);
        } else {
            throw new Error("Invalid API response format");
        }
      } catch (e) {
        // Silently use fallback data on fetch error.
        console.warn("Error fetching promos, using fallback data:", e);
        setPromos(fallbackPromos);
      } finally {
        setLoading(false);
      }
    };
    fetchPromos();
  }, []);

  const filteredPromos = useMemo(() => {
    if (activeFilter === 'All') {
      return promos;
    }
    return promos.filter(promo => getPromoCategory(promo) === activeFilter);
  }, [promos, activeFilter]);

  const renderContent = () => {
    if (loading) {
      return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[...Array(3)].map((_, i) => <PromoCardSkeleton key={i} />)}
        </div>
      );
    }
    
    if (promos.length === 0) {
        return (
            <div className="text-center py-20">
                <h2 className="text-2xl font-semibold text-brand-dark">Belum Ada Promo</h2>
                <p className="mt-2 text-gray-600">Silakan periksa kembali nanti untuk penawaran baru.</p>
            </div>
        );
    }
    
    if (filteredPromos.length === 0) {
       return (
            <div className="text-center py-20">
                <h2 className="text-2xl font-semibold text-brand-dark">Tidak Ada Promo yang Cocok</h2>
                <p className="mt-2 text-gray-600">Tidak ada promosi untuk filter yang dipilih.</p>
            </div>
        );
    }

    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredPromos.map(promo => (
          <PromoCard key={promo.promo_id} promo={promo} />
        ))}
      </div>
    );
  };

  return (
    <div className="bg-brand-secondary">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-brand-dark">Promo Spesial Kami</h1>
          <p className="mt-4 max-w-2xl mx-auto text-gray-600">
            Temukan penawaran terbaru kami untuk mendapatkan nilai terbaik pada perawatan dan produk favorit Anda.
          </p>
        </div>
        
        {!loading && promos.length > 0 && (
            <div className="flex justify-center items-center gap-4 mb-12">
                <FilterButton label="Semua Promo" filterValue="All" activeFilter={activeFilter} onClick={setActiveFilter} />
                <FilterButton label="Promo Bulanan" filterValue="Bulanan" activeFilter={activeFilter} onClick={setActiveFilter} />
                <FilterButton label="Promo Mingguan" filterValue="Mingguan" activeFilter={activeFilter} onClick={setActiveFilter} />
            </div>
        )}

        {renderContent()}
      </div>
    </div>
  );
};

export default Promos;