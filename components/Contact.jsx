'use client';

import { useState } from 'react';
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
  Sparkles,
  Sun,
  Sunrise,
  Sunset,
  Navigation,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const treatments = [
  'General Consultation',
  'Dental Implants',
  'Root Canal Treatment',
  'Teeth Whitening',
  'Braces & Aligners',
  'Cosmetic Dentistry',
  'Pediatric Dentistry',
  'Emergency Dental Care',
];

const timeSlots = [
  { id: 'Morning', label: 'Morning', hours: '9am–1pm', icon: Sunrise },
  { id: 'Afternoon', label: 'Afternoon', hours: '1pm–5pm', icon: Sun },
  { id: 'Evening', label: 'Evening', hours: '5pm–9pm', icon: Sunset },
];

export default function Contact({ standalone = false }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: treatments[0],
    timeSlot: 'Morning',
    date: '',
    notes: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleScrollToMap = (e) => {
    e.preventDefault();
    const mapElement = document.getElementById('clinic-map');
    if (mapElement) {
      mapElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 350);
  };

  const handleResetForm = () => {
    setSubmitted(false);
    setFormData({
      name: '',
      phone: '',
      email: '',
      service: treatments[0],
      timeSlot: 'Morning',
      date: '',
      notes: '',
    });
  };

  return (
    <section id="contact" className="scroll-mt-24 relative bg-[#F8FAFC] text-slate-800 overflow-hidden">
      {/* ============================================================ */}
      {/* 1. BOLD ROYAL BLUE TOP BANNER (#073B78)                      */}
      {/* ============================================================ */}
      <div
        className={`relative bg-gradient-to-b from-[#073B78] via-[#094792] to-[#073B78] text-white overflow-hidden ${
          standalone ? 'pt-24 sm:pt-28 pb-20 sm:pb-24 lg:pb-28' : 'pt-12 sm:pt-16 pb-20 sm:pb-24 lg:pb-28'
        }`}
      >
        {/* Subtle Ambient Decorative Circles & Gradients */}
        <div className="absolute inset-0 pointer-events-none select-none">
          <div className="absolute -top-24 -left-24 w-80 h-80 bg-white/5 rounded-full blur-3xl" />
          <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-[#F5C542]/10 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-7xl h-full bg-[radial-gradient(ellipse_at_top,rgba(245,197,66,0.12)_0%,transparent_70%)]" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Small Warm Yellow Eyebrow Pill */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-[#F5C542] text-[11px] font-bold tracking-wider uppercase mb-2.5 select-none backdrop-blur-md shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#F5C542]" />
            <span>ARDENT SMILES • NERUL, NAVI MUMBAI</span>
          </div>

          {/* Bold White Headline matching other section heading scale (text-2xl sm:text-3xl lg:text-4xl) */}
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white mb-2 leading-tight">
            Book Your{' '}
            <span className="relative inline-block text-[#F5C542]">
              Appointment
              <span className="absolute bottom-0.5 left-0 w-full h-[2.5px] bg-[#F5C542] rounded-full" />
            </span>
          </h2>

          {/* Reassuring Subtitle */}
          <p className="text-slate-200 text-xs sm:text-sm md:text-base max-w-xl mx-auto leading-relaxed">
            Get in touch with our dental team in Sector 6, Nerul. Reserve your consultation online or call us directly for prompt care.
          </p>
        </div>
      </div>

      {/* ============================================================ */}
      {/* 2. OVERLAPPING TWO-COLUMN LAYOUT (Negative Margin over Banner) */}
      {/* ============================================================ */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 sm:-mt-14 lg:-mt-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          
          {/* ---------------------------------------------------------- */}
          {/* LEFT COLUMN (~40% width): Clinic Contact & Info Card       */}
          {/* ---------------------------------------------------------- */}
          <div className="lg:col-span-5 space-y-4 sm:space-y-5">
            
            {/* White Contact & Info Card */}
            <div className="bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 shadow-md space-y-4">
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#073B78] block mb-0.5">
                  Contact Information
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-[#073B78]">
                  Get In Touch With Us
                </h3>
                <p className="text-slate-600 text-xs sm:text-[13px] mt-0.5 leading-relaxed">
                  Connect directly with our clinic front desk through any channel:
                </p>
              </div>

              <div className="space-y-2.5 sm:space-y-3 pt-0.5">
                {/* 1. Direct Clickable Phone Call */}
                <div className="flex items-center gap-3 p-2.5 sm:p-3 rounded-xl bg-[#F8FAFC] border border-slate-200/80 hover:border-[#073B78]/40 transition-colors group">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-[#073B78] text-[#F5C542] flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform">
                    <Phone className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                      Direct Phone Call
                    </span>
                    <a
                      href="tel:+918097592505"
                      className="text-sm sm:text-base font-bold text-[#073B78] hover:text-[#094792] block transition-colors leading-tight"
                    >
                      +91 80975 92505
                    </a>
                  </div>
                </div>

                {/* 2. Direct WhatsApp Messaging */}
                <div className="flex items-center gap-3 p-2.5 sm:p-3 rounded-xl bg-[#F8FAFC] border border-slate-200/80 hover:border-green-500/40 transition-colors group">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-green-600 text-white flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform">
                    <MessageCircle className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                      WhatsApp Chat
                    </span>
                    <a
                      href="https://wa.me/918097592505"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm sm:text-base font-bold text-green-700 hover:text-green-800 block transition-colors leading-tight"
                    >
                      Chat on WhatsApp
                    </a>
                  </div>
                </div>

                {/* 3. Clickable Email Address */}
                <div className="flex items-center gap-3 p-2.5 sm:p-3 rounded-xl bg-[#F8FAFC] border border-slate-200/80 hover:border-[#073B78]/40 transition-colors group">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-[#073B78]/10 text-[#073B78] flex items-center justify-center shrink-0 border border-[#073B78]/20 group-hover:scale-105 transition-transform">
                    <Mail className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                      Official Email
                    </span>
                    <a
                      href="mailto:ardentsmiles2025@gmail.com"
                      className="text-xs sm:text-sm font-bold text-[#073B78] hover:underline block truncate transition-colors leading-tight"
                    >
                      ardentsmiles2025@gmail.com
                    </a>
                  </div>
                </div>

                {/* 4. Clinic Address with Smooth-Scroll "Get Directions" */}
                <div className="flex items-start gap-3 p-2.5 sm:p-3 rounded-xl bg-[#F8FAFC] border border-slate-200/80">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-[#F5C542]/20 text-[#073B78] flex items-center justify-center shrink-0 border border-[#F5C542]/40 mt-0.5">
                    <MapPin className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-[#073B78]" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                      Sector 6, Nerul, Navi Mumbai
                    </span>
                    <p className="text-xs sm:text-[13px] font-semibold text-slate-800 leading-snug mt-0.5">
                      Shop No. 02, Shivalik Apt, Plot 220-221, Sector 6, Nerul - 400706
                    </p>
                    <button
                      type="button"
                      onClick={handleScrollToMap}
                      className="inline-flex items-center gap-1 text-[11px] font-bold text-[#073B78] hover:text-[#094792] underline decoration-[#F5C542] decoration-2 underline-offset-2 mt-1 transition-colors cursor-pointer group"
                    >
                      <Navigation className="w-3 h-3 text-[#073B78] group-hover:translate-x-0.5 transition-transform" />
                      <span>Get Directions &amp; View Map ↓</span>
                    </button>
                  </div>
                </div>

                {/* 5. Clinic Working Hours */}
                <div className="flex items-start gap-3 p-2.5 sm:p-3 rounded-xl bg-[#F8FAFC] border border-slate-200/80">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-[#073B78]/10 text-[#073B78] flex items-center justify-center shrink-0 border border-[#073B78]/20 mt-0.5">
                    <Clock className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-[#073B78]" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                      Clinic Hours
                    </span>
                    <p className="text-xs sm:text-[13px] font-bold text-[#073B78] mt-0.5">
                      Mon – Sun: 9:00 AM – 9:00 PM
                    </p>
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 mt-0.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      <span>Open 7 Days a Week</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Compact "Dental Emergency?" Callout Box */}
            <div className="bg-gradient-to-r from-amber-500/10 via-amber-400/10 to-amber-500/10 border-2 border-[#F5C542] rounded-xl sm:rounded-2xl p-4 sm:p-4.5 shadow-sm relative overflow-hidden">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#F5C542] text-[#073B78] flex items-center justify-center shrink-0 shadow-sm mt-0.5">
                  <AlertCircle className="w-4 h-4 stroke-[2.5]" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h4 className="text-sm sm:text-base font-extrabold text-[#073B78] leading-tight">
                      Dental Emergency?
                    </h4>
                    <span className="px-1.5 py-0.5 text-[9px] font-bold bg-[#F5C542] text-[#073B78] rounded-full uppercase">
                      Urgent
                    </span>
                  </div>
                  <p className="text-slate-700 text-[11px] sm:text-xs mt-0.5 leading-relaxed">
                    Severe toothache or trauma? We prioritize emergency patients with same-day pain relief.
                  </p>
                  <a
                    href="tel:+918097592505"
                    className="inline-flex items-center gap-1.5 mt-2 px-3 py-1.5 rounded-lg text-xs font-bold text-white bg-[#073B78] hover:bg-[#094792] transition-colors shadow-sm group"
                  >
                    <Phone className="w-3 h-3 text-[#F5C542]" />
                    <span>Quick Call: +91 80975 92505</span>
                    <ArrowRight className="w-3 h-3 text-white/80 group-hover:translate-x-0.5 transition-transform" />
                  </a>
                </div>
              </div>
            </div>

          </div>

          {/* ---------------------------------------------------------- */}
          {/* RIGHT COLUMN (~60% width): Appointment Booking Form Card   */}
          {/* ---------------------------------------------------------- */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 lg:p-7 shadow-md relative overflow-hidden">
              
              {/* Form Card Header */}
              <div className="mb-4 sm:mb-5">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#073B78] block mb-0.5">
                  Online Scheduling
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-[#073B78]">
                  Request An Appointment
                </h3>
                <p className="text-slate-600 text-xs sm:text-[13px] mt-0.5 leading-relaxed">
                  Select your treatment &amp; preferred slot. Our reception will contact you to confirm.
                </p>
              </div>

              {/* Clean Inline Confirmation Message upon submission */}
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.2 }}
                    className="py-8 px-5 sm:px-6 rounded-xl bg-emerald-50/90 border-2 border-emerald-300 text-center space-y-3"
                  >
                    <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-inner">
                      <CheckCircle className="w-7 h-7" />
                    </div>
                    <div className="space-y-1.5">
                      <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#F5C542] text-[#073B78] uppercase tracking-wider">
                        Request Received
                      </span>
                      <h4 className="text-xl font-bold text-[#073B78]">
                        Thank You, {formData.name || 'Valued Patient'}!
                      </h4>
                      <p className="text-slate-700 text-xs sm:text-sm max-w-md mx-auto leading-relaxed">
                        We have logged your request for{' '}
                        <strong className="text-[#073B78]">{formData.service}</strong> on{' '}
                        <strong className="text-[#073B78]">{formData.date || 'your chosen date'}</strong> ({formData.timeSlot}).
                      </p>
                      <p className="text-slate-600 text-xs max-w-sm mx-auto">
                        Our coordinator at Ardent Smiles Nerul will contact you at{' '}
                        <strong className="text-[#073B78]">{formData.phone}</strong> shortly.
                      </p>
                    </div>

                    <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-2.5">
                      <button
                        type="button"
                        onClick={handleResetForm}
                        className="px-4 py-2 rounded-lg font-bold text-xs text-[#073B78] bg-white border border-slate-300 hover:bg-slate-50 transition-colors shadow-sm cursor-pointer"
                      >
                        Submit Another Request
                      </button>
                      <a
                        href="https://wa.me/918097592505"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg font-bold text-xs text-white bg-green-600 hover:bg-green-700 transition-colors shadow-sm"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>Chat on WhatsApp</span>
                      </a>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-3.5 sm:space-y-4"
                  >
                    {/* Row 1: Full Name */}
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
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#F8FAFC] border border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#073B78]/20 focus:border-[#073B78] transition-all text-xs sm:text-sm font-medium"
                      />
                    </div>

                    {/* Row 2: Phone & Email */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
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
                          className="w-full px-3.5 py-2.5 rounded-lg bg-[#F8FAFC] border border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#073B78]/20 focus:border-[#073B78] transition-all text-xs sm:text-sm font-medium"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1">
                          Email Address <span className="text-slate-400 font-normal">(Optional)</span>
                        </label>
                        <input
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="rahul@example.com"
                          className="w-full px-3.5 py-2.5 rounded-lg bg-[#F8FAFC] border border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#073B78]/20 focus:border-[#073B78] transition-all text-xs sm:text-sm font-medium"
                        />
                      </div>
                    </div>

                    {/* Row 3: Treatment Dropdown (8 exact treatments) */}
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1">
                        Treatment / Consultation <span className="text-red-500">*</span>
                      </label>
                      <select
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#F8FAFC] border border-slate-200 text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#073B78]/20 focus:border-[#073B78] transition-all text-xs sm:text-sm font-semibold cursor-pointer"
                      >
                        {treatments.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Row 4: Preferred Date */}
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1">
                        Preferred Date <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="date"
                        required
                        value={formData.date}
                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#F8FAFC] border border-slate-200 text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#073B78]/20 focus:border-[#073B78] transition-all text-xs sm:text-sm font-medium cursor-pointer"
                      />
                    </div>

                    {/* Row 5: Interactive Preferred Time Slot Pills (Morning, Afternoon, Evening) */}
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700">
                          Preferred Time Slot <span className="text-red-500">*</span>
                        </label>
                        <span className="text-[10px] font-semibold text-[#073B78]">
                          Selected: <span className="text-[#073B78] font-bold">{formData.timeSlot}</span>
                        </span>
                      </div>
                      <div className="grid grid-cols-3 gap-2">
                        {timeSlots.map((slot) => {
                          const Icon = slot.icon;
                          const isSelected = formData.timeSlot === slot.id;
                          return (
                            <button
                              type="button"
                              key={slot.id}
                              onClick={() => setFormData({ ...formData, timeSlot: slot.id })}
                              className={`p-2.5 rounded-lg border text-left transition-all duration-150 flex flex-col justify-between cursor-pointer select-none relative ${
                                isSelected
                                  ? 'bg-[#073B78] text-white border-[#073B78] shadow-sm ring-2 ring-[#F5C542]/70'
                                  : 'bg-[#F8FAFC] hover:bg-slate-100 text-slate-700 border-slate-200 hover:border-[#073B78]/30'
                              }`}
                            >
                              <div className="flex items-center justify-between mb-0.5">
                                <span className="text-[11px] font-bold uppercase tracking-wider">
                                  {slot.label}
                                </span>
                                <Icon
                                  className={`w-3.5 h-3.5 ${
                                    isSelected ? 'text-[#F5C542]' : 'text-slate-400'
                                  }`}
                                />
                              </div>
                              <span
                                className={`text-[10px] font-medium leading-tight ${
                                  isSelected ? 'text-slate-200' : 'text-slate-500'
                                }`}
                              >
                                {slot.hours}
                              </span>
                              {isSelected && (
                                <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-[#F5C542] text-[#073B78] flex items-center justify-center text-[9px] font-extrabold shadow-xs">
                                  ✓
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Row 6: Brief Notes / Symptoms textarea */}
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1">
                        Brief Notes / Symptoms <span className="text-slate-400 font-normal">(Optional)</span>
                      </label>
                      <textarea
                        rows={2}
                        value={formData.notes}
                        onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                        placeholder="Briefly describe your symptoms or special requests..."
                        className="w-full px-3.5 py-2 rounded-lg bg-[#F8FAFC] border border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#073B78]/20 focus:border-[#073B78] transition-all text-xs sm:text-sm font-medium resize-none"
                      />
                    </div>

                    {/* High-Contrast Submit Button ("Request Appointment") */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3 sm:py-3.5 rounded-xl font-bold text-sm sm:text-base text-[#073B78] bg-[#F5C542] hover:bg-[#fad369] shadow-md shadow-[#F5C542]/20 transition-all duration-200 transform hover:scale-[1.008] active:scale-[0.99] cursor-pointer flex items-center justify-center gap-2 group disabled:opacity-75 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-[#073B78] border-t-transparent rounded-full animate-spin" />
                          <span>Processing Request...</span>
                        </>
                      ) : (
                        <>
                          <Calendar className="w-4 h-4 text-[#073B78] group-hover:scale-110 transition-transform" />
                          <span>Request Appointment</span>
                        </>
                      )}
                    </button>

                    <div className="flex items-center justify-center gap-1.5 text-center text-[11px] text-slate-500 pt-0.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Your health &amp; contact details are kept strictly confidential.</span>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>

            </div>
          </div>

        </div>

        {/* ============================================================ */}
        {/* 3. FULL-WIDTH FRAMED GOOGLE MAPS EMBED CARD                  */}
        {/* ============================================================ */}
        <div id="clinic-map" className="mt-8 sm:mt-10 lg:mt-12 pb-10 sm:pb-14 scroll-mt-28">
          <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/90 shadow-md overflow-hidden">
            
            {/* Slim Top Bar showing Sector 6 Nerul Address & Open in Google Maps */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5 mb-3.5 pb-3.5 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#073B78] text-[#F5C542] flex items-center justify-center shadow-xs shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm sm:text-base font-bold text-[#073B78] leading-tight">
                    Ardent Smiles Dental Clinic • Location Map
                  </h4>
                  <p className="text-[11px] sm:text-xs text-slate-600">
                    Shop No. 02, Shivalik Apartment, Sector 6, Nerul, Navi Mumbai (PIN: 400706)
                  </p>
                </div>
              </div>

              <a
                href="https://maps.google.com/?q=Ardent+Smiles+Sector+6+Nerul+Navi+Mumbai"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold text-[#073B78] bg-[#073B78]/10 hover:bg-[#073B78]/15 border border-[#073B78]/20 transition-colors shadow-xs group shrink-0"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="w-3 h-3 text-[#073B78] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>

            {/* Responsive Full-Width Google Maps Iframe */}
            <div className="w-full h-64 sm:h-72 md:h-80 rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
              <iframe
                title="Ardent Smiles Clinic Location Map - Sector 6 Nerul"
                src="https://maps.google.com/maps?q=Ardent+Smiles+Sector+6+Nerul+Navi+Mumbai&t=&z=16&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full border-0 select-none"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
