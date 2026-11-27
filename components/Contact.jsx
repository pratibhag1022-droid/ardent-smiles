'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  Calendar,
  AlertCircle,
  CheckCircle,
  ExternalLink,
  Star,
  Sun,
  Sunrise,
  Sunset,
  ArrowUpRight,
  ShieldCheck,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import WordReveal from '@/components/motion/WordReveal';

const treatments = [
  'General Consultation',
  'Dental Implants',
  'Root Canal',
  'Teeth Whitening',
  'Braces & Aligners',
  'Cosmetic Dentistry',
  'Pediatric Dentistry',
  'Emergency Care',
];

const timeSlots = [
  { id: 'Morning', label: 'Morning (9–1)', icon: Sunrise },
  { id: 'Afternoon', label: 'Afternoon (1–5)', icon: Sun },
  { id: 'Evening', label: 'Evening (5–9)', icon: Sunset },
];

export default function Contact({ standalone = false }) {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: treatments[0],
    date: '',
    timeSlot: 'Morning',
    notes: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to submit appointment request.');
      }

      setSubmitted(true);

      // Redirect to the dedicated Thank You page with appointment parameters
      const params = new URLSearchParams({
        name: formData.name || '',
        service: formData.service || '',
        date: formData.date || '',
        time: formData.timeSlot || 'Morning',
        phone: formData.phone || '',
      });
      router.push(`/thank-you?${params.toString()}`);
    } catch (err) {
      console.error('Contact form submission error:', err);
      setErrorMessage(
        err.message || 'Something went wrong while submitting. Please call +91 80975 92505 directly.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setErrorMessage('');
    setFormData({
      name: '',
      phone: '',
      email: '',
      service: treatments[0],
      date: '',
      timeSlot: 'Morning',
      notes: '',
    });
  };

  return (
    <section
      id="contact"
      className={`scroll-mt-20 relative overflow-hidden bg-[#0c283e] text-slate-800 ${
        standalone ? 'pt-28 pb-10 sm:pt-32 sm:pb-12' : 'py-10 sm:py-12'
      }`}
    >
      {/* ============================================================ */}
      {/* BACKGROUND: Pure Deep Navy (#0c283e) matching user swatch    */}
      {/* ============================================================ */}
      <div className="absolute inset-0 z-0 pointer-events-none select-none bg-[#0c283e]" />

      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6">
        
        {/* ============================================================ */}
        {/* 1. SLIM TOP UTILITY HEADER (No tall banner)                  */}
        {/* ============================================================ */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 pb-4 border-b border-white/20">
          {/* Left: Eyebrow + Heading */}
          <div>
            <span className="block text-[11px] font-extrabold uppercase tracking-widest text-[#F5C542] mb-0.5 drop-shadow-xs">
              SECTOR 6, NERUL • OPEN 7 DAYS
            </span>
            <WordReveal
              text="Book Your Visit"
              as="h2"
              className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-tight drop-shadow-sm"
              delay={0.1}
              staggerDelay={0.08}
              duration={0.65}
              yOffset={20}
              blur={true}
              highlightWords={{
                'Visit': 'text-[#F5C542]',
              }}
            />
          </div>

          {/* Right: Quick Action Pill Group */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
            {/* Clickable Call Pill */}
            <a
              href="tel:+918097592505"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold text-[#073B78] bg-white hover:bg-[#073B78] hover:text-white border border-slate-200 shadow-md transition-all group"
            >
              <Phone className="w-3.5 h-3.5 text-[#073B78] group-hover:text-white transition-colors" />
              <span>+91 80975 92505</span>
            </a>

            {/* Clickable WhatsApp Pill */}
            <a
              href="https://wa.me/918097592505"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold text-emerald-700 bg-white hover:bg-emerald-600 hover:text-white border border-emerald-300 shadow-md transition-all group"
            >
              <MessageCircle className="w-3.5 h-3.5 text-emerald-600 group-hover:text-white transition-colors" />
              <span>WhatsApp</span>
            </a>

            {/* Google Rating Badge with Yellow Star */}
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold text-slate-800 bg-white border border-slate-200 shadow-md select-none">
              <span className="text-amber-500 font-extrabold">5.0</span>
              <Star className="w-3.5 h-3.5 fill-[#F5C542] text-[#F5C542]" />
              <span className="text-slate-600 font-medium">(126 Reviews)</span>
            </div>
          </div>
        </div>

        {/* ============================================================ */}
        {/* 2. MAIN 12-COLUMN ASYMMETRIC BENTO GRID (gap-6)              */}
        {/* ============================================================ */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* ---------------------------------------------------------- */}
          {/* LEFT COLUMN (7 cols): Streamlined Appointment Form Card    */}
          {/* ---------------------------------------------------------- */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="bg-white/95 backdrop-blur-md rounded-2xl border border-white/80 shadow-2xl relative overflow-hidden p-5 sm:p-6 flex-1 flex flex-col justify-between">
              {/* 4px Royal Blue Top Accent Bar */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-[#073B78]" />

              {/* Header */}
              <div className="mb-4">
                <h3 className="text-lg sm:text-xl font-bold text-[#073B78]">
                  Request an Appointment
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Select your treatment and preferred time slot for same-day confirmation.
                </p>
              </div>

              {/* Form Content / Confirmation State */}
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.2 }}
                    className="py-8 px-4 rounded-xl bg-emerald-50/90 border border-emerald-300 text-center space-y-2.5 my-auto"
                  >
                    <div className="w-11 h-11 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-inner">
                      <CheckCircle className="w-6 h-6" />
                    </div>
                    <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#F5C542] text-[#073B78] uppercase tracking-wider">
                      Request Confirmed
                    </span>
                    <h4 className="text-lg font-bold text-[#073B78]">
                      Thank You, {formData.name || 'Valued Patient'}!
                    </h4>
                    <p className="text-slate-700 text-xs max-w-sm mx-auto leading-relaxed">
                      We have received your appointment request for{' '}
                      <strong className="text-[#073B78]">{formData.service}</strong> on{' '}
                      <strong className="text-[#073B78]">{formData.date || 'your chosen date'}</strong> ({formData.timeSlot}).
                    </p>
                    <p className="text-slate-500 text-[11px] max-w-xs mx-auto">
                      Our front-desk team will reach out at{' '}
                      <strong className="text-[#073B78]">{formData.phone}</strong> shortly.
                    </p>
                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={handleReset}
                        className="px-4 py-1.5 rounded-lg font-bold text-xs text-[#073B78] bg-white border border-slate-300 hover:bg-slate-50 transition-colors shadow-xs cursor-pointer"
                      >
                        Submit Another Request
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-3.5">
                    {/* Row 1: Full Name | Phone Number */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1">
                          Full Name <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="e.g. Rahul Sharma"
                          className="w-full px-3 py-2 rounded-lg bg-slate-50/80 border border-[#E2E8F0] text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#073B78]/20 focus:border-[#073B78] transition-all text-xs sm:text-sm font-medium"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1">
                          Phone Number <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="+91 98765 43210"
                          className="w-full px-3 py-2 rounded-lg bg-slate-50/80 border border-[#E2E8F0] text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#073B78]/20 focus:border-[#073B78] transition-all text-xs sm:text-sm font-medium"
                        />
                      </div>
                    </div>

                    {/* Row 2: Email (Optional) | Treatment */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1">
                          Email Address <span className="text-slate-400 font-normal">(Optional)</span>
                        </label>
                        <input
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="rahul@example.com"
                          className="w-full px-3 py-2 rounded-lg bg-slate-50/80 border border-[#E2E8F0] text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#073B78]/20 focus:border-[#073B78] transition-all text-xs sm:text-sm font-medium"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1">
                          Treatment <span className="text-red-500">*</span>
                        </label>
                        <select
                          value={formData.service}
                          onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                          className="w-full px-3 py-2 rounded-lg bg-slate-50/80 border border-[#E2E8F0] text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#073B78]/20 focus:border-[#073B78] transition-all text-xs sm:text-sm font-semibold cursor-pointer"
                        >
                          {treatments.map((t) => (
                            <option key={t} value={t}>
                              {t}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Row 3: Preferred Date */}
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1">
                        Preferred Date <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="date"
                        required
                        value={formData.date}
                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg bg-slate-50/80 border border-[#E2E8F0] text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#073B78]/20 focus:border-[#073B78] transition-all text-xs sm:text-sm font-medium cursor-pointer"
                      />
                    </div>

                    {/* Row 4 (Full width): Compact Horizontal Time Slot Pills */}
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                        Preferred Time Slot <span className="text-red-500">*</span>
                      </label>
                      <div className="grid grid-cols-3 gap-2">
                        {timeSlots.map((slot) => {
                          const Icon = slot.icon;
                          const isSelected = formData.timeSlot === slot.id;
                          return (
                            <button
                              type="button"
                              key={slot.id}
                              onClick={() => setFormData({ ...formData, timeSlot: slot.id })}
                              className={`py-2 px-2.5 rounded-lg border text-center transition-all duration-150 flex items-center justify-center gap-1.5 cursor-pointer select-none text-xs font-bold ${
                                isSelected
                                  ? 'bg-[#073B78] text-white border-[#F5C542] ring-1 ring-[#F5C542] shadow-xs'
                                  : 'bg-slate-50/90 hover:bg-slate-100 text-slate-700 border-[#E2E8F0]'
                              }`}
                            >
                              <Icon
                                className={`w-3.5 h-3.5 ${
                                  isSelected ? 'text-[#F5C542]' : 'text-slate-400'
                                }`}
                              />
                              <span>{slot.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Row 5 (Full width): Short 2-row textarea */}
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1">
                        Notes / Symptoms <span className="text-slate-400 font-normal">(Optional)</span>
                      </label>
                      <textarea
                        rows={2}
                        value={formData.notes}
                        onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                        placeholder="Any specific symptoms, tooth concerns, or requests..."
                        className="w-full px-3 py-1.5 rounded-lg bg-slate-50/80 border border-[#E2E8F0] text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#073B78]/20 focus:border-[#073B78] transition-all text-xs sm:text-sm font-medium resize-none"
                      />
                    </div>

                    {/* Error Alert if any */}
                    {errorMessage && (
                      <div className="p-2.5 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs flex items-start gap-2">
                        <AlertCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                        <div className="flex-1">
                          <span className="font-semibold block">{errorMessage}</span>
                          <span className="text-[11px] text-red-600">
                            You can also book instantly by calling{' '}
                            <a href="tel:+918097592505" className="font-bold underline">
                              +91 80975 92505
                            </a>.
                          </span>
                        </div>
                      </div>
                    )}

                    {/* Footer Row: Full-width high-contrast submit button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3 rounded-xl font-bold text-xs sm:text-sm text-white bg-[#073B78] hover:bg-[#094792] border border-[#073B78] hover:border-[#F5C542] hover:shadow-[0_0_12px_rgba(245,197,66,0.35)] transition-all cursor-pointer flex items-center justify-center gap-2 group disabled:opacity-75 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          <span>Sending Request...</span>
                        </>
                      ) : (
                        <>
                          <Calendar className="w-4 h-4 text-[#F5C542] group-hover:scale-110 transition-transform" />
                          <span>Confirm Appointment Request</span>
                        </>
                      )}
                    </button>
                  </form>
                )}
              </AnimatePresence>

              {/* Sub-footer trust note */}
              <div className="flex items-center justify-center gap-1.5 text-center text-[11px] text-slate-500 pt-3 border-t border-slate-100 mt-3">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>Your contact &amp; health details are strictly confidential.</span>
              </div>
            </div>
          </div>

          {/* ---------------------------------------------------------- */}
          {/* RIGHT COLUMN (5 cols): Two Stacked Compact Cards           */}
          {/* ---------------------------------------------------------- */}
          <div className="lg:col-span-5 flex flex-col gap-5 justify-between">
            
            {/* Top Card: Royal Blue (#073B78) Clinic Info Card (white text) */}
            <div className="bg-[#073B78]/95 backdrop-blur-md text-white rounded-2xl p-5 shadow-2xl border border-white/15 flex flex-col justify-between">
              
              {/* Header badge */}
              <div className="flex items-center justify-between mb-3 pb-2.5 border-b border-white/10">
                <span className="text-[11px] font-bold text-[#F5C542] uppercase tracking-wider">
                  Clinic Information
                </span>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span>Open 7 Days (9am–9pm)</span>
                </span>
              </div>

              {/* Contact rows */}
              <div className="space-y-2.5 text-xs sm:text-[13px]">
                {/* Address */}
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#F5C542] shrink-0 mt-0.5" />
                  <p className="text-slate-200 leading-snug">
                    Shop No. 02, Shivalik Apt, Plot 220-221, Sector 6, Nerul, Navi Mumbai 400706
                  </p>
                </div>

                {/* Clinic Hours */}
                <div className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-[#F5C542] shrink-0" />
                  <span className="text-slate-200">
                    Mon – Sun, 9:00 AM – 9:00 PM
                  </span>
                </div>

                {/* Email */}
                <div className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#F5C542] shrink-0" />
                  <a
                    href="mailto:ardentsmiles2025@gmail.com"
                    className="text-slate-200 hover:text-white underline decoration-white/40 underline-offset-2 transition-colors truncate"
                  >
                    ardentsmiles2025@gmail.com
                  </a>
                </div>
              </div>

              {/* Slim Bottom Bar: Same-Day Dental Emergency highlight */}
              <div className="bg-white/10 hover:bg-white/15 border border-[#F5C542]/40 rounded-xl p-2.5 mt-3.5 flex items-center justify-between gap-2 transition-colors">
                <div className="flex items-center gap-1.5 min-w-0">
                  <AlertCircle className="w-3.5 h-3.5 text-[#F5C542] shrink-0" />
                  <span className="text-[11px] font-bold text-[#F5C542] truncate">
                    Same-Day Dental Emergency?
                  </span>
                </div>
                <a
                  href="tel:+918097592505"
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold text-white bg-amber-500/30 hover:bg-amber-500/50 border border-[#F5C542]/60 transition-colors shrink-0 whitespace-nowrap"
                >
                  <Phone className="w-3 h-3 text-[#F5C542]" />
                  <span>Call Now</span>
                </a>
              </div>
            </div>

            {/* Bottom Card: Integrated Compact Google Map Card (~230px height) */}
            <div className="relative h-[230px] rounded-2xl overflow-hidden border border-white/30 bg-slate-900 shadow-2xl group">
              <iframe
                title="Ardent Smiles Clinic Location - Sector 6 Nerul"
                src="https://maps.google.com/maps?q=Ardent+Smiles+Sector+6+Nerul+Navi+Mumbai&t=&z=16&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full border-0 select-none"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />

              {/* Floating Compact Pill Button in bottom-right corner */}
              <a
                href="https://maps.google.com/?q=Ardent+Smiles+Sector+6+Nerul+Navi+Mumbai"
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-3 right-3 z-30 pointer-events-auto inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold text-[#073B78] bg-white/95 hover:bg-white border border-[#E2E8F0] shadow-md hover:shadow-lg transition-all backdrop-blur-xs group"
              >
                <span>Get Directions ↗</span>
                <ArrowUpRight className="w-3 h-3 text-[#073B78] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
