'use client';

import { useState } from 'react';
import Image from 'next/image';
import { 
  Users, 
  Briefcase, 
  UserCheck, 
  Building2, 
  ChevronLeft, 
  ChevronRight, 
  Quote 
} from 'lucide-react';

interface Testimonial {
  id: number;
  quote: string;
  author: string;
  role: string;
  avatar: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    quote:
      "Tempora illo placeat do senectus atque? Corporis ratione dolore? Elit quia, expedita? Eget tellus lorem amet ducimus ipsa duis malesuada urna dolorum! Dapibus lacinia bibendum, dictumst!",
    author: "Author Smith",
    role: "Customer",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80",
  },
  {
    id: 2,
    quote:
      "Workmanship and professionalism were beyond expectations. Their attention to detail and commitment to quality materials gave us total peace of mind throughout the project.",
    author: "Sammy James",
    role: "Customer",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80",
  },
  {
    id: 3,
    quote:
      "Highly professional staff and accurate testing processes. They delivered on time with unmatched quality. We look forward to collaborating on future developments.",
    author: "Alison White",
    role: "Customer",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=300&q=80",
  },
];

const stats = [
  {
    id: 1,
    icon: Users,
    value: "15,000+",
    label: "Happy Customers",
  },
  {
    id: 2,
    icon: Briefcase,
    value: "2,800+",
    label: "Projects Done",
  },
  {
    id: 3,
    icon: UserCheck,
    value: "750+",
    label: "Qualified Employees",
  },
  {
    id: 4,
    icon: Building2,
    value: "88+",
    label: "Office Branches",
  },
];

export default function TestimonialsAndStats() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const current = testimonials[currentIndex];

  return (
    <section className="w-full bg-slate-900 text-white pt-16 pb-12">
      {/* ---------------- TESTIMONIALS SECTION ---------------- */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 overflow-hidden rounded-2xl shadow-2xl bg-slate-800">
          
          {/* Left Block: Modernized Orange Accent Box */}
          <div className="lg:col-span-6 bg-gradient-to-br from-orange-500 to-amber-600 p-8 md:p-12 lg:p-16 flex flex-col justify-between relative">
            
            {/* Header */}
            <div>
              <span className="inline-block px-3 py-1 text-xs font-bold tracking-widest text-orange-900 uppercase bg-orange-200/40 rounded-full mb-4">
                Testimonials
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-tight">
                APPRECIATED BY OUR CLIENTS
              </h2>
            </div>

            {/* Testimonial Content Box */}
            <div className="my-8 relative">
              <Quote className="w-12 h-12 text-orange-300/40 mb-4" />
              
              <div className="flex items-center gap-4 mb-6">
                <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-white/60 shadow-md">
                  <Image
                    src={current.avatar}
                    alt={current.author}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-white">{current.author}</h4>
                  <p className="text-orange-100 text-sm">{current.role}</p>
                </div>
              </div>

              <p className="text-orange-50 text-base md:text-lg italic leading-relaxed">
                "{current.quote}"
              </p>
            </div>

            {/* Slider Controls */}
            <div className="flex items-center justify-between pt-4 border-t border-orange-400/30">
              {/* Dots */}
              <div className="flex space-x-2">
                {testimonials.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentIndex(idx)}
                    className={`h-2.5 rounded-full transition-all duration-300 ${
                      idx === currentIndex ? "w-8 bg-white" : "w-2.5 bg-orange-300/50"
                    }`}
                    aria-label={`Go to slide ${idx + 1}`}
                  />
                ))}
              </div>

              {/* Navigation Arrows */}
              <div className="flex space-x-2">
                <button
                  onClick={handlePrev}
                  className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={handleNext}
                  className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                  aria-label="Next testimonial"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>

          </div>

          {/* Right Block: Image Context */}
          <div className="lg:col-span-6 relative min-h-[350px] lg:min-h-full">
            <Image
              src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80"
              alt="Construction Worker"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent lg:hidden" />
          </div>

        </div>
      </div>

      {/* ---------------- STATS SECTION ---------------- */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8 bg-slate-800/60 backdrop-blur-md rounded-xl p-8 border border-slate-700/50">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.id} className="flex flex-col items-center text-center p-4">
                <div className="p-3 bg-orange-500/10 text-orange-400 rounded-xl mb-3">
                  <Icon className="w-7 h-7" />
                </div>
                <span className="text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
                  {stat.value}
                </span>
                <span className="text-sm font-medium text-slate-400 mt-1">
                  {stat.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}