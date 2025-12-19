// src/app/contact/page.js (IMPROVED)
"use client";

import { useState } from 'react';

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call (Replace with actual submission)
    setTimeout(() => {
      setSubmitStatus('success');
      setFormData({ name: '', email: '', message: '' });
      setIsSubmitting(false);
      
      setTimeout(() => setSubmitStatus(null), 3000);
    }, 1500);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="pt-32 pb-20 px-6 max-w-2xl mx-auto bg-[#Fdfbf8] min-h-screen">
      <h1 className="text-5xl font-serif mb-8 text-center text-black">Contact Us</h1>
      
      {submitStatus === 'success' && (
        <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded text-green-800 text-center">
          ✓ Message sent successfully! We'll get back to you soon.
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-bold uppercase tracking-widest mb-2 text-black">Name</label>
          <input 
            type="text" 
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full border-b border-gray-300 py-2 outline-none focus:border-black transition bg-transparent" 
            placeholder="Your Name" 
          />
        </div>
        <div>
          <label className="block text-sm font-bold uppercase tracking-widest mb-2 text-black">Email</label>
          <input 
            type="email" 
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full border-b border-gray-300 py-2 outline-none focus:border-black transition bg-transparent" 
            placeholder="email@example.com" 
          />
        </div>
        <div>
          <label className="block text-sm font-bold uppercase tracking-widest mb-2 text-black">Message</label>
          <textarea 
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            className="w-full border-b border-gray-300 py-2 outline-none focus:border-black transition h-32 bg-transparent resize-none text-black" 
            placeholder="How can we help?"
          ></textarea>
        </div>
        <button 
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-black text-white py-4 font-bold uppercase tracking-widest hover:bg-gray-800 transition disabled:bg-gray-400"
        >
          {isSubmitting ? 'Sending...' : 'Send Message'}
        </button>
      </form>
    </div>
  );
}
