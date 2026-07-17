"use client";

import React, { useState } from 'react';
import { db } from '@/lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

export default function ContactForm() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [status, setStatus] = useState({ type: '', message: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: '', message: '' });

    try {
      // Add data straight to Firestore 'inquiries' collection
      await addDoc(collection(db, "inquiries"), {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        message: formData.message,
        createdAt: serverTimestamp() // Generates accurate Firestore timestamp
      });

      setStatus({ type: 'success', message: 'Inquiry submitted successfully! We will contact you soon.' });
      setFormData({ name: '', email: '', phone: '', message: '' });
    } catch (error: any) {
      console.error("Firebase Error: ", error);
      setStatus({ type: 'error', message: 'Failed to submit inquiry. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-brand-gray p-8 rounded shadow-lg max-w-xl mx-auto space-y-5">
      <div className="space-y-1">
        <span className="text-brand-accent tracking-widest uppercase font-black text-xs">Get In Touch</span>
        <h2 className="text-3xl font-black text-brand-dark uppercase">Contact & Hire Us</h2>
      </div>

      <input 
        type="text" 
        placeholder="Your Name*" 
        required 
        disabled={loading}
        className="w-full p-3.5 border border-slate-200 rounded focus:border-brand-accent focus:ring-1 focus:ring-brand-accent focus:outline-none transition"
        value={formData.name}
        onChange={e => setFormData({...formData, name: e.target.value})}
      />

      <input 
        type="email" 
        placeholder="Your Email*" 
        required 
        disabled={loading}
        className="w-full p-3.5 border border-slate-200 rounded focus:border-brand-accent focus:ring-1 focus:ring-brand-accent focus:outline-none transition"
        value={formData.email}
        onChange={e => setFormData({...formData, email: e.target.value})}
      />

      <input 
        type="tel" 
        placeholder="Your Number" 
        disabled={loading}
        className="w-full p-3.5 border border-slate-200 rounded focus:border-brand-accent focus:ring-1 focus:ring-brand-accent focus:outline-none transition"
        value={formData.phone}
        onChange={e => setFormData({...formData, phone: e.target.value})}
      />

      <textarea 
        placeholder="Enter your message*" 
        rows={4}
        required
        disabled={loading}
        className="w-full p-3.5 border border-slate-200 rounded focus:border-brand-accent focus:ring-1 focus:ring-brand-accent focus:outline-none transition"
        value={formData.message}
        onChange={e => setFormData({...formData, message: e.target.value})}
      />

      <button 
        type="submit" 
        disabled={loading}
        className="w-full bg-brand-accent hover:bg-brand-dark text-white font-extrabold p-4 uppercase tracking-wider transition-colors duration-200 rounded text-sm disabled:bg-slate-400"
      >
        {loading ? 'Sending...' : 'Submit Message'}
      </button>

      {status.message && (
        <div className={`p-3 rounded text-center text-sm font-semibold ${
          status.type === 'success' ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'
        }`}>
          {status.message}
        </div>
      )}
    </form>
  );
}