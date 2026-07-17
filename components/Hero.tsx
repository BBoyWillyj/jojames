import React from 'react';

export default function Hero() {
  return (
    <section className="relative h-[80vh] flex items-center justify-center bg-brand-dark overflow-hidden">
      {/* Background Image with Deep Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-30 mix-blend-overlay"
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=1200')` }}
      />
      
      {/* Hero Content */}
      <div className="relative z-10 text-center text-white px-6 max-w-4xl">
        <h3 className="text-brand-accent tracking-[0.2em] font-black uppercase text-sm mb-4">
          We Construct Your Dream Projects
        </h3>
        <h1 className="text-4xl md:text-7xl font-extrabold tracking-tight uppercase leading-tight mb-6">
          Build Your Future <br/>
          <span className="text-brand-accent">With Us Today</span>
        </h1>
        <p className="text-slate-300 max-w-xl mx-auto mb-8 text-base md:text-lg">
          We deliver world-class infrastructure, building beautifully with the best possible materials and qualified experts.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <button className="bg-brand-accent hover:bg-white hover:text-brand-accent transition-colors font-bold uppercase tracking-wider px-8 py-4 text-sm rounded shadow-lg">
            Learn More
          </button>
          <button className="border-2 border-white hover:border-brand-accent hover:text-brand-accent transition-colors font-bold uppercase tracking-wider px-8 py-4 text-sm rounded">
            Our Portfolio
          </button>
        </div>
      </div>
    </section>
  );
}