'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Phone, Calendar, Sparkles, MessageCircleQuestion } from 'lucide-react';

const faqs = [
  {
    q: 'Do you accept walk-in appointments?',
    a: 'Yes, we accommodate walk-ins for dental emergencies; however, booking in advance is strongly recommended to ensure minimal waiting time.',
  },
  {
    q: 'How often should I visit a dentist?',
    a: 'It is recommended to visit your dentist every 6 months for routine cleaning, digital examinations, and preventive care.',
  },
  {
    q: 'Is root canal treatment painful?',
    a: 'Not at all. With modern local anesthetics and advanced rotary instruments, root canal therapy at Ardent Smiles is virtually painless and provides immediate relief from toothache.',
  },
  {
    q: 'Do you offer cosmetic treatments?',
    a: 'Yes! We specialize in porcelain veneers, digital smile designing, professional laser teeth whitening, and complete aesthetic smile makeovers.',
  },
  {
    q: 'Do you treat children?',
    a: 'Yes, pediatric dental care is one of our key specialties. Our caring team provides gentle cleanings, fluoride treatments, cavity prevention, and early orthodontic guidance.',
  },
  {
    q: 'How do I book an appointment?',
    a: 'You can easily book online through our appointment form below, or call/WhatsApp us directly at +91 80975 92505.',
  },
];

export default function FAQs() {
  // First item open by default (index 0), only one item open at a time
  const [openIdx, setOpenIdx] = useState(0);

  const toggleFAQ = (idx) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section
      id="faqs"
      className="scroll-mt-24 relative z-10 overflow-hidden bg-gradient-to-b from-[#071D3D] via-[#0B2A56] to-[#071D3D] py-16 sm:py-20 lg:py-24 text-white"
    >
      {/* Background Subtle Ambience & Radial Glows */}
      <div className="absolute inset-0 z-0 pointer-events-none select-none">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-[#1e73e8]/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-[#F5C542]/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-7xl h-full bg-[radial-gradient(ellipse_at_center,rgba(11,42,86,0.45)_0%,transparent_75%)]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          
          {/* ========================================================== */}
          {/* LEFT COLUMN: Sticky Header & Frosted Help Card (35% width)  */}
          {/* ========================================================== */}
          <div className="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-28 self-start space-y-6 sm:space-y-8">
            <div className="space-y-4">
              {/* Subtle Gold Eyebrow Tag */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F5C542]/10 border border-[#F5C542]/30 text-[#F5C542] text-xs font-semibold tracking-wider uppercase select-none shadow-sm shadow-[#F5C542]/5">
                <Sparkles className="w-3.5 h-3.5 text-[#F5C542]" />
                <span>PATIENT SUPPORT</span>
              </div>

              {/* Clean Left-Aligned Editorial Serif Heading */}
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-bold text-white leading-[1.18] tracking-tight">
                Got Questions?{' '}
                <span className="block text-white">
                  We&apos;ve Got{' '}
                  <span className="text-[#F5C542] relative inline-block">
                    Answers!
                    <span className="absolute bottom-1 left-0 w-full h-[2px] bg-[#F5C542]/40 rounded-full" />
                  </span>
                </span>
              </h2>

              {/* Subtext */}
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-md">
                Your concerns, answered with clarity and care.
              </p>
            </div>

            {/* Compact Frosted-Glass "Still have questions?" Card */}
            <div className="bg-white/[0.04] backdrop-blur-md rounded-2xl border border-white/10 p-5 sm:p-6 shadow-xl relative overflow-hidden">
              {/* Subtle top gold accent glow line */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#F5C542]/40 to-transparent" />

              <div className="flex items-start gap-3.5 mb-4">
                <div className="w-10 h-10 rounded-xl bg-[#F5C542]/15 border border-[#F5C542]/30 flex items-center justify-center shrink-0 text-[#F5C542]">
                  <MessageCircleQuestion className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-white font-semibold text-base sm:text-lg leading-snug">
                    Still have questions?
                  </h3>
                  <p className="text-slate-300 text-xs sm:text-sm mt-1 leading-relaxed">
                    Can&apos;t find what you&apos;re looking for? Speak directly with our clinical experts.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5 pt-1">
                {/* Direct Call Button */}
                <a
                  href="tel:+918097592505"
                  className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-semibold text-white bg-white/10 hover:bg-white/15 border border-white/15 transition-all duration-200 active:scale-[0.98] select-none"
                >
                  <Phone className="w-3.5 h-3.5 text-[#F5C542]" />
                  <span>Call +91 80975 92505</span>
                </a>

                {/* Direct Book Appointment Button */}
                <Link
                  href="#contact"
                  className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold text-[#071D3D] bg-[#F5C542] hover:bg-[#fad369] shadow-lg shadow-[#F5C542]/20 transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] select-none"
                >
                  <Calendar className="w-3.5 h-3.5 text-[#071D3D]" />
                  <span>Book Appointment</span>
                </Link>
              </div>
            </div>
          </div>

          {/* ========================================================== */}
          {/* RIGHT COLUMN: 6 Refined Dark-Glass Accordion Cards (65%)    */}
          {/* ========================================================== */}
          <div className="lg:col-span-7 xl:col-span-8 space-y-3.5 sm:space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = openIdx === idx;
              const indexNumber = String(idx + 1).padStart(2, '0');

              return (
                <div
                  key={idx}
                  className={`rounded-2xl transition-all duration-300 backdrop-blur-md overflow-hidden ${
                    isOpen
                      ? 'bg-white/[0.08] border border-[#F5C542]/60 ring-1 ring-[#F5C542]/30 shadow-[0_8px_30px_rgba(245,197,66,0.08)]'
                      : 'bg-white/[0.04] hover:bg-white/[0.06] border border-white/10'
                  }`}
                >
                  {/* Accordion Trigger Header */}
                  <button
                    onClick={() => toggleFAQ(idx)}
                    aria-expanded={isOpen}
                    className="w-full p-4 sm:p-5 lg:p-6 text-left flex items-center justify-between gap-3 sm:gap-4 cursor-pointer focus:outline-none select-none group"
                  >
                    <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                      {/* Subtle 01–06 Gold Index Number */}
                      <span
                        className={`font-mono text-xs sm:text-sm font-bold shrink-0 transition-colors duration-200 ${
                          isOpen
                            ? 'text-[#F5C542]'
                            : 'text-[#F5C542]/70 group-hover:text-[#F5C542]'
                        }`}
                      >
                        {indexNumber}
                      </span>

                      {/* Small Vertical Divider */}
                      <span className="w-px h-4 bg-white/10 shrink-0 hidden sm:inline-block" />

                      {/* Question Text */}
                      <span
                        className={`text-sm sm:text-base lg:text-lg font-semibold leading-snug transition-colors duration-200 ${
                          isOpen
                            ? 'text-white'
                            : 'text-slate-100 group-hover:text-[#F5C542]'
                        }`}
                      >
                        {faq.q}
                      </span>
                    </div>

                    {/* Smooth Rotating + Icon */}
                    <div
                      className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center shrink-0 border transition-all duration-300 ${
                        isOpen
                          ? 'bg-[#F5C542] text-[#071D3D] border-[#F5C542] rotate-45 shadow-sm shadow-[#F5C542]/30'
                          : 'bg-white/5 text-slate-300 border-white/10 group-hover:border-[#F5C542]/40 group-hover:text-[#F5C542] rotate-0'
                      }`}
                    >
                      <Plus className="w-4 h-4 sm:w-4.5 sm:h-4.5 stroke-[2.5]" />
                    </div>
                  </button>

                  {/* GPU-Friendly Framer Motion AnimatePresence Reveal */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="faq-answer"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{
                          height: 'auto',
                          opacity: 1,
                          transition: {
                            height: {
                              duration: 0.35,
                              ease: [0.04, 0.62, 0.23, 0.98],
                            },
                            opacity: {
                              duration: 0.25,
                              delay: 0.08,
                            },
                          },
                        }}
                        exit={{
                          height: 0,
                          opacity: 0,
                          transition: {
                            height: {
                              duration: 0.28,
                              ease: [0.04, 0.62, 0.23, 0.98],
                            },
                            opacity: {
                              duration: 0.18,
                            },
                          },
                        }}
                        className="overflow-hidden"
                      >
                        <div className="px-4 pb-4 sm:px-5 sm:pb-5 lg:px-6 lg:pb-6 pt-0 border-t border-white/5">
                          <div className="sm:pl-10 pt-3 text-slate-300 text-xs sm:text-sm lg:text-[15px] leading-relaxed">
                            {faq.a}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
