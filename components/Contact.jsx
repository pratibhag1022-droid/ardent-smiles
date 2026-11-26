'use client';

import { useState } from 'react';
import { MapPin, Phone, Mail, CheckCircle } from 'lucide-react';
import WordReveal from '@/components/motion/WordReveal';
import ScrollReveal from '@/components/motion/ScrollReveal';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: 'Root Canal Treatment',
    date: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        phone: '',
        email: '',
        service: 'Root Canal Treatment',
        date: '',
        message: '',
      });
    }, 4000);
  };

  return (
    <section id="contact" className="scroll-mt-24 bg-gray-200 py-16 lg:py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <WordReveal
            text="Visit Our Premier Dental Clinic in Nerul"
            as="h3"
            className="text-2xl md:text-4xl font-semibold uppercase text-center mb-2 text-[#154367]"
            delay={100}
            staggerDelay={45}
          />
          <ScrollReveal delay={250} direction="up" distance={16}>
            <h2 className="text-lg md:text-xl font-bold text-center text-[#154367] leading-snug">
              Book a consultation with your local dentist in Nerul!
            </h2>
          </ScrollReveal>
        </div>

        <div className="flex flex-col lg:flex-row gap-10">
          {/* Left Column: Clinic Address & Map */}
          <ScrollReveal delay={150} direction="right" distance={24} className="flex-1 flex flex-col gap-6">
            <div className="bg-white p-6 rounded-lg border-l-4 border-yellow-500 shadow-md">
              <div className="flex items-start gap-3">
                <MapPin className="w-6 h-6 text-[#154367] shrink-0 mt-1" />
                <div>
                  <h4 className="text-lg font-bold text-[#154367] mb-1">Our Clinic</h4>
                  <p className="text-slate-700 text-sm leading-relaxed">
                    Shop No. 02, Gr. Floor, Shivalik Apartment, Plot No. 220-221, Sector 6, Nerul,
                    Navi Mumbai, Maharashtra 400706
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg border-l-4 border-yellow-500 shadow-md">
              <div className="flex items-start gap-3">
                <Phone className="w-6 h-6 text-[#154367] shrink-0 mt-1" />
                <div>
                  <h4 className="text-lg font-bold text-[#154367] mb-1">Contact Details</h4>
                  <p className="text-slate-700 text-sm mb-1">
                    Phone:{' '}
                    <a
                      href="tel:+918097592505"
                      className="font-semibold text-[#154367] hover:underline"
                    >
                      +91 80975 92505
                    </a>
                  </p>
                  <p className="text-slate-700 text-sm">
                    Email:{' '}
                    <a
                      href="mailto:ardentsmiles2025@gmail.com"
                      className="font-semibold text-[#154367] hover:underline"
                    >
                      ardentsmiles2025@gmail.com
                    </a>
                  </p>
                </div>
              </div>
            </div>

            {/* Embedded Google Map */}
            <div className="w-full h-64 rounded-lg overflow-hidden border-2 border-yellow-500/50 shadow-md bg-white">
              <iframe
                title="Clinic Location"
                src="https://maps.google.com/maps?q=Ardent+Smiles+Nerul+Navi+Mumbai&t=&z=15&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full border-0"
                allowFullScreen=""
                loading="lazy"
              />
            </div>
          </ScrollReveal>

          {/* Right Column: Appointment Booking Form */}
          <ScrollReveal delay={250} direction="left" distance={24} className="flex-1">
            <div className="bg-[#154367] text-white p-8 rounded-2xl shadow-2xl border-l-4 border-yellow-500 relative">
              <h3 className="text-2xl font-bold uppercase tracking-wider mb-6">
                <span className="bg-gradient-to-r from-[#DAA520] via-[#FFD700] to-[#B8860B] bg-clip-text text-transparent">
                  Book Appointment
                </span>
              </h3>

            {submitted ? (
              <div className="py-12 text-center space-y-3 bg-white/10 rounded-lg p-6">
                <CheckCircle className="w-12 h-12 text-green-400 mx-auto" />
                <h4 className="text-xl font-bold text-white">Thank you!</h4>
                <p className="text-slate-200 text-sm">
                  Your appointment request has been recorded. Our team will contact you shortly to
                  confirm the time slot.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider mb-1 text-slate-200">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter full name"
                    className="w-full px-4 py-2.5 rounded-md bg-black/30 border border-white/20 text-white placeholder-slate-400 focus:outline-none focus:border-yellow-400 text-sm"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider mb-1 text-slate-200">
                      Mobile Number
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="w-full px-4 py-2.5 rounded-md bg-black/30 border border-white/20 text-white placeholder-slate-400 focus:outline-none focus:border-yellow-400 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider mb-1 text-slate-200">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full px-4 py-2.5 rounded-md bg-black/30 border border-white/20 text-white placeholder-slate-400 focus:outline-none focus:border-yellow-400 text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider mb-1 text-slate-200">
                      Dental Treatment
                    </label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-md bg-slate-800 border border-white/20 text-white focus:outline-none focus:border-yellow-400 text-sm"
                    >
                      <option value="Root Canal Treatment">Root Canal Treatment</option>
                      <option value="Dental Implants">Dental Implants</option>
                      <option value="Teeth Cleaning and Whitening">Teeth Cleaning & Whitening</option>
                      <option value="Smile Designing">Smile Designing / Veneers</option>
                      <option value="Braces & Aligners">Braces & Clear Aligners</option>
                      <option value="Tooth Extraction">Tooth Extraction</option>
                      <option value="Other Consultation">Other Consultation</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider mb-1 text-slate-200">
                      Preferred Date
                    </label>
                    <input
                      type="date"
                      required
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-md bg-slate-800 border border-white/20 text-white focus:outline-none focus:border-yellow-400 text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider mb-1 text-slate-200">
                    Message / Concerns (Optional)
                  </label>
                  <textarea
                    rows={3}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Briefly describe your dental issue or requested time..."
                    className="w-full px-4 py-2 rounded-md bg-black/30 border border-white/20 text-white placeholder-slate-400 focus:outline-none focus:border-yellow-400 text-sm"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-md font-bold text-[#001925] bg-yellow-400 hover:bg-yellow-300 transition-colors duration-200 shadow-lg text-base cursor-pointer"
                >
                  Book An Appointment
                </button>
              </form>
            )}
          </div>
        </ScrollReveal>
      </div>
      </div>
    </section>
  );
}
