import React from 'react';
import { Link } from 'react-router-dom';

const SocialIcon: React.FC<{ href: string; children: React.ReactNode; 'aria-label': string }> = ({ href, children, 'aria-label': ariaLabel }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" aria-label={ariaLabel} className="text-gray-400 hover:text-brand-primary transition-colors duration-300">
    {children}
  </a>
);

const FacebookIcon = () => (
    <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" /></svg>
);

const InstagramIcon = () => (
    <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.024.06 1.378.06 3.808s-.012 2.784-.06 3.808c-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427-.465-1.024.048-1.378.06-3.808.06s-2.784-.012-3.808-.06c-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.048-1.024-.06-1.378-.06-3.808s.012-2.784.06-3.808c.049 1.064.218 1.791.465 2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 016.08 2.525c.636-.247 1.363-.416 2.427-.465C9.53 2.013 9.884 2 12.315 2zM12 7.177a4.823 4.823 0 100 9.646 4.823 4.823 0 000-9.646zm0 7.77a2.947 2.947 0 110-5.893 2.947 2.947 0 010 5.893zM16.837 6.91a1.29 1.29 0 100 2.58 1.29 1.29 0 000-2.58z" clipRule="evenodd" /></svg>
);

const FooterTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-6">{children}</h3>
);

const FooterListItem: React.FC<{ to: string; children: React.ReactNode }> = ({ to, children }) => (
    <li>
        <Link to={to} className="text-sm text-gray-300 hover:text-brand-primary transition-colors">
            {children}
        </Link>
    </li>
);

const IconListItem: React.FC<{ href?: string; imgSrc: string; alt: string; text: string; }> = ({ href, imgSrc, alt, text }) => (
    <li className="flex items-center gap-x-4">
        <div className="w-10 h-10 flex justify-center items-center flex-shrink-0 bg-white p-1 rounded-md">
            <img src={imgSrc} alt={alt} className="max-h-full max-w-full object-contain"/>
        </div>
        {href ? (
            <a href={href} target="_blank" rel="noopener noreferrer" className="text-sm text-gray-300 hover:text-brand-primary transition-colors">
                {text}
            </a>
        ) : (
            <span className="text-sm text-gray-300">{text}</span>
        )}
    </li>
);

const Footer: React.FC = () => {
    return (
        <footer className="bg-brand-dark text-brand-light">
            <div className="container mx-auto py-16 px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-y-12 gap-x-8">
                    {/* Logo and Social */}
                    <div className="col-span-1 md:col-span-2">
                         <Link to="/" className="flex items-center text-xl font-serif font-bold text-white hover:text-brand-primary transition-colors mb-4">
                            <img 
                                src="https://img.ws.mms.shopee.co.id/id-11134233-7ras9-m0yrbrdn2i8l66" 
                                alt="Dermaluv & Dentaluv Logo" 
                                className="h-14 w-14 rounded-full mr-3 object-cover border-2 border-brand-primary/50" 
                            />
                            <span>Dermaluv & Dentaluv</span>
                        </Link>
                        <p className="text-sm text-gray-400 max-w-sm leading-relaxed">
                            Your trusted partner for professional skin and dental care. We combine expertise with the latest technology to bring out your best self.
                        </p>
                        <div className="flex space-x-5 mt-6">
                            <SocialIcon href="https://www.facebook.com/share/17F3ubhY28/" aria-label="Facebook"><FacebookIcon /></SocialIcon>
                            <SocialIcon href="https://www.instagram.com/dermaluv_dentaluv/?hl=en" aria-label="Instagram"><InstagramIcon /></SocialIcon>
                            <SocialIcon href="https://www.instagram.com/dermaluvdentaluv_kbm/?hl=en" aria-label="Instagram Kebumen"><InstagramIcon /></SocialIcon>
                        </div>
                    </div>

                    {/* Links Column */}
                    <div className="col-span-1">
                        <FooterTitle>Quick Links</FooterTitle>
                        <ul className="space-y-4">
                            <FooterListItem to="/treatments">Treatment</FooterListItem>
                            <FooterListItem to="/products">Produk</FooterListItem>
                            <FooterListItem to="/promos">Promo</FooterListItem>
                            <FooterListItem to="/before-after">Before & After</FooterListItem>
                            <FooterListItem to="/clinics">Klinik Kami</FooterListItem>
                            <FooterListItem to="/contact">Kontak & Reservasi</FooterListItem>
                            <FooterListItem to="/login">Login</FooterListItem>
                        </ul>
                    </div>
                    
                    {/* Marketplace Column */}
                    <div className="col-span-1">
                        <FooterTitle>Marketplace</FooterTitle>
                        <ul className="space-y-4">
                             <IconListItem
                                href="http://shopee.co.id/dermaluv"
                                imgSrc="https://tse1.mm.bing.net/th/id/OIP.Uqq2J01zFaRMrqfWZcUJWwHaHa?w=169&h=180&c=7&r=0&o=7&pid=1.7&rm=3"
                                alt="Shopee"
                                text="D&D Beauty Store"
                            />
                            <IconListItem
                                href="https://wa.me/6281234447363"
                                imgSrc="https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/WhatsApp.svg/2048px-WhatsApp.svg.png"
                                alt="WhatsApp"
                                text="DERMALUV"
                            />
                             <IconListItem
                                href="https://wa.me/6281352000256"
                                imgSrc="https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/WhatsApp.svg/2048px-WhatsApp.svg.png"
                                alt="WhatsApp"
                                text="DENTALUV"
                            />
                        </ul>
                    </div>

                    {/* Sertifikasi Column */}
                     <div className="col-span-1">
                        <FooterTitle>Sertifikasi</FooterTitle>
                        <ul className="space-y-4">
                            <IconListItem
                                href="https://cekbpom.pom.go.id/"
                                imgSrc="https://tse1.mm.bing.net/th/id/OIP.DfJI1sLQ2YvdcWT4jKiHNwAAAA?w=200&h=185&c=7&r=0&o=7&pid=1.7&rm=3"
                                alt="Badan POM Certified"
                                text="Badan POM"
                            />
                             <IconListItem
                                href="https://info.halal.go.id/"
                                imgSrc="https://tse1.mm.bing.net/th?q=Logo+Halal+Vector+CD-R&w=120&h=120&c=1&rs=1&qlt=90&cb=1&pid=InlineBlock&mkt=en-ID&cc=ID&setlang=en&adlt=strict&t=1&mw=247"
                                alt="Halal Indonesia Certified"
                                text="Halal Indonesia"
                            />
                        </ul>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="bg-black/20 py-6">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center text-xs text-gray-400">
                    <p>© Copyright Dermaluv & Dentaluv All Rights Reserved.</p>
                    <p className="mt-1">
                        Designed & developed by <a href="https://sugoistudio.dev" target="_blank" rel="noopener noreferrer" className="text-brand-primary hover:underline font-semibold">SugoiStudio</a>
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;