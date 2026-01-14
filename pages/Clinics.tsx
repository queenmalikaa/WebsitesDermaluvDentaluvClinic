

import React, { useState, useEffect, useMemo } from 'react';
import { ClinicLocationCategory } from '../types';
import type { Clinic } from '../types';

// --- TYPE DEFINITIONS ---
// Interface for the API data structure
interface ApiClinic {
  clinic_id: number;
  clinic_name: string;
  address: string;
  phone_number: string;
  photo_url: string; // Relative URL from API
}

// Supplemental data to complete the API information (for data API doesn't provide)
const clinicSupplementalData: { [key: string]: { googleMapsUrl: string; location: ClinicLocationCategory } } = {
  'D&D Clinic Pangkalpinang': {
    googleMapsUrl: 'https://maps.app.goo.gl/B4jW4rGj8Kj7hCjY6',
    location: ClinicLocationCategory.PANGKALPINANG,
  },
  'D&D Clinic Kebumen': {
    googleMapsUrl: 'https://maps.app.goo.gl/vLg6E1oZkFq5jHhZA',
    location: ClinicLocationCategory.KEBUMEN,
  }
};

// Fallback data to be used if the API fetch fails.
// This ensures the page remains functional even with network/CORS issues.
const fallbackClinics: Clinic[] = [
  {
    id: '1',
    name: 'D&D Clinic Pangkalpinang',
    address: 'Jl. Ahmad Yani Dalam No.166, Batin Tikal, Kec. Taman Sari, Kota Pangkal Pinang, Kepulauan Bangka Belitung 33684',
    phone: '0813-5200-0256',
    imageUrl: 'https://ik.imagekit.io/rlfrjbznm/bg2.jpg?updatedAt=1757662432373',
    googleMapsUrl: 'https://maps.app.goo.gl/B4jW4rGj8Kj7hCjY6',
    location: ClinicLocationCategory.PANGKALPINANG,
  },
  {
    id: '2',
    name: 'D&D Clinic Kebumen',
    address: 'Jl. H.M. Sarbini No.138, Megabiru, Karangsari, Kec. Kebumen, Kabupaten Kebumen, Jawa Tengah 54316',
    phone: '0813-5200-0256',
    imageUrl: 'https://ik.imagekit.io/rlfrjbznm/bg1.jpg?updatedAt=1757662409959',
    googleMapsUrl: 'https://maps.app.goo.gl/vLg6E1oZkFq5jHhZA',
    location: ClinicLocationCategory.KEBUMEN,
  }
];

// Helper to construct a valid URL from a potentially relative path
const createFullImageUrl = (path: string, baseUrl: string): string => {
    try {
        return new URL(path, baseUrl).href;
    } catch (e) {
        return path;
    }
};


// --- UI COMPONENTS ---

// Clinic Card Component
const ClinicCard: React.FC<{ clinic: Clinic }> = ({ clinic }) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-200 flex flex-col transform hover:-translate-y-1 transition-transform duration-300">
      <div className="bg-gray-50">
        <img
          src={clinic.imageUrl}
          alt={clinic.name}
          className="w-full h-48 object-cover"
          loading="lazy"
        />
      </div>
      <div className="p-6 text-center flex-grow flex flex-col">
        <h3 className="text-xl font-serif font-bold text-brand-dark">{clinic.name}</h3>
        <p className="mt-2 text-gray-600 text-sm flex-grow">{clinic.address}</p>
        <div className="mt-4 pt-4 border-t border-gray-100 text-sm text-gray-800 space-y-2">
          <div className="flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2 text-brand-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
            <a href={`tel:${clinic.phone}`} className="text-brand-primary hover:underline ml-1">{clinic.phone}</a>
          </div>
          <div className="flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
            <a href={clinic.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="text-red-500 hover:underline">
              Lihat Peta
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

// Skeleton UI for loading state
const ClinicCardSkeleton: React.FC = () => (
    <div className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-200 animate-pulse">
        <div className="w-full h-48 bg-gray-200"></div>
        <div className="p-6 text-center">
            <div className="h-6 w-3/4 bg-gray-200 rounded-full mx-auto"></div>
            <div className="mt-4 space-y-2">
                <div className="h-4 w-full bg-gray-200 rounded"></div>
                <div className="h-4 w-5/6 bg-gray-200 rounded mx-auto"></div>
            </div>
            <div className="mt-4 pt-4 border-t border-gray-100 space-y-2">
                 <div className="h-4 w-1/2 bg-gray-200 rounded mx-auto"></div>
                 <div className="h-4 w-1/3 bg-gray-200 rounded mx-auto"></div>
            </div>
        </div>
    </div>
);


// --- MAIN PAGE COMPONENT ---
const Clinics: React.FC = () => {
    const [clinics, setClinics] = useState<Clinic[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null); // Kept for debugging, but UI will prefer fallback
    const [selectedLocation, setSelectedLocation] = useState<string>('All');

    useEffect(() => {
        const fetchClinics = async () => {
            setLoading(true);
            setError(null);
            const apiBaseUrl = 'https://api-ddc.bizpro.my.id';
            const proxyUrl = 'https://cors.eu.org/';
            const apiUrl = `${proxyUrl}${apiBaseUrl}/api/clinics/`;

            try {
                const response = await fetch(apiUrl);
                if (!response.ok) {
                    throw new Error('Gagal mengambil data klinik dari server.');
                }
                const result = await response.json();

                if (result && result.success && Array.isArray(result.data)) {
                    const data: ApiClinic[] = result.data;

                    const mappedClinics = data.map(apiClinic => {
                        const clinicName = apiClinic.clinic_name.trim();
                        let extraData = clinicSupplementalData[clinicName];
                        
                        // If exact match fails, try a more robust substring search
                        if (!extraData) {
                            const lowerCaseName = clinicName.toLowerCase();
                            if (lowerCaseName.includes('pangkalpinang')) {
                                extraData = clinicSupplementalData['D&D Clinic Pangkalpinang'];
                            } else if (lowerCaseName.includes('kebumen')) {
                                extraData = clinicSupplementalData['D&D Clinic Kebumen'];
                            }
                        }

                        if (!extraData) {
                            console.warn(`Could not find supplemental data for clinic: "${clinicName}"`);
                            return null;
                        }

                        return {
                            id: String(apiClinic.clinic_id),
                            name: clinicName,
                            address: apiClinic.address,
                            phone: apiClinic.phone_number.replace('Telp: ', ''),
                            imageUrl: createFullImageUrl(apiClinic.photo_url, apiBaseUrl),
                            googleMapsUrl: extraData.googleMapsUrl,
                            location: extraData.location,
                        };
                    }).filter((c): c is Clinic => c !== null);

                    if (mappedClinics.length === 0 && data.length > 0) {
                        console.warn('API returned clinic data, but none could be successfully mapped with supplemental data.');
                    }
                    setClinics(mappedClinics);
                } else {
                    throw new Error('Format respons API tidak valid.');
                }
            } catch (err) {
                if (err instanceof Error) setError(err.message);
                console.warn("Error fetching clinics, using fallback data:", err);
                setClinics(fallbackClinics);
            } finally {
                setLoading(false);
            }
        };

        fetchClinics();
    }, []);

    const locations = useMemo(() => {
        // Create a list of unique locations from the clinic data
        const uniqueLocations = [...new Set(clinics.map(c => c.location))];
        return uniqueLocations.sort();
    }, [clinics]);

    const filteredClinics = useMemo(() => {
        if (selectedLocation === 'All') {
            return clinics;
        }
        return clinics.filter(clinic => clinic.location === selectedLocation);
    }, [clinics, selectedLocation]);

    const renderContent = () => {
        if (loading) {
            return (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <ClinicCardSkeleton />
                    <ClinicCardSkeleton />
                </div>
            );
        }

        if (filteredClinics.length === 0) {
            return (
                <div className="text-center py-12 bg-white rounded-lg shadow-md h-full flex flex-col justify-center items-center">
                    <h3 className="text-xl font-semibold text-brand-dark">Klinik Tidak Ditemukan</h3>
                    <p className="text-gray-500 mt-2">
                        {selectedLocation === 'All'
                            ? "Saat ini belum ada data klinik yang tersedia."
                            : `Tidak ada klinik di lokasi "${selectedLocation}".`}
                    </p>
                </div>
            );
        }

        return (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {filteredClinics.map(clinic => (
                    <ClinicCard key={clinic.id} clinic={clinic} />
                ))}
            </div>
        );
    };

    return (
        <div className="bg-brand-secondary">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="text-center mb-12">
                    <h1 className="text-4xl md:text-5xl font-serif font-bold text-brand-dark uppercase">Klinik Kami</h1>
                    <p className="mt-4 max-w-2xl mx-auto text-gray-600">
                        Temukan lokasi klinik Dermaluv & Dentaluv yang terdekat dengan Anda. Kami siap melayani dengan standar terbaik.
                    </p>
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                    <aside className="lg:col-span-1">
                        <div className="bg-white rounded-lg shadow-md overflow-hidden sticky top-24">
                            <div className="px-6 py-4 border-b border-gray-200">
                                <h3 className="text-lg font-semibold text-brand-dark">Lokasi Klinik</h3>
                            </div>
                            <div className="divide-y divide-gray-200">
                                <button
                                    onClick={() => setSelectedLocation('All')}
                                    className={`w-full text-left px-6 py-4 transition-colors duration-200 ${
                                        selectedLocation === 'All' ? 'text-brand-primary font-bold bg-brand-primary/5' : 'text-gray-700 hover:bg-gray-50'
                                    }`}
                                    aria-current={selectedLocation === 'All'}
                                >
                                    Semua Lokasi
                                </button>
                                {locations.map(location => (
                                    <button
                                        key={location}
                                        onClick={() => setSelectedLocation(location)}
                                        className={`w-full text-left px-6 py-4 transition-colors duration-200 ${
                                            selectedLocation === location ? 'text-brand-primary font-bold bg-brand-primary/5' : 'text-gray-700 hover:bg-gray-50'
                                        }`}
                                        aria-current={selectedLocation === location}
                                    >
                                        {location}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </aside>
                    <main className="lg:col-span-3">
                        {renderContent()}
                    </main>
                </div>
            </div>
        </div>
    );
};

export default Clinics;