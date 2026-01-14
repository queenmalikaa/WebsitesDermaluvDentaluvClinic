import React, { useState, useEffect } from 'react';
import BeforeAfterImage from '../components/BeforeAfterImage';
import type { BeforeAfterEntry } from '../types';

// --- Type Definitions ---
interface ApiBeforeAfterEntry {
  ba_id: number;
  treatment_name: string;
  before_photo_url: string;
  after_photo_url: string;
  description: string;
}

const fallbackEntries: BeforeAfterEntry[] = [
    { id: 'ba1', treatmentName: 'MELASMA TREATMENT', beforeUrl: 'https://images.unsplash.com/photo-1600986612889-f3a1f82f3a67?q=80&w=400&h=500&auto=format&fit=crop', afterUrl: 'https://images.unsplash.com/photo-1615161039708-d6b7de316024?q=80&w=400&h=500&auto=format&fit=crop', description: 'Manfaat: Mengurangi masalah pigmentasi pada kulit, flek hitam, kerutan, dan garis-garis halus pada wajah.' },
    { id: 'ba3', treatmentName: 'PICO BLACK LASER', beforeUrl: 'https://images.unsplash.com/photo-1570282382398-386f79ed5453?q=80&w=400&h=500&auto=format&fit=crop', afterUrl: 'https://images.unsplash.com/photo-1596548438137-d21ea2c8237b?q=80&w=400&h=500&auto=format&fit=crop', description: 'Manfaat: Menghilangkan bekas jerawat, mengecilkan pori pori, dan meratakan warna kulit.' },
    { id: 'ba8', treatmentName: 'DNA SALMON', beforeUrl: 'https://images.unsplash.com/photo-1542152233-07d853f60292?q=80&w=400&h=500&auto=format&fit=crop', afterUrl: 'https://images.unsplash.com/photo-1587397203649-915355c5e0ac?q=80&w=400&h=500&auto=format&fit=crop', description: 'Manfaat: Merevitalisasi kulit, meremajakan kulit, mencerahkan dan membantu meningkatkan kelembaban kulit.' },
];

// --- API & Helper Functions ---
const API_BASE_URL = 'https://api-ddc.bizpro.my.id';
const PROXY_URL = 'https://cors.eu.org/';

const createFullImageUrl = (path: string): string => {
    if (!path) return '';
    try {
        return new URL(path, API_BASE_URL).href;
    } catch (e) {
        return path;
    }
};

// --- UI Components ---
const BeforeAfterSkeleton: React.FC = () => (
  <div className="bg-white dark:bg-slate-800 rounded-lg shadow-md p-4 flex flex-col gap-4 animate-pulse">
    <div className="aspect-[4/5] bg-slate-200 dark:bg-slate-700 rounded-lg"></div>
    <div className="text-center">
      <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded w-3/4 mx-auto mb-2"></div>
      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-full"></div>
    </div>
  </div>
);

const BeforeAfter: React.FC = () => {
  const [entries, setEntries] = useState<BeforeAfterEntry[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchBeforeAfterData = async () => {
      setLoading(true);
      const apiUrl = `${PROXY_URL}${API_BASE_URL}/api/beforeAfter`;
      try {
        const response = await fetch(apiUrl);
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        
        const result = await response.json();
        if (result && result.success && Array.isArray(result.data)) {
            const data: ApiBeforeAfterEntry[] = result.data;
            const mappedEntries: BeforeAfterEntry[] = data.map(item => {
                const beforeUrl = createFullImageUrl(item.before_photo_url);
                
                // Robust fallback for after_photo_url. If it seems invalid (e.g., just a filename), use beforeUrl.
                const afterUrlIsValid = item.after_photo_url && (item.after_photo_url.startsWith('http') || item.after_photo_url.includes('/'));
                const afterUrl = afterUrlIsValid ? createFullImageUrl(item.after_photo_url) : beforeUrl;
                
                return {
                  id: String(item.ba_id),
                  treatmentName: item.treatment_name,
                  beforeUrl: beforeUrl,
                  afterUrl: afterUrl,
                  description: item.description,
                };
            });
            setEntries(mappedEntries);
        } else {
            console.warn("API for Before/After returned invalid data format, using fallback.");
            setEntries(fallbackEntries);
        }
      } catch (e) {
        console.error("Error fetching Before/After data, using fallback:", e);
        setEntries(fallbackEntries);
      } finally {
        setLoading(false);
      }
    };

    fetchBeforeAfterData();
  }, []);

  const renderContent = () => {
    if (loading) {
      return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {[...Array(6)].map((_, i) => <BeforeAfterSkeleton key={i} />)}
        </div>
      );
    }

    if (entries.length === 0) {
      return (
        <div className="text-center py-20">
            <h2 className="text-2xl font-semibold text-brand-dark">Belum Ada Hasil Tersedia</h2>
            <p className="mt-2 text-gray-600">Silakan periksa kembali nanti untuk melihat transformasi luar biasa kami.</p>
        </div>
      );
    }
    
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {entries.map(entry => (
          <div key={entry.id} className="flex flex-col gap-4 group">
            <BeforeAfterImage image={entry} onClick={() => {}} />
            <div className="text-center px-2">
              <h3 className="font-bold text-lg text-brand-dark group-hover:text-brand-primary transition-colors">{entry.treatmentName}</h3>
              <p className="text-sm text-gray-600 mt-1">{entry.description}</p>
            </div>
          </div>
        ))}
      </div>
    );
  };
  
  return (
    <div className="bg-brand-secondary">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-brand-dark">Before & After</h1>
          <p className="mt-4 max-w-2xl mx-auto text-gray-600">Lihat transformasi nyata dari klien kami. Hasil yang berbicara.</p>
        </div>
        {renderContent()}
      </div>
    </div>
  );
};

export default BeforeAfter;
