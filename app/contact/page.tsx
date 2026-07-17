import React from 'react';
import ContactForm from "@/components/ContactForm";

export default function ContactPage() {
  return (
    <section className="py-20 px-6 bg-slate-50 min-h-[90vh]">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        
        {/* Contact Info Column */}
        <div className="space-y-8 lg:pr-8">
          <div>
            <span className="text-brand-accent tracking-widest uppercase font-black text-xs block mb-2">
              Contact Details
            </span>
            <h1 className="text-4xl md:text-5xl font-extrabold text-brand-dark uppercase tracking-tight mb-4">
              Connect with Our Officers
            </h1>
            <p className="text-brand-textMuted text-sm md:text-base leading-relaxed">
              We look forward to collaborating on your project. Fill out the inquiry form, and one of our construction specialists will contact you directly within 24 hours to review your requirements.
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex gap-4 items-start">
              <span className="text-2xl">📍</span>
              <div>
                <h4 className="font-extrabold uppercase text-brand-dark text-sm">Main Headquarters</h4>
                <p className="text-brand-textMuted text-sm">3557 Derek Drive, Orlando, Florida, USA</p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <span className="text-2xl">✉️</span>
              <div>
                <h4 className="font-extrabold uppercase text-brand-dark text-sm">Direct Inquiries</h4>
                <p className="text-brand-textMuted text-sm">info@domain.com</p>
                <p className="text-brand-textMuted text-sm">support@domain.com</p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <span className="text-2xl">📞</span>
              <div>
                <h4 className="font-extrabold uppercase text-brand-dark text-sm">Call Center</h4>
                <p className="text-brand-textMuted text-sm">(+984) 256 897 22 (Mon - Fri, 8AM - 5PM)</p>
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic Firebase Form Column */}
        <div>
          <ContactForm />
        </div>

      </div>
    </section>
  );
}