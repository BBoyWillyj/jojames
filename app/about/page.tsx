'use client';

import { useState } from 'react';
import Image from 'next/image';
import { 
  CheckCircle2, 
  Play, 
  Target, 
  Eye, 
  Award, 
  ChevronLeft, 
  ChevronRight, 
  Quote,
  Users,
  Briefcase,
  UserCheck,
  Building2,
  HardHat,
  Compass,
  Hammer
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
      "Apex Structural delivered our 12-story commercial complex two weeks ahead of schedule. Their commitment to structural integrity and safety standards is unmatched in the industry.",
    author: "Marcus Vance",
    role: "VP of Infrastructure, Urban Heights Group",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80",
  },
  {
    id: 2,
    quote:
      "From initial architectural assessment to final inspection, the team demonstrated absolute precision. The quality of heavy concrete pouring and steelwork was top-class.",
    author: "Elena Rostova",
    role: "Director of Facilities, Industrial Dynamics",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80",
  },
  {
    id: 3,
    quote:
      "Managing complex civil engineering projects requires transparent communication. Apex kept us informed at every milestone with zero compromise on engineering standards.",
    author: "David Sterling",
    role: "Chief Engineer, Apex Capital Partners",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=300&q=80",
  },
];

const stats = [
  { id: 1, icon: Users, value: "1,250+", label: "Happy Clients" },
  { id: 2, icon: Briefcase, value: "480+", label: "Projects Completed" },
  { id: 3, icon: UserCheck, value: "320+", label: "Qualified Engineers" },
  { id: 4, icon: Building2, value: "14", label: "Regional Offices" },
];

const processSteps = [
  {
    id: 1,
    step: "01",
    title: "Define & Design",
    icon: Compass,
    description: "Detailed structural site analysis, BIM modeling, and full architectural feasibility blueprints tailored to project requirements."
  },
  {
    id: 2,
    step: "02",
    title: "Estimate & Plan",
    icon: HardHat,
    description: "Comprehensive cost estimation, material procurement scheduling, risk assessment, and regulatory compliance clearance."
  },
  {
    id: 3,
    step: "03",
    title: "Build & Deliver",
    icon: Hammer,
    description: "Precision execution by certified engineers under rigorous ISO safety standards with real-time progress reporting."
  }
];

export default function AboutUsPage() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const handleNext = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const activeTestimonial = testimonials[currentTestimonial];

  return (
    <div className="w-full bg-slate-950 text-slate-100 font-sans selection:bg-orange-500 selection:text-white">
      
      {/* ---------------- HERO HEADER SECTION ---------------- */}
      <section className="relative w-full h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden border-b border-slate-800">
        <Image
          src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=2000&q=80"
          alt="Construction Site Background"
          fill
          priority
          className="object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <span className="inline-block px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-orange-400 bg-orange-500/10 border border-orange-500/20 rounded-full mb-4">
            Industrial Excellence
          </span>
          <h1 className="text-4xl md:text-6xl font-black tracking-tight text-white uppercase">
            About <span className="text-orange-500">Apex Structural</span>
          </h1>
          <p className="mt-4 text-slate-400 max-w-2xl mx-auto text-base md:text-lg">
            Engineering the future of modern architecture through innovation, sustainability, and uncompromising craftsmanship.
          </p>
        </div>
      </section>

      {/* ---------------- INTRODUCTION & HIGHLIGHTS ---------------- */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column */}
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs font-extrabold uppercase tracking-widest text-orange-500 bg-orange-500/10 border border-orange-500/20 px-3 py-1 rounded-md">
              Introduction
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
              HOW WE BECAME THE INDUSTRY LEADERS IN MODERN CONSTRUCTION
            </h2>
            <p className="text-slate-400 leading-relaxed text-base">
              With over two decades of experience, we tackle high-complexity civil projects, commercial towers, and industrial facilities. Our integrated delivery method minimizes risk and maximizes structural performance.
            </p>

            <div className="space-y-3 pt-2">
              {[
                "ISO 9001 Certified Quality & Safety Control Systems",
                "Licensed & Highly Professional Engineering Staff",
                "Unrivaled Workmanship & Premium Structural Materials"
              ].map((item, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
                  <span className="text-slate-200 font-medium text-sm sm:text-base">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column Quote Box */}
          <div className="lg:col-span-6 bg-slate-900 border border-slate-800 rounded-2xl p-8 sm:p-10 relative overflow-hidden shadow-xl">
            <div className="absolute top-0 right-0 transform translate-x-4 -translate-y-4 w-32 h-32 bg-orange-500/10 rounded-full blur-2xl" />
            <blockquote className="relative z-10">
              <p className="text-xl sm:text-2xl font-bold text-white italic leading-snug">
                “We build with precision, relying on advanced structural modeling and the highest grade materials to redefine urban skylines.”
              </p>
              <footer className="mt-6 flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-orange-500 flex items-center justify-center font-bold text-slate-950 text-lg">
                  HS
                </div>
                <div>
                  <div className="font-bold text-white uppercase tracking-wider text-sm">Henry Scott</div>
                  <div className="text-orange-400 text-xs">Founder & Chief Executive Officer</div>
                </div>
              </footer>
            </blockquote>
          </div>

        </div>

        {/* Mission, Vision, Value Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
          {[
            {
              title: "OUR MISSION",
              icon: Target,
              text: "To execute landmark construction projects using innovative engineering, prioritizing safety, speed, and client specifications."
            },
            {
              title: "OUR VISION",
              icon: Eye,
              text: "To be the premier structural enterprise worldwide, pioneering sustainable urban infrastructure for generations to come."
            },
            {
              title: "OUR VALUES",
              icon: Award,
              text: "Absolute transparency, strict adherence to safety protocol, zero compromise on material durability, and environmental responsibility."
            }
          ].map((card, i) => {
            const Icon = card.icon;
            return (
              <div key={i} className="bg-slate-900/60 border border-slate-800/80 p-8 rounded-xl hover:border-orange-500/50 transition-colors group">
                <div className="w-12 h-12 bg-orange-500/10 rounded-lg flex items-center justify-center mb-6 text-orange-500 group-hover:bg-orange-500 group-hover:text-slate-950 transition-all">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3 tracking-wide">{card.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{card.text}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ---------------- FEATURE PROCESS SECTION ---------------- */}
      <section className="py-20 bg-slate-900/40 border-y border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-extrabold uppercase tracking-widest text-orange-500 bg-orange-500/10 border border-orange-500/20 px-3 py-1 rounded-md">
              Execution Strategy
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mt-3 uppercase">
              OUR WORKING PROCESS
            </h2>
            <p className="text-slate-400 mt-3 text-base">
              A streamlined, three-stage engineering methodology designed to transition projects seamlessly from blueprint concept to structural handoff.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {processSteps.map((step) => {
              const StepIcon = step.icon;
              return (
                <div key={step.id} className="relative bg-slate-900 border border-slate-800 rounded-xl p-8 hover:border-slate-700 transition-all">
                  <div className="flex justify-between items-center mb-6">
                    <span className="text-3xl font-black text-orange-500/30">{step.step}</span>
                    <div className="p-3 bg-slate-800 rounded-lg text-orange-400">
                      <StepIcon className="w-6 h-6" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{step.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>


    </div>
  );
}