'use client';

import AnimateOnView from './AnimateOnView';
import { GalleryItem } from '@/types';

interface StoreGalleryProps {
  gallery: GalleryItem[];
}

export default function StoreGallery({ gallery }: StoreGalleryProps) {
  return (
    <section id="gallery" className="py-12 bg-slate-50 scroll-mt-[100px]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimateOnView>
          <div className="text-center mb-8">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mb-2">
              Our Showroom
            </h2>
            <p className="text-slate-500 text-sm max-w-xl mx-auto">
              Step into our premium mobile showroom
            </p>
          </div>
        </AnimateOnView>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {gallery.slice(0, 4).map((item, i) => (
            <AnimateOnView key={item.id}>
              <div
                className={`group relative overflow-hidden rounded-2xl ${
                  i === 0 ? 'h-64 lg:h-80' : i === 1 ? 'h-48 lg:h-56' : i === 2 ? 'h-48 lg:h-56' : 'h-64 lg:h-80'
                }`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute bottom-0 left-0 right-0 p-5 opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0">
                  <span className="text-white font-heading font-semibold text-sm">{item.title}</span>
                </div>
              </div>
            </AnimateOnView>
          ))}
        </div>
      </div>
    </section>
  );
}
