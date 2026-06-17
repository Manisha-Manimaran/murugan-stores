'use client';

import AnimateOnView from './AnimateOnView';

const brands = [
  { id: 1, name: 'Apple', color: '#555555', hoverColor: '#000000', initial: 'A', logo: 'apple' },
  { id: 2, name: 'Samsung', color: '#555555', hoverColor: '#1428A0', initial: 'S', logo: 'samsung' },
  { id: 3, name: 'OnePlus', color: '#555555', hoverColor: '#EB0028', initial: 'O', logo: 'oneplus' },
  { id: 4, name: 'Xiaomi', color: '#555555', hoverColor: '#FF6900', initial: 'X', logo: 'xiaomi' },
  { id: 5, name: 'OPPO', color: '#555555', hoverColor: '#1A8C3A', initial: 'O', logo: 'oppo' },
  { id: 6, name: 'Vivo', color: '#555555', hoverColor: '#415FFF', initial: 'V', logo: 'vivo' },
];

export default function Brands() {
  return (
    <section id="brands" className="py-12 bg-white scroll-mt-[100px]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimateOnView>
          <div className="text-center mb-8">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Brands We Carry
            </h2>
            <p className="text-slate-500 text-sm mt-1">Authorized retailer for all major brands</p>
          </div>
        </AnimateOnView>

        <div className="grid grid-cols-3 sm:grid-cols-6 gap-5">
          {brands.map((brand) => (
            <AnimateOnView key={brand.id}>
              <div className="group flex flex-col items-center gap-3 cursor-pointer">
                <div
                  className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl flex items-center justify-center transition-all duration-300 border-2 border-slate-100 group-hover:shadow-lg"
                  style={{
                    backgroundColor: 'white',
                    borderColor: '#e2e8f0',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = brand.hoverColor;
                    e.currentTarget.style.backgroundColor = `${brand.hoverColor}08`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = '#e2e8f0';
                    e.currentTarget.style.backgroundColor = 'white';
                  }}
                >
                  <span
                    className="font-heading font-bold text-3xl transition-colors duration-300"
                    style={{ color: brand.color }}
                    onMouseEnter={(e) => { e.currentTarget.style.color = brand.hoverColor; }}
                    onMouseLeave={(e) => { e.currentTarget.style.color = brand.color; }}
                  >
                    {brand.initial}
                  </span>
                </div>
                <span
                  className="font-heading font-semibold text-sm text-slate-600 transition-colors duration-300 group-hover:text-slate-900"
                >
                  {brand.name}
                </span>
              </div>
            </AnimateOnView>
          ))}
        </div>
      </div>
    </section>
  );
}
