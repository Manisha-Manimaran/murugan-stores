import HeroSection from './components/HeroSection';
import Brands from './components/Brands';
import SpecialOfferBanner from './components/SpecialOfferBanner';
import BestSellingProducts from './components/BestSellingProducts';
import WhyChooseUs from './components/WhyChooseUs';
import StoreGallery from './components/StoreGallery';
import ReviewsSlider from './components/ReviewsSlider';
import VisitStore from './components/VisitStore';
import { products } from './data/products';
import { reviews } from './data/reviews';
import { gallery } from './data/gallery';
import { socials } from './data/social';

const siteConfig = {
  shopName: 'Murugan Stores',
  phone: '+919876543210',
  whatsapp: '919876543210',
  email: 'info@muruganstores.com',
  address: '123, Main Street, Mumbai - 400001, Maharashtra, India',
  hours: 'Mon - Sat: 10:00 AM - 8:00 PM | Sun: 11:00 AM - 6:00 PM',
};

export default function HomePage() {
  return (
    <>
      <HeroSection
        phone={siteConfig.phone}
        whatsapp={siteConfig.whatsapp}
        heroImage={products[0].image}
      />
      <Brands />
      <SpecialOfferBanner whatsapp={siteConfig.whatsapp} />
      <BestSellingProducts products={products} whatsapp={siteConfig.whatsapp} />
      <WhyChooseUs />
      <StoreGallery gallery={gallery} />
      <ReviewsSlider reviews={reviews} />
      <VisitStore
        phone={siteConfig.phone}
        whatsapp={siteConfig.whatsapp}
        address={siteConfig.address}
        hours={siteConfig.hours}
        email={siteConfig.email}
      />

      <footer className="bg-slate-900 text-slate-400 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            <div>
              <div className="flex items-center gap-2 text-white font-heading font-bold text-base mb-3">
                <svg className="w-5 h-5 text-indigo-400" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="3" y="1" width="22" height="26" rx="4" stroke="currentColor" strokeWidth="1.8" />
                  <rect x="7" y="4" width="14" height="14" rx="1.5" fill="currentColor" opacity="0.15" />
                  <circle cx="14" cy="22" r="2" fill="currentColor" opacity="0.4" />
                  <path d="M10 19.5h8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" opacity="0.5" />
                </svg>
                Murugan Stores
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Your trusted mobile showroom since 2015. Genuine smartphones, expert advice, and after-sales support.
              </p>
            </div>
            <div>
              <h4 className="font-heading font-semibold text-white text-xs mb-3">Quick Links</h4>
              <ul className="space-y-1.5 text-xs">
                {['Brands', 'Offers', 'Products', 'Gallery', 'Reviews', 'Contact'].map((link) => (
                  <li key={link}>
                    <a
                      href={`#${link.toLowerCase()}`}
                      className="text-slate-400 hover:text-indigo-400 transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-heading font-semibold text-white text-xs mb-3">Contact</h4>
              <ul className="space-y-1.5 text-xs">
                <li>
                  <a href={`tel:${siteConfig.phone}`} className="text-slate-400 hover:text-indigo-400 transition-colors">
                    {siteConfig.phone}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${siteConfig.email}`} className="text-slate-400 hover:text-indigo-400 transition-colors">
                    {siteConfig.email}
                  </a>
                </li>
                <li className="text-slate-400">{siteConfig.address}</li>
                <li className="text-slate-400">{siteConfig.hours}</li>
              </ul>
            </div>
            <div>
              <h4 className="font-heading font-semibold text-white text-xs mb-3">Follow Us</h4>
              <div className="flex gap-2">
                {socials.map((s) => (
                  <a
                    key={s.id}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 rounded-xl bg-slate-800 hover:bg-indigo-600/20 flex items-center justify-center transition-colors text-slate-400 hover:text-indigo-400"
                    aria-label={s.name}
                  >
                    <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                      {s.icon === 'instagram' && (
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12s.014 3.668.072 4.948c.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.667.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                      )}
                      {s.icon === 'facebook' && (
                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                      )}
                      {s.icon === 'youtube' && (
                        <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                      )}
                      {s.icon === 'google' && (
                        <path d="M12.545 10.239v3.821h5.445c-.712 2.315-2.647 3.972-5.445 3.972a6.033 6.033 0 010-12.064c1.498 0 2.866.549 3.921 1.453l2.814-2.814A9.969 9.969 0 0012.545 2C7.021 2 2.543 6.477 2.543 12s4.478 10 10.002 10c8.396 0 10.249-7.799 9.426-11.655l-7.426-.106z" />
                      )}
                    </svg>
                  </a>
                ))}
              </div>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-6 text-center text-xs text-slate-500">
            <p>&copy; {new Date().getFullYear()} Murugan Stores. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
