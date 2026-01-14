
import React, { useState, useEffect, useRef } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';

// --- Icon Imports ---
const DashboardIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>;
const HomeIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>;
const TreatmentIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" /></svg>;
const ProductIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" /></svg>;
const PromoIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-5 5a2 2 0 01-2.828 0l-7-7A2 2 0 013 8V5a2 2 0 012-2z" /></svg>;
const GalleryIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>;
const ClinicIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5h4v5h-4z" /></svg>;
const ContactIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>;
const LogoutIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>;
const BackToSiteIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>;
const ChevronDownIcon: React.FC<{className?: string}> = ({ className }) => <svg className={`w-4 h-4 shrink-0 fill-current ${className}`} viewBox="0 0 16 16"><path d="M8 10.28L1.64 3.92 0 5.56 8 13.56 16 5.56 14.36 3.92z"/></svg>;


interface SidebarProps {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
}

const SidebarNavLink: React.FC<{ to: string, label: string, icon: React.ReactNode }> = ({ to, label, icon }) => (
    <li>
        <NavLink
            end
            to={to}
            className={({ isActive }) => `flex items-center gap-3 rounded-lg px-3 py-2.5 transition-all
                ${isActive 
                    ? 'bg-black/20 text-white dark:bg-brand-primary/10 dark:text-brand-primary' 
                    : 'text-white/80 dark:text-slate-300 hover:bg-black/10 hover:text-white dark:hover:bg-slate-800 dark:hover:text-brand-primary'
                }`}
        >
            {icon}
            <span className="text-sm font-medium">{label}</span>
        </NavLink>
    </li>
);

const SidebarSubNavLink: React.FC<{ to: string, label: string }> = ({ to, label }) => (
    <li>
        <NavLink
            end
            to={to}
            className={({ isActive }) => `block rounded-lg px-3 py-2 text-sm font-medium transition-all ${isActive ? 'text-white font-semibold dark:text-brand-primary' : 'text-white/70 dark:text-slate-400 hover:text-white dark:hover:text-white'}`}
        >
            {label}
        </NavLink>
    </li>
);


const Sidebar: React.FC<SidebarProps> = ({ sidebarOpen, setSidebarOpen }) => {
    const location = useLocation();
    const { pathname } = location;
    const trigger = useRef<HTMLButtonElement>(null);
    const sidebar = useRef<HTMLDivElement>(null);

    // Dynamic state for dropdowns based on current path
    const [berandaOpen, setBerandaOpen] = useState(pathname.includes('/admin/beranda'));
    
    const berandaActive = pathname.includes('/admin/beranda');


    // close on click outside
    useEffect(() => {
        const clickHandler = ({ target }: MouseEvent) => {
        if (!sidebar.current || !trigger.current) return;
        if (!sidebarOpen || sidebar.current.contains(target as Node) || trigger.current.contains(target as Node)) return;
        setSidebarOpen(false);
        };
        document.addEventListener('click', clickHandler);
        return () => document.removeEventListener('click', clickHandler);
    });

    // close if the esc key is pressed
    useEffect(() => {
        const keyHandler = ({ keyCode }: KeyboardEvent) => {
        if (!sidebarOpen || keyCode !== 27) return;
        setSidebarOpen(false);
        };
        document.addEventListener('keydown', keyHandler);
        return () => document.removeEventListener('keydown', keyHandler);
    });
    
    // hide sidebar on route change on mobile
    useEffect(() => {
        if (sidebarOpen) {
            setSidebarOpen(false);
        }
    }, [pathname]);

  return (
    <>
        {/* Sidebar backdrop (mobile) */}
        <div className={`fixed inset-0 bg-slate-900 bg-opacity-30 z-40 lg:hidden lg:z-auto transition-opacity duration-200 ${sidebarOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} aria-hidden="true"></div>

        {/* Sidebar */}
        <aside
            ref={sidebar}
            className={`absolute left-0 top-0 z-40 flex h-screen w-64 flex-shrink-0 flex-col bg-brand-primary dark:bg-slate-900 transition-all duration-200 ease-in-out lg:static lg:left-auto lg:top-auto lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-64'}`}
        >
            {/* Sidebar header */}
            <header className="flex h-20 flex-shrink-0 items-center justify-center px-4 border-b border-white/20 dark:border-slate-800">
                <Link to="/" className="flex items-center gap-3">
                    <img src="https://img.ws.mms.shopee.co.id/id-11134233-7ras9-m0yrbrdn2i8l66" alt="Logo" className="h-10 w-10 rounded-full object-cover border-2 border-slate-200 dark:border-slate-700" />
                    <span className="font-serif text-lg font-bold text-white dark:text-white">Admin Panel</span>
                </Link>
            </header>

            {/* Links wrapper for scrolling */}
            <div className="flex-grow overflow-y-auto">
                <nav className="p-4">
                    <h3 className="pl-3 text-xs font-semibold uppercase text-white/60 dark:text-slate-500">Menu</h3>
                    <ul className="mt-2 space-y-1">
                        <SidebarNavLink to="/admin/dashboard" icon={<DashboardIcon />} label="Dashboard" />

                        {/* Beranda Dropdown */}
                        <li>
                           <a href="#0" 
                                className={`group flex items-center justify-between gap-3 rounded-lg px-3 py-2.5 transition-all ${
                                    berandaActive 
                                    ? 'bg-black/20 text-white dark:bg-brand-primary/10 dark:text-brand-primary' 
                                    : 'text-white/80 dark:text-slate-300 hover:bg-black/10 hover:text-white dark:hover:bg-slate-800 dark:hover:text-brand-primary'
                                }`} 
                                onClick={(e) => { e.preventDefault(); setBerandaOpen(!berandaOpen); }}>
                                <div className="flex items-center gap-3">
                                    <HomeIcon />
                                    <span className="text-sm font-medium">Beranda</span>
                                </div>
                                <ChevronDownIcon className={`transition-transform duration-300 ${berandaOpen && 'rotate-180'} ${
                                    berandaActive 
                                    ? 'text-white dark:text-brand-primary' 
                                    : 'text-white/60 dark:text-slate-400 group-hover:text-white dark:group-hover:text-brand-primary'
                                }`} />
                           </a>
                           {berandaOpen && (
                            <ul className="mt-2 space-y-1 pl-5 border-l-2 border-white/30 dark:border-slate-700 ml-[18px]">
                                <SidebarSubNavLink to="/admin/beranda/hero-section" label="Hero Section" />
                                <SidebarSubNavLink to="/admin/beranda/about" label="About Us" />
                                <SidebarSubNavLink to="/admin/beranda/why-choose-us" label="Why Choose Us" />
                                <SidebarSubNavLink to="/admin/beranda/best-treatments" label="Best Treatments" />
                                <SidebarSubNavLink to="/admin/beranda/popular-treatments" label="Popular Treatments" />
                                <SidebarSubNavLink to="/admin/beranda/doctors" label="Doctors" />
                                <SidebarSubNavLink to="/admin/beranda/featured-products" label="Featured Products" />
                                <SidebarSubNavLink to="/admin/beranda/home-treatments" label="Home Treatments" />
                                <SidebarSubNavLink to="/admin/beranda/personalized-care" label="Personalized Care" />
                                <SidebarSubNavLink to="/admin/beranda/testimonials" label="Testimonials" />
                                <SidebarSubNavLink to="/admin/beranda/clinic-location" label="Clinic Location" />
                            </ul>
                           )}
                        </li>
                        
                        <SidebarNavLink to="/admin/treatments" icon={<TreatmentIcon />} label="Treatment" />
                        <SidebarNavLink to="/admin/products" icon={<ProductIcon />} label="Produk" />
                        <SidebarNavLink to="/admin/promo" icon={<PromoIcon />} label="Promo" />
                        <SidebarNavLink to="/admin/before-after" icon={<GalleryIcon />} label="Before/After" />
                        <SidebarNavLink to="/admin/clinics" icon={<ClinicIcon />} label="Klinik Kami" />
                        <SidebarNavLink to="/admin/contact/clinic-info" icon={<ContactIcon />} label="Info Klinik" />

                    </ul>
                </nav>
            </div>
            
            {/* Sidebar Footer */}
            <footer className="flex-shrink-0 border-t border-white/20 dark:border-slate-800 p-4">
                <Link to="/" className="flex items-center gap-3 rounded-lg px-3 py-2 text-white/80 dark:text-slate-400 transition-colors hover:text-white dark:hover:text-brand-primary">
                    <BackToSiteIcon />
                    <span className="text-sm font-medium">Kembali ke Situs</span>
                </Link>
                <div className="mt-2 flex items-center gap-4 rounded-lg bg-black/10 dark:bg-slate-800/50 p-3">
                    <img className="h-10 w-10 rounded-full object-cover" src="https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=400&h=400&auto-format-fit-crop" alt="Admin Avatar" />
                    <div className="flex-1">
                        <p className="text-sm font-semibold text-white dark:text-white">Admin D&D</p>
                        <p className="text-xs text-white/70 dark:text-slate-400">admin@dnd.com</p>
                    </div>
                    <Link to="/login" className="text-white/80 dark:text-slate-400 transition-colors hover:text-white dark:hover:text-red-500" aria-label="Logout">
                        <LogoutIcon />
                    </Link>
                </div>
            </footer>
        </aside>
    </>
  );
};

export default Sidebar;