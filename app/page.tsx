import React from 'react';
import Hero from "@/components/Hero";
import ProjectGrid from "@/components/ProjectGrid"; 
import Link from "next/link";
import TestimonialsAndStats from '@/components/TestimonialsAndStats';

export default function Home() {
  const features = [
    { title: "Modern Technique", desc: "Implementing state-of-the-art technologies and automated engineering systems." },
    { title: "Quality Materials", desc: "Sourcing premium-grade, highly durable raw materials to ensure architectural longevity." },
    { title: "Professional Team", desc: "Our certified master builders and engineers guarantee standard compliance at every level." },
    { title: "24/7 Support", desc: "A dedicated project management team to keep you updated at every major construction phase." },
  ];

  const phoneNumber = '08038652897';
  const prefilledMessage =
    "Hi! I came across your construction company and I'm interested in learning more about your services. I have a few questions and would appreciate your assistance when you're available. Thank you!";

  const getWhatsAppLink = () => {
    const encodedMessage = encodeURIComponent(prefilledMessage);
    return `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
  };

  return (
    <>
      {/* Hero Header */}
      <Hero />

      {/* Why Choose Us Section */}
      <section className="py-20 px-6 bg-brand-gray">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
          <div>
            <span className="text-brand-accent tracking-widest uppercase font-black text-xs block mb-2">
              Our Key Advantages
            </span>
            <h2 className="text-4xl font-extrabold text-brand-dark uppercase tracking-tight leading-none mb-6">
              Why Choose Us For Projects!
            </h2>
            <p className="text-brand-textMuted mb-8 text-sm md:text-base">
              We stand apart through our commitment to structural excellence, safe worksite environments, and absolute transparency from blueprints to handover.
            </p>
            <Link
              href="/contact"
              className="inline-block bg-brand-accent hover:bg-brand-dark text-white font-bold tracking-wider uppercase text-xs px-6 py-3.5 transition-colors rounded"
            >
              Get Started Now
            </Link>
          </div>

          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {features.map((feat, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded border border-slate-100 hover:border-brand-accent shadow-sm hover:shadow-md transition-all duration-300"
              >
                {/* Visual Accent Border */}
                <div className="w-10 h-1 bg-brand-accent mb-4" />
                <h3 className="text-lg font-black uppercase text-brand-dark mb-2">{feat.title}</h3>
                <p className="text-brand-textMuted text-xs md:text-sm leading-relaxed">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dynamic Responsive Recent Projects Block */}
      <ProjectGrid />

      {/* Testimonials */}
      <TestimonialsAndStats />

      {/* Fast CTA Section */}
      <section id="contact" className="bg-brand-dark text-white py-16 px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight mb-4">
            Building Long Lasting Relationships
          </h2>
          <p className="text-slate-400 mb-8 max-w-xl mx-auto text-sm">
            Ready to break ground on your next enterprise, commercial, or residential layout? Reach out to our engineers today.
          </p>
          <a
            href={getWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-brand-accent hover:bg-white hover:text-brand-accent text-white font-black tracking-wider uppercase px-8 py-4 rounded transition-all text-sm shadow-lg"
          >
            Contact Us
          </a>
        </div>
      </section>
    </>
  );
}

