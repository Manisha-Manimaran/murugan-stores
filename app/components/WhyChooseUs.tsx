'use client';

import AnimateOnView from './AnimateOnView';

const reasons = [
  {
    title: 'Genuine Warranty',
    desc: 'All products come with official manufacturer warranty and original bill.',
    icon: 'shield',
  },
  {
    title: 'Best Prices',
    desc: 'Competitive pricing with price match guarantee on every product.',
    icon: 'currency',
  },
  {
    title: 'Expert Advice',
    desc: 'Our knowledgeable staff helps you find the perfect device for your needs.',
    icon: 'lightbulb',
  },
  {
    title: 'Fast Service',
    desc: 'Quick checkout, instant exchange evaluation, and same-day support.',
    icon: 'clock',
  },
];

export default function WhyChooseUs() {
  return (
    <section id="whychoose" className="py-12 bg-slate-900 scroll-mt-[100px]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimateOnView>
          <div className="text-center mb-8">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white tracking-tight mb-2">
              Why Choose Murugan Stores
            </h2>
            <p className="text-slate-400 text-sm max-w-xl mx-auto">
              What makes us your most trusted mobile store in town
            </p>
          </div>
        </AnimateOnView>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {reasons.map((r) => (
            <AnimateOnView key={r.title}>
              <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700 hover:border-indigo-600/50 hover:shadow-xl hover:shadow-indigo-600/5 transition-all duration-300 group">
                <div className="w-12 h-12 rounded-xl bg-indigo-600/20 flex items-center justify-center mb-4 group-hover:bg-indigo-600/30 transition-colors">
                  {r.icon === 'shield' && (
                    <svg className="w-6 h-6 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                  )}
                  {r.icon === 'currency' && (
                    <svg className="w-6 h-6 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  )}
                  {r.icon === 'lightbulb' && (
                    <svg className="w-6 h-6 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>
                  )}
                  {r.icon === 'clock' && (
                    <svg className="w-6 h-6 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  )}
                </div>
                <h3 className="font-heading font-bold text-white text-base mb-1.5">{r.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{r.desc}</p>
              </div>
            </AnimateOnView>
          ))}
        </div>
      </div>
    </section>
  );
}
