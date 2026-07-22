'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { 
  FolderKanban, 
  Trash2, 
  Layers, 
  Truck, 
  UserCheck, 
  Wrench, 
  Hammer, 
  Zap,
  Users,
  Briefcase,
  Building2,
  Phone,
  Mail,
  MapPin,
} from 'lucide-react';

const services = [
  {
    id: 1,
    title: "Project Management",
    description: "End-to-end oversight ensuring civil engineering projects are executed on time, within budget, and up to industrial standards.",
    icon: FolderKanban,
  },
  {
    id: 2,
    title: "Wastage & Cleaning",
    description: "Eco-conscious debris removal, site clearance, and post-construction waste recycling protocols.",
    icon: Trash2,
  },
  {
    id: 3,
    title: "Metallic Engineering",
    description: "Heavy structural steel fabrication, welding, and load-bearing framework installations.",
    icon: Layers,
  },
  {
    id: 4,
    title: "Modern Equipment",
    description: "Utilization of advanced machinery and precision tools to accelerate complex build timelines safely.",
    icon: Truck,
  },
  {
    id: 5,
    title: "Qualified Employees",
    description: "Certified site managers, licensed structural engineers, and skilled technicians for every operational layer.",
    icon: UserCheck,
  },
  {
    id: 6,
    title: "Constant Maintenance",
    description: "Scheduled structural safety audits, preventative inspections, and emergency facility repairs.",
    icon: Wrench,
  },
  {
    id: 7,
    title: "Carpentry Projects",
    description: "Custom architectural woodwork, heavy formwork timbering, and high-end interior joinery.",
    icon: Hammer,
  },
  {
    id: 8,
    title: "House-Wiring Projects",
    description: "Commercial and residential electrical grid design, conduit routing, and high-voltage systems.",
    icon: Zap,
  },
];

const stats = [
  { id: 1, icon: Users, value: "15,000+", label: "Happy Customers" },
  { id: 2, icon: Briefcase, value: "2,800+", label: "Projects Done" },
  { id: 3, icon: UserCheck, value: "750+", label: "Skilled Employees" },
  { id: 4, icon: Building2, value: "88+", label: "Office Branches" },
];

export default function ServicesPage() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission logic
    alert('Thank you for contacting us. We will get back to you shortly!');
  };

  return (
    <div className="w-full bg-slate-950 text-slate-100 font-sans selection:bg-orange-500 selection:text-white">

      {/* ---------------- HERO HEADER ---------------- */}
      <section className="relative w-full h-[40vh] min-h-[320px] flex items-center justify-center overflow-hidden border-b border-slate-800">
        <Image
          src="https://images.unsplash.com/photo-1541888946425-d0fbb186a5b7?auto=format&fit=crop&w=2000&q=80"
          alt="Construction Services Header"
          fill
          priority
          className="object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-transparent" />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <span className="inline-block px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-orange-400 bg-orange-500/10 border border-orange-500/20 rounded-full mb-3">
            Flawless Services
          </span>
          <h1 className="text-4xl md:text-5xl font-black tracking-tight text-white uppercase">
            Our Top Notch <span className="text-orange-500">Services</span>
          </h1>
        </div>
      </section>

      {/* ---------------- SERVICES GRID SECTION ---------------- */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-slate-400 text-base md:text-lg leading-relaxed">
            Delivering full-spectrum structural and engineering solutions with precision, modern equipment, and an unyielding commitment to safety.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div 
                key={service.id} 
                className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-orange-500/50 transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 bg-orange-500/10 text-orange-500 rounded-xl flex items-center justify-center mb-5 group-hover:bg-orange-500 group-hover:text-slate-950 transition-all">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{service.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed mb-6">
                    {service.description}
                  </p>
                </div>
                <Link 
                  href="#" 
                  className="text-xs font-bold uppercase tracking-wider text-orange-400 hover:text-orange-300 transition-colors inline-flex items-center gap-1"
                >
                  Learn More &rarr;
                </Link>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}