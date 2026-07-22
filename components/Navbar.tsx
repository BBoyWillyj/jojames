"use client";

import React, { useState } from 'react';
import Link from 'next/link';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  const phoneNumber = '08038652897';
  const prefilledMessage =
    "Hi! I came across your construction company and I'm interested in learning more about your services. I have a few questions and would appreciate your assistance when you're available. Thank you!";

  const getWhatsAppLink = () => {
    const encodedMessage = encodeURIComponent(prefilledMessage);
    return `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
  };

  return (
    <header className="w-full">
      <nav className="bg-brand-accent text-white px-4 py-4 shadow-lg sm:px-6">
        <div className="flex items-center justify-between">
          <div className="text-2xl font-black tracking-wider uppercase">
            JO<span className="text-brand-dark">JAMES</span>
          </div>

          <ul className="hidden md:flex space-x-6 font-bold uppercase tracking-wide text-sm">
            <li><Link href="/" className="hover:text-brand-dark transition-colors">Home</Link></li>
            <li><Link href="/about" className="hover:text-brand-dark transition-colors">About Us</Link></li>
            <li><Link href="/services" className="hover:text-brand-dark transition-colors">Services</Link></li>
            <li><Link href="/contact" className="hover:text-brand-dark transition-colors">Contact</Link></li>
          </ul>

          <a
            href={getWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex bg-brand-dark hover:bg-slate-800 px-5 py-2.5 rounded text-sm font-bold tracking-wider uppercase transition-all"
          >
            Contact Us
          </a>

          <button
            type="button"
            className="inline-flex items-center justify-center rounded-md p-2 text-white hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white/50 md:hidden"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={isMenuOpen}
          >
            <span className="sr-only">Open main menu</span>
            <div className="flex flex-col space-y-1.5">
              <span className="block h-0.5 w-6 bg-current" />
              <span className="block h-0.5 w-6 bg-current" />
              <span className="block h-0.5 w-6 bg-current" />
            </div>
          </button>
        </div>

        {isMenuOpen && (
          <div className="mt-4 flex flex-col space-y-3 border-t border-white/20 pt-4 md:hidden">
            <Link href="/" onClick={closeMenu} className="font-bold uppercase tracking-wide text-sm hover:text-brand-dark transition-colors">
              Home
            </Link>
            <Link href="/about" onClick={closeMenu} className="font-bold uppercase tracking-wide text-sm hover:text-brand-dark transition-colors">
              About Us
            </Link>
            <Link href="/services" onClick={closeMenu} className="font-bold uppercase tracking-wide text-sm hover:text-brand-dark transition-colors">
              Services
            </Link>
            <Link href="/contact" onClick={closeMenu} className="font-bold uppercase tracking-wide text-sm hover:text-brand-dark transition-colors">
              Contact
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
}