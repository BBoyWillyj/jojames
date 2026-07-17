import React from 'react';
import Link from 'next/link';

export default function Navbar() {
  return (
    <header className="w-full">
      {/* Top Info Bar */}
      <div className="bg-brand-dark text-white text-xs md:text-sm px-6 py-3 flex flex-wrap justify-between items-center border-b border-slate-800">
        <div className="flex gap-6">
          <span>📞 (+984) 256 897 22</span>
          <span className="hidden sm:inline">✉️ info@domain.com</span>
        </div>
        <div className="hidden md:block">📍 San Andreas, USA</div>
      </div>

      {/* Main Navigation */}
      <nav className="bg-brand-accent text-white px-6 py-4 flex justify-between items-center shadow-lg">
        <div className="text-2xl font-black tracking-wider uppercase">
          BUILD<span className="text-brand-dark">ERON</span>
        </div>
        <ul className="hidden md:flex space-x-6 font-bold uppercase tracking-wide text-sm">
          <li><Link href="/" className="hover:text-brand-dark transition-colors">Home</Link></li>
          <li><Link href="/about" className="hover:text-brand-dark transition-colors">About Us</Link></li>
          <li><Link href="/services" className="hover:text-brand-dark transition-colors">Services</Link></li>
          <li><Link href="/projects" className="hover:text-brand-dark transition-colors">Projects</Link></li>
          <li><Link href="/contact" className="hover:text-brand-dark transition-colors">Contact</Link></li>
        </ul>
        <Link 
          href="/quote" 
          className="bg-brand-dark hover:bg-slate-800 px-5 py-2.5 rounded text-sm font-bold tracking-wider uppercase transition-all"
        >
          Buy Now / Get Quote
        </Link>
      </nav>
    </header>
  );
}