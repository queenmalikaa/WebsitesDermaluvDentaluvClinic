import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import NotFound from './NotFound';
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
        return 'https://via.placeholder.com/600x600.png?text=Image+Not+Found';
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
        return path; // Fallback
    }
};


// Skeleton component for the detail page
const TreatmentDetailSkeleton: React.FC = () => (
  <div className="container mx-auto px-4 sm:px-6 lg:px-8 animate-pulse">
    <div className="grid md:grid-cols-2 gap-12 items-center">
      <div>
        <div className="w-full bg-gray-200 rounded-lg shadow-lg aspect-square"></div>
      </div>
      <div>
        <div className="h-5 w-1/4 bg-gray-200 rounded mb-4"></div>
        <div className="h-12 w-3/4 bg-gray-200 rounded mb-6"></div>
        <div className="space-y-3">
            <div className="h-4 bg-gray-200 rounded w-full"></div>
            <div className="h-4 bg-gray-200 rounded w-full"></div>
            <div className="h-4 bg-gray-200 rounded w-5/6"></div>
        </div>
        <div className="mt-8 bg-gray-100 p-6 rounded-lg flex justify-center">
          <div className="h-14 w-48 bg-gray-200 rounded-full"></div>
        </div>
      </div>
    </div>
  </div>
);


const TreatmentDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [treatment, setTreatment] = useState<Treatment | null | undefined>(undefined);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    if (!id) {
      setLoading(false);
      setTreatment(null);
      return;
    }
    
    const fetchAndFindTreatment = async () => {
      setLoading(true);
      const proxyUrl = 'https://cors.eu.org/';
      const apiUrl = `${proxyUrl}https://api-ddc.bizpro.my.id/api/treatment/`;

      try {
        const response = await fetch(apiUrl);
        if (!response.ok) throw new Error(`Gagal mengambil data dari API: ${response.status}`);
        
        const data: ApiTreatment[] = await response.json();
        if (Array.isArray(data)) {
            const mappedTreatments: Treatment[] = data.map(t => ({
              id: String(t.id),
              name: t.treatment_name.trim(), // Trim whitespace from name
              category: t.category,
              shortDescription: t.description,
              longDescription: t.description,
              imageUrl: createFullImageUrl(t.photo_url),
            }));
            const foundTreatment = mappedTreatments.find(t => t.id === id);
            setTreatment(foundTreatment || null);
        } else {
             throw new Error('Format respons API tidak sesuai');
        }
      } catch (err) {
        // Fallback to static data on error
        console.warn("Error fetching treatment details, using fallback data:", err);
        const foundTreatment = fallbackTreatments.find(t => t.id === id);
        setTreatment(foundTreatment || null);
      } finally {
        setLoading(false);
      }
    };

    fetchAndFindTreatment();
  }, [id]);
  
  if (loading || treatment === undefined) {
    return (
        <div className="bg-brand-secondary py-16">
            <TreatmentDetailSkeleton />
        </div>
    );
  }

  if (!treatment) {
    return <NotFound />;
  }

  const whatsappNumber = "6281234447363";
  const message = `Hello, I'm interested in booking the ${treatment.name} treatment.`;
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

  return (
    <div className="bg-brand-secondary py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div>
            <img src={treatment.imageUrl} alt={treatment.name} className="w-full h-auto rounded-lg shadow-lg" loading="lazy"/>
          </div>
          <div>
            <span className="text-brand-primary font-semibold">{treatment.category}</span>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-brand-dark mt-2">{treatment.name}</h1>
            
            {treatment.longDescription && <p className="mt-4 text-gray-600 leading-relaxed whitespace-pre-line">{treatment.longDescription}</p>}
            
            {/* The 'benefits' field is not available in the API, this section is correctly omitted. */}
            
            <div className="mt-8 bg-brand-light p-6 rounded-lg text-center shadow">
              <a 
                href={whatsappUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-block px-12 py-4 bg-brand-primary text-white rounded-full hover:bg-opacity-90 transition-colors font-semibold"
              >
                Reserve Now
              </a>
            </div>
            <div className="mt-8">
                <Link to="/treatments" className="text-brand-primary hover:underline">&larr; Back to all treatments</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TreatmentDetail;