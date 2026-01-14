import React, { useState, useEffect } from 'react';
import { treatments as fallbackTreatments } from '../data';
import type { Treatment } from '../types';

// --- Type for API responses ---
interface ApiTreatment {
  id: number;
  treatment_name: string;
  category: string;
  description: string;
  photo_url: string;
}

interface ApiClinicInfo {
  id: number;
  name: string;
  address: string;
  phone: string;
  opening_hours: string;
  map_embed: string;
  map_link: string;
}

// --- Helper to construct a valid URL ---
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
        return path;
    }
};

// --- Fallback Data ---
const fallbackClinicInfo: ApiClinicInfo = {
  id: 1,
  name: 'D&D Clinic Pangkalpinang',
  address: 'Jl. Ahmad Yani Dalam No.166, Batin Tikal, Kec. Taman Sari, Kota Pangkal Pinang, Kepulauan Bangka Belitung 33684',
  phone: '0813-5200-0256',
  opening_hours: '09:00 - 21:00 (Senin - Sabtu)',
  map_embed: '<iframe src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d510346.946777504717!2d106.107923!3d-2.120751!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e22c1211c32da59%3A0xc1cfacc2767623c0!2sJl.%20Ahmad%20Yani%20Dalam%20No.166%2C%20Batin%20Tikal%2C%20Kec.%20Taman%20Sari%2C%20Kota%20Pangkal%20Pinang%2C%20Kepulauan%20Bangka%20Belitung%2033684!5e0!3m2!1sen!2sid!4v1758016638144!5m2!1sen!2sid" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>',
  map_link: 'https://maps.app.goo.gl/vWHhc5bGUhqKCFTJ7'
};

// --- HELPER FUNCTIONS ---
const getWhatsAppUrl = (phoneNumber: string, message: string): string => {
    const encodedMessage = encodeURIComponent(message);
    let normalizedPhone = phoneNumber.replace(/\D/g, '');
    if (normalizedPhone.startsWith('0')) {
        normalizedPhone = '62' + normalizedPhone.substring(1);
    }
    return `https://wa.me/${normalizedPhone}?text=${encodedMessage}`;
};

// --- Sub-Components ---
const ClinicInfoCard: React.FC<{ clinic: ApiClinicInfo }> = ({ clinic }) => (
    <div className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-2xl font-serif font-bold text-brand-dark mb-4">{clinic.name}</h3>
        <p className="text-gray-600 mb-2">
            <strong className="font-semibold text-brand-dark">Alamat:</strong> {clinic.address}
        </p>
        <p className="text-gray-600 mb-4">
            <strong className="font-semibold text-brand-dark">Telepon:</strong> <a href={`tel:${clinic.phone}`} className="text-brand-primary hover:underline">{clinic.phone}</a>
        </p>
        <div 
            className="aspect-video w-full rounded-lg overflow-hidden border [&>iframe]:w-full [&>iframe]:h-full"
            dangerouslySetInnerHTML={{ __html: clinic.map_embed }}
        />
    </div>
);

const ClinicInfoCardSkeleton: React.FC = () => (
    <div className="bg-white p-6 rounded-lg shadow-md animate-pulse">
        <div className="h-8 bg-gray-200 rounded w-3/4 mb-4"></div>
        <div className="space-y-2 mb-4">
          <div className="h-4 bg-gray-200 rounded w-full"></div>
          <div className="h-4 bg-gray-200 rounded w-5/6"></div>
          <div className="h-4 bg-gray-200 rounded w-1/2 mt-2"></div>
        </div>
        <div className="aspect-video w-full rounded-lg bg-gray-200"></div>
    </div>
);


const Contact: React.FC = () => {
  // --- STATE MANAGEMENT ---
  const [reservationState, setReservationState] = useState({ name: '', phone: '', treatmentId: '', date: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  
  const [touchState, setTouchState] = useState({ fullName: '', email: '', message: '' });
  const [isTouchSubmitting, setIsTouchSubmitting] = useState(false);
  const [touchSubmitMessage, setTouchSubmitMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // --- State for dynamic data ---
  const [clinicInfo, setClinicInfo] = useState<ApiClinicInfo | null>(null);
  const [loadingClinicInfo, setLoadingClinicInfo] = useState(true);
  const [availableTreatments, setAvailableTreatments] = useState<Treatment[]>([]);
  const [loadingTreatments, setLoadingTreatments] = useState(true);

  // --- Effects to fetch data ---
  useEffect(() => {
    const fetchClinicInfo = async () => {
      setLoadingClinicInfo(true);
      const proxyUrl = 'https://cors.eu.org/';
      const apiUrl = `${proxyUrl}https://api-ddc.bizpro.my.id/api/contact/info`;
      try {
        const response = await fetch(apiUrl);
        if (!response.ok) throw new Error('Network response was not ok');
        const result = await response.json();
        if (result.success && result.data) {
           // Override the name from the API to match user's visual requirement
           const finalData = { ...result.data, name: "D&D Clinic Pangkalpinang" };
           setClinicInfo(finalData);
        } else {
           throw new Error(result.message || 'API response was not successful.');
        }
      } catch (error) {
        console.warn("Could not fetch clinic info, using fallback data.", error);
        setClinicInfo(fallbackClinicInfo);
      } finally {
        setLoadingClinicInfo(false);
      }
    };
    fetchClinicInfo();
  }, []);

  useEffect(() => {
    const fetchTreatments = async () => {
        setLoadingTreatments(true);
        const proxyUrl = 'https://cors.eu.org/';
        const apiUrl = `${proxyUrl}https://api-ddc.bizpro.my.id/api/treatment/`;

        try {
            const response = await fetch(apiUrl);
            if (!response.ok) throw new Error(`Failed to fetch treatments: ${response.statusText}`);
            
            const data: ApiTreatment[] = await response.json();
            if (Array.isArray(data)) {
                const mappedTreatments: Treatment[] = data.map(t => ({
                    id: String(t.id),
                    name: t.treatment_name.trim(),
                    category: t.category,
                    shortDescription: t.description,
                    imageUrl: createFullImageUrl(t.photo_url),
                }));
                setAvailableTreatments(mappedTreatments);
            } else {
                 throw new Error('Invalid API response format.');
            }
        } catch (err) {
            console.warn("Could not fetch treatments, using fallback data.", err);
            setAvailableTreatments(fallbackTreatments);
        } finally {
            setLoadingTreatments(false);
        }
    };
    fetchTreatments();
  }, []);

  // --- FORM HANDLERS ---
  const handleReservationChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setReservationState(prevState => ({ ...prevState, [name]: value }));
    if (submitMessage) setSubmitMessage(null);
  };

  const handleReservationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clinicInfo) {
      setSubmitMessage({ type: 'error', text: 'Informasi klinik tidak tersedia. Coba lagi nanti.' });
      return;
    }
    setIsSubmitting(true);
    setSubmitMessage(null);

    const selectedTreatment = availableTreatments.find(t => t.id === reservationState.treatmentId);

    if (!selectedTreatment) {
        setSubmitMessage({ type: 'error', text: 'Treatment tidak valid. Silakan pilih kembali.' });
        setIsSubmitting(false);
        return;
    }

    let formattedDate = reservationState.date;
    try {
        if (reservationState.date) {
            formattedDate = new Date(reservationState.date).toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
        }
    } catch (err) { /* ignore date formatting error */ }

    const messageLines = [
        'Halo, saya ingin membuat reservasi melalui website.', '',
        'Berikut adalah detailnya:',
        `*Nama:* ${reservationState.name}`,
        `*Telepon:* ${reservationState.phone}`,
        `*Klinik:* ${clinicInfo.name}`,
        `*Treatment:* ${selectedTreatment.name}`,
        `*Tanggal:* ${formattedDate}`, '',
        'Mohon konfirmasinya. Terima kasih.'
    ];
    const message = messageLines.join('\n');
    const whatsappUrl = getWhatsAppUrl(clinicInfo.phone, message);

    setSubmitMessage({ type: 'success', text: 'Permintaan Anda sedang dialihkan ke WhatsApp untuk konfirmasi...' });
    
    setTimeout(() => {
        window.open(whatsappUrl, '_blank');
        setReservationState({ name: '', phone: '', treatmentId: '', date: '' });
        setIsSubmitting(false);
        setTimeout(() => setSubmitMessage(null), 4000);
    }, 1500);
  };
  
  const handleTouchChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setTouchState(prevState => ({ ...prevState, [name]: value }));
    if (touchSubmitMessage) setTouchSubmitMessage(null);
  };

  const handleTouchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clinicInfo) {
      setTouchSubmitMessage({ type: 'error', text: 'Informasi kontak tidak tersedia. Coba lagi nanti.' });
      return;
    }
    setIsTouchSubmitting(true);
    setTouchSubmitMessage(null);

    const messageLines = [
        'Halo, saya mengirim pesan melalui formulir kontak di website.', '',
        `*Nama:* ${touchState.fullName}`,
        `*Email:* ${touchState.email}`, '',
        '*Pesan:*',
        touchState.message
    ];
    const message = messageLines.join('\n');
    const whatsappUrl = getWhatsAppUrl(clinicInfo.phone, message);
    
    setTouchSubmitMessage({ type: 'success', text: 'Pesan Anda sedang dialihkan ke WhatsApp...' });

    setTimeout(() => {
        window.open(whatsappUrl, '_blank');
        setTouchState({ fullName: '', email: '', message: '' });
        setIsTouchSubmitting(false);
        setTimeout(() => setTouchSubmitMessage(null), 4000);
    }, 1500);
  };

  return (
    <div className="bg-brand-secondary py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-brand-dark">Kontak & Reservasi</h1>
          <p className="mt-4 max-w-2xl mx-auto text-gray-600">
            Kami siap membantu Anda. Hubungi kami untuk informasi lebih lanjut atau buat janji temu secara online.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:items-start">
            <div className="space-y-8">
                {loadingClinicInfo ? (
                    <ClinicInfoCardSkeleton />
                ) : clinicInfo ? (
                    <ClinicInfoCard clinic={clinicInfo} />
                ) : (
                    <div className="text-center p-6 bg-white rounded-lg shadow-md">
                        <p className="text-red-500">Gagal memuat informasi klinik.</p>
                    </div>
                )}
            </div>
    
            <div className="flex flex-col gap-12">
                <div className="bg-white p-8 rounded-lg shadow-md">
                  <h2 className="text-3xl font-serif font-bold text-brand-dark mb-6">Buat Reservasi</h2>
                  <form onSubmit={handleReservationSubmit} className="space-y-6">
                     <div><label htmlFor="name" className="block text-sm font-medium text-gray-700">Nama Lengkap</label><input type="text" name="name" id="name" required value={reservationState.name} onChange={handleReservationChange} className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md" /></div>
                     <div><label htmlFor="phone" className="block text-sm font-medium text-gray-700">Nomor Telepon</label><input type="tel" name="phone" id="phone" required value={reservationState.phone} onChange={handleReservationChange} className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md" /></div>
                    <div>
                        <label htmlFor="treatmentId" className="block text-sm font-medium text-gray-700">Pilih Treatment</label>
                        <select id="treatmentId" name="treatmentId" required value={reservationState.treatmentId} onChange={handleReservationChange} disabled={loadingTreatments} className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 rounded-md disabled:bg-gray-100 disabled:cursor-not-allowed">
                            <option value="" disabled>{loadingTreatments ? 'Memuat treatment...' : 'Pilih treatment'}</option>
                            {availableTreatments.map(treatment => (<option key={treatment.id} value={treatment.id}>{treatment.name}</option>))}
                        </select>
                    </div>
                    <div><label htmlFor="date" className="block text-sm font-medium text-gray-700">Pilih Tanggal</label><input type="date" name="date" id="date" required value={reservationState.date} onChange={handleReservationChange} className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md" min={new Date().toISOString().split("T")[0]} /></div>
                     <div><button type="submit" disabled={isSubmitting} className="w-full flex justify-center py-3 px-4 rounded-full text-sm font-medium text-white bg-brand-primary hover:bg-opacity-90 disabled:bg-gray-400">{isSubmitting ? 'Mengirim...' : 'Kirim Permintaan Reservasi'}</button></div>
                    {submitMessage && (<div className={`mt-4 text-center p-3 rounded-md text-sm ${submitMessage.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>{submitMessage.text}</div>)}
                  </form>
                </div>

                <div className="bg-white p-8 rounded-lg shadow-md">
                    <h2 className="text-3xl font-serif font-bold text-brand-dark mb-2">Hubungi Kami</h2>
                    <p className="text-sm text-gray-600 mb-6">Punya pertanyaan? Kirimkan pesan kepada kami dan kami akan segera merespons.</p>
                     <form onSubmit={handleTouchSubmit} className="space-y-6">
                        <div><label htmlFor="fullName" className="block text-sm font-medium text-gray-700">Nama Lengkap</label><input type="text" name="fullName" id="fullName" value={touchState.fullName} onChange={handleTouchChange} required className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md" /></div>
                        <div><label htmlFor="email" className="block text-sm font-medium text-gray-700">Alamat Email</label><input type="email" name="email" id="email" value={touchState.email} onChange={handleTouchChange} required className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md" /></div>
                        <div><label htmlFor="message" className="block text-sm font-medium text-gray-700">Pesan Anda</label><textarea name="message" id="message" value={touchState.message} onChange={handleTouchChange} rows={4} required className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md"></textarea></div>
                        <div><button type="submit" disabled={isTouchSubmitting} className="w-full flex justify-center py-3 px-4 rounded-full text-sm font-medium text-white bg-brand-dark hover:bg-opacity-90 disabled:bg-gray-400">{isTouchSubmitting ? 'Mengirim...' : 'Kirim Pesan'}</button></div>
                        {touchSubmitMessage && (<div className={`mt-4 text-center p-3 rounded-md text-sm ${touchSubmitMessage.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>{touchSubmitMessage.text}</div>)}
                    </form>
                </div>
            </div>
        </div>

      </div>
    </div>
  );
};

export default Contact;