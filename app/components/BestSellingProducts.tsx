'use client';

import AnimateOnView from './AnimateOnView';
import { Product } from '@/types';

interface BestSellingProductsProps {
  products: Product[];
  whatsapp: string;
}

export default function BestSellingProducts({ products, whatsapp }: BestSellingProductsProps) {
  return (
    <section id="products" className="py-12 bg-slate-50 scroll-mt-[100px]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimateOnView>
          <div className="text-center mb-8">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mb-2">
              Featured Products
            </h2>
            <p className="text-slate-500 text-sm max-w-xl mx-auto">
              Most popular choices among our customers
            </p>
          </div>
        </AnimateOnView>

        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {products.map((product) => (
            <AnimateOnView key={product.id}>
              <div className="bg-white rounded-2xl overflow-hidden border border-slate-100 hover:border-slate-200 hover:shadow-xl transition-all duration-300 group">
                <div className="relative aspect-[4/5] overflow-hidden bg-slate-50">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                    <span className="px-3 py-1 rounded-full bg-white/95 backdrop-blur-sm text-slate-900 text-xs font-semibold shadow-sm border border-slate-100">
                      {product.badge}
                    </span>
                  </div>
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300" />
                </div>
                <div className="p-4">
                  <span className="text-[10px] font-semibold text-indigo-600 uppercase tracking-wider">{product.category}</span>
                  <h3 className="font-heading font-bold text-slate-900 text-sm mt-0.5 mb-0.5">{product.name}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed mb-3 line-clamp-2">{product.description}</p>
                  <a
                    href={`https://wa.me/${whatsapp}?text=Hi!%20I%20am%20interested%20in%20${encodeURIComponent(product.name)}.%20Please%20share%20the%20price%20and%20availability.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center w-full px-4 py-2.5 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-500 transition-all hover:scale-[1.02] text-xs shadow-md shadow-indigo-600/20"
                  >
                    <svg className="w-3.5 h-3.5 mr-1.5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
                    Enquire on WhatsApp
                  </a>
                </div>
              </div>
            </AnimateOnView>
          ))}
        </div>
      </div>
    </section>
  );
}
