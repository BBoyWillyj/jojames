import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Navbar from "@/components/Navbar";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "Builderon | Modern Construction & Infrastructure",
  description: "We construct your dream projects with high-quality materials and professional teams.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans bg-white text-brand-textDark antialiased`}>
        <Navbar />
        <main>{children}</main>
        
        {/* Footer Inspired by Builderon */}
        <footer className="bg-brand-dark text-white pt-16 pb-8 border-t border-slate-800">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            <div>
              <h3 className="text-2xl font-black uppercase tracking-wider mb-4">
                BUILD<span className="text-brand-accent">ERON</span>
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                We build beautifully with the best possible materials and qualified experts. Creating structures built to last.
              </p>
            </div>
            <div>
              <h4 className="text-lg font-bold uppercase mb-4 text-brand-accent">Useful Links</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li><a href="/about" className="hover:text-white transition">About Us</a></li>
                <li><a href="/services" className="hover:text-white transition">Core Services</a></li>
                <li><a href="/contact" className="hover:text-white transition">Contact Us</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-bold uppercase mb-4 text-brand-accent">Contact Info</h4>
              <p className="text-sm text-slate-400 mb-2">📍 3557 Derek Drive, Orlando, Florida</p>
              <p className="text-sm text-slate-400 mb-2">📞 (+984) 256 897 22</p>
              <p className="text-sm text-slate-400">✉️ info@domain.com</p>
            </div>
          </div>
          <div className="max-w-7xl mx-auto px-6 pt-6 border-t border-slate-800 text-center text-xs text-slate-500">
            Copyright © {new Date().getFullYear()} Builderon. All rights reserved.
          </div>
        </footer>
      </body>
    </html>
  );
}