import React from 'react';
import Link from 'next/link';

export default function Navbar() {
  return (
    <header className="w-full">
      

      {/* Main Navigation */}
      <nav className="bg-brand-accent text-white px-6 py-4 flex justify-between items-center shadow-lg">
        <div className="text-2xl font-black tracking-wider uppercase">
          JO<span className="text-brand-dark">JAMES</span>
        </div>
        <ul className="hidden md:flex space-x-6 font-bold uppercase tracking-wide text-sm">
          <li><Link href="/" className="hover:text-brand-dark transition-colors">Home</Link></li>
          <li><Link href="/about" className="hover:text-brand-dark transition-colors">About Us</Link></li>
          <li><Link href="/services" className="hover:text-brand-dark transition-colors">Services</Link></li>
          
          <li><Link href="/contact" className="hover:text-brand-dark transition-colors">Contact</Link></li>
        </ul>
        <Link 
          href="/quote" 
          className="bg-brand-dark hover:bg-slate-800 px-5 py-2.5 rounded text-sm font-bold tracking-wider uppercase transition-all"
        >
          Contact Us
        </Link>
      </nav>
    </header>
  );
}