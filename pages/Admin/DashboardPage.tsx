import React from 'react';
import StatCard from '../../components/Admin/StatCard';

// --- Reusable Icon Components ---
const TreatmentIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" /></svg>;
const ProductIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" /></svg>;
const PromoIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-5 5a2 2 0 01-2.828 0l-7-7A2 2 0 013 8V5a2 2 0 012-2z" /></svg>;
const ClinicIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5h4v5h-4z" /></svg>;

const recentAppointments = [
    { id: 1, name: 'Alya Putri', treatment: 'Pico Laser', time: '14:00', status: 'Confirmed' },
    { id: 2, name: 'Budi Santoso', treatment: 'Dental Scaling', time: '15:30', status: 'Pending' },
    { id: 3, name: 'Citra Lestari', treatment: 'Hydrating Skin Booster', time: '16:00', status: 'Confirmed' },
    { id: 4, name: 'Dewi Anggraini', treatment: 'Laser Teeth Whitening', time: '17:00', status: 'Cancelled' },
    { id: 5, name: 'Eko Prasetyo', treatment: 'PRP', time: '18:30', status: 'Completed' },
];

const StatusBadge: React.FC<{ status: string }> = ({ status }) => {
    const baseClasses = 'px-2.5 py-1 text-xs font-medium rounded-full';
    switch (status) {
        case 'Confirmed': return <span className={`${baseClasses} bg-brand-primary/10 text-brand-primary dark:bg-brand-primary/25 dark:text-white`}>{status}</span>;
        case 'Pending': return <span className={`${baseClasses} bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-400`}>{status}</span>;
        case 'Completed': return <span className={`${baseClasses} bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-400`}>{status}</span>;
        case 'Cancelled': return <span className={`${baseClasses} bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-400`}>{status}</span>;
        default: return <span className={`${baseClasses} bg-gray-100 text-gray-800 dark:bg-slate-700 dark:text-slate-300`}>{status}</span>;
    }
};

const DashboardPage: React.FC = () => {
  return (
    <>
        {/* Welcome Header */}
        <div className="relative bg-white dark:bg-slate-800 p-6 rounded-lg shadow-sm mb-8">
            <h1 className="text-2xl md:text-3xl text-brand-dark dark:text-slate-100 font-bold font-serif mb-1">Selamat Datang Kembali, Admin! 👋</h1>
            <p className="text-gray-500 dark:text-slate-400">Berikut adalah ringkasan singkat dari situs Anda.</p>
        </div>

        {/* Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatCard title="Total Treatments" value={8} icon={<TreatmentIcon />} />
            <StatCard title="Total Products" value={15} icon={<ProductIcon />} />
            <StatCard title="Active Promos" value={5} icon={<PromoIcon />} />
            <StatCard title="Total Clinics" value={2} icon={<ClinicIcon />} />
        </div>

        {/* Main content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Recent Appointments Table */}
            <div className="lg:col-span-2 bg-white dark:bg-slate-800 p-6 rounded-lg shadow-sm">
                <h2 className="text-xl font-bold font-serif text-brand-dark dark:text-slate-100 mb-4">Reservasi Terbaru</h2>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-gray-500 dark:text-slate-400">
                        <thead className="text-xs text-gray-700 dark:text-slate-300 uppercase bg-gray-50 dark:bg-slate-700">
                            <tr>
                                <th scope="col" className="px-6 py-3">Nama Pasien</th>
                                <th scope="col" className="px-6 py-3">Treatment</th>
                                <th scope="col" className="px-6 py-3">Waktu</th>
                                <th scope="col" className="px-6 py-3">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {recentAppointments.map(app => (
                                <tr key={app.id} className="bg-white dark:bg-slate-800 border-b dark:border-slate-700 hover:bg-gray-50 dark:hover:bg-slate-700/50">
                                    <td className="px-6 py-4 font-medium text-gray-900 dark:text-slate-100 whitespace-nowrap">{app.name}</td>
                                    <td className="px-6 py-4">{app.treatment}</td>
                                    <td className="px-6 py-4">{app.time}</td>
                                    <td className="px-6 py-4"><StatusBadge status={app.status} /></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Chart Placeholder */}
            <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-sm">
                <h2 className="text-xl font-bold font-serif text-brand-dark dark:text-slate-100 mb-4">Aktivitas Mingguan</h2>
                <div className="h-64 bg-gray-50 dark:bg-slate-700 rounded-md flex items-center justify-center">
                   <p className="text-gray-500 dark:text-slate-400 text-sm">Grafik akan ditampilkan di sini</p>
                </div>
            </div>
        </div>
    </>
  );
};

export default DashboardPage;