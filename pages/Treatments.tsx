import React, { useState, useMemo, useEffect } from 'react';
import TreatmentCard from '../components/TreatmentCard';
import { treatments as fallbackTreatments } from '../data';
import type { Treatment } from '../types';

// Type for API response
interface ApiTreatment {
  id: number;
  treatment_name: string;
  category: string;
  description: string;
  photo_url: string;
}

// Helper to construct a valid URL.
const createFullImageUrl = (path: string): string => {
    if (!path) {
        return 'https://via.placeholder.com/400x300.png?text=Image+Not+Found';
    }
    // If it's already an absolute URL, return it directly.
    if (path.startsWith('http')) {
        return path;
    }
    // Otherwise, assume it's a relative path from the API base.
    const apiBaseUrl = 'https://api-ddc.bizpro.my.id';
    try {
        return new URL(path, apiBaseUrl).href;
    } catch (e) {
        return path; // Fallback for any other weird cases
    }
};

// Skeleton component for loading state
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

const Treatments: React.FC = () => {
  const [treatments, setTreatments] = useState<Treatment[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [activeCategory, setActiveCategory] = useState<string>('All');

  useEffect(() => {
    const fetchTreatments = async () => {
      setLoading(true);
      const proxyUrl = 'https://cors.eu.org/';
      const apiUrl = `${proxyUrl}https://api-ddc.bizpro.my.id/api/treatment/`;

      try {
        const response = await fetch(apiUrl);
        if (!response.ok) {
          throw new Error(`Gagal mengambil data treatment: ${response.statusText}`);
        }
        const data: ApiTreatment[] = await response.json();

        // The new API returns a direct array.
        if (Array.isArray(data)) {
            const mappedTreatments: Treatment[] = data.map(t => ({
              id: String(t.id),
              name: t.treatment_name.trim(), // Trim whitespace from name
              category: t.category,
              shortDescription: t.description,
              imageUrl: createFullImageUrl(t.photo_url),
            }));
            setTreatments(mappedTreatments);
        } else {
            throw new Error('Format respons API tidak valid.');
        }
      } catch (err) {
        console.warn("Error fetching treatments, using fallback data:", err);
        setTreatments(fallbackTreatments);
      } finally {
        setLoading(false);
      }
    };

    fetchTreatments();
  }, []);

  const categories = useMemo(() => {
    const sourceData = treatments.length > 0 ? treatments : fallbackTreatments;
    const uniqueCategories = [...new Set(sourceData.map(t => t.category))];
    return ['All', ...uniqueCategories.sort()];
  }, [treatments]);

  const filteredTreatments = useMemo(() => {
    if (activeCategory === 'All') {
      return treatments;
    }
    return treatments.filter(treatment => treatment.category === activeCategory);
  }, [activeCategory, treatments]);
  
  const renderContent = () => {
      if (loading) {
          return (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {[...Array(6)].map((_, i) => <TreatmentCardSkeleton key={i} />)}
              </div>
          );
      }
      
      if (filteredTreatments.length === 0) {
          return (
              <div className="text-center py-20 col-span-full">
                  <h3 className="text-xl font-semibold text-brand-dark">No treatments found</h3>
                  <p className="text-gray-500 mt-2">Please try a different category or check back later.</p>
              </div>
          );
      }
      
      return (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredTreatments.map(treatment => (
                  <TreatmentCard key={treatment.id} treatment={treatment} />
              ))}
          </div>
      );
  };

  return (
    <div className="bg-brand-secondary">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-brand-dark">Our Treatments</h1>
          <p className="mt-4 max-w-2xl mx-auto text-gray-600">
            Explore our comprehensive range of skin and dental treatments designed to bring out your best self.
          </p>
        </div>
        
        {!loading && categories.length > 1 && (
            <div className="flex justify-center flex-wrap gap-2 mb-12">
                {categories.map(category => (
                    <button
                        key={category}
                        onClick={() => setActiveCategory(category)}
                        className={`px-6 py-2 rounded-full text-sm font-semibold transition-colors ${
                            activeCategory === category
                                ? 'bg-brand-primary text-white shadow'
                                : 'bg-white text-gray-700 hover:bg-gray-100 border'
                        }`}
                    >
                        {category}
                    </button>
                ))}
            </div>
        )}

        {renderContent()}
        
      </div>
    </div>
  );
};

export default Treatments;