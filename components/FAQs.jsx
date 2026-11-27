'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Phone, Calendar, Sparkles, MessageCircleQuestion } from 'lucide-react';
import WordReveal from '@/components/motion/WordReveal';
import SentenceReveal from '@/components/motion/SentenceReveal';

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
  const [openIdx, setOpenIdx] = useState(0);

  const toggleFAQ = (idx) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section
      id="faqs"
      className="scroll-mt-24 relative z-10 overflow-hidden bg-[#0D2B3D] py-10 sm:py-12 lg:py-14 text-white"
    >
      {/* Background Subtle Ambience */}
      <div className="absolute inset-0 z-0 pointer-events-none select-none">
        <div className="absolute -top-32 -left-32 w-80 h-80 bg-[#1e73e8]/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-32 -right-32 w-80 h-80 bg-[#F5C542]/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 xl:gap-10 items-start">
          
          {/* ========================================================== */}
          {/* LEFT COLUMN: Sticky Header & Compact Help Card (35% width)  */}
          {/* ========================================================== */}
          <div className="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-24 self-start space-y-4 sm:space-y-5">
            <div className="space-y-2.5">
              {/* Subtle Gold Eyebrow Tag */}
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F5C542]/10 border border-[#F5C542]/30 text-[#F5C542] text-[11px] font-semibold tracking-wider uppercase select-none shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-[#F5C542]" />
                <span>PATIENT SUPPORT</span>
              </div>

              {/* Clean Left-Aligned Editorial Serif Heading with Word-by-Word Reveal */}
              <WordReveal
                lines={[
                  'Got Questions?',
                  "We've Got Answers!",
                ]}
                as="h2"
                className="font-serif text-2xl sm:text-3xl lg:text-[34px] font-bold text-white leading-tight tracking-tight"
                delay={0.1}
                staggerDelay={0.08}
                duration={0.65}
                yOffset={22}
                blur={true}
                highlightWords={{
                  'Answers!': 'text-[#F5C542]',
                }}
              />

              {/* Subtext with Sentence Reveal */}
              <SentenceReveal delay={0.25} duration={0.6} yOffset={16}>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed max-w-sm">
                  Your concerns, answered with clarity and clinical care.
                </p>
              </SentenceReveal>
            </div>

            {/* Compact Frosted-Glass "Still have questions?" Card */}
            <div className="bg-white/[0.04] backdrop-blur-md rounded-2xl border border-white/10 p-4 sm:p-4.5 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#F5C542]/40 to-transparent" />

              <div className="flex items-start gap-3 mb-3">
                <div className="w-9 h-9 rounded-xl bg-[#F5C542]/15 border border-[#F5C542]/30 flex items-center justify-center shrink-0 text-[#F5C542]">
                  <MessageCircleQuestion className="w-4.5 h-4.5" />
                </div>
                <div>
                  <h3 className="text-white font-semibold text-sm sm:text-base leading-snug">
                    Still have questions?
                  </h3>
                  <p className="text-slate-300 text-xs mt-0.5 leading-relaxed">
                    Can&apos;t find what you&apos;re looking for? Speak directly with our clinical experts.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2 pt-1">
                {/* Direct Call Button */}
                <a
                  href="tel:+918097592505"
                  className="flex items-center justify-center gap-2 py-2 px-3.5 rounded-xl text-xs font-semibold text-white bg-white/10 hover:bg-white/15 border border-white/15 transition-all duration-200 active:scale-[0.98] select-none"
                >
                  <Phone className="w-3.5 h-3.5 text-[#F5C542]" />
                  <span>Call +91 80975 92505</span>
                </a>

                {/* Direct Book Appointment Button */}
                <Link
                  href="#contact"
                  className="flex items-center justify-center gap-2 py-2 px-3.5 rounded-xl text-xs font-bold text-[#071D3D] bg-[#F5C542] hover:bg-[#fad369] shadow-md shadow-[#F5C542]/20 transition-all duration-200 transform hover:scale-[1.01] active:scale-[0.98] select-none"
                >
                  <Calendar className="w-3.5 h-3.5 text-[#071D3D]" />
                  <span>Book Appointment</span>
                </Link>
              </div>
            </div>
          </div>

          {/* ========================================================== */}
          {/* RIGHT COLUMN: 6 Precise Dark-Glass Accordion Cards (65%)   */}
          {/* ========================================================== */}
          <div className="lg:col-span-7 xl:col-span-8 space-y-2.5 sm:space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openIdx === idx;
              const indexNumber = String(idx + 1).padStart(2, '0');

              return (
                <div
                  key={idx}
                  className={`rounded-xl transition-all duration-200 backdrop-blur-md overflow-hidden ${
                    isOpen
                      ? 'bg-white/[0.08] border border-[#F5C542]/60 ring-1 ring-[#F5C542]/30 shadow-[0_6px_24px_rgba(245,197,66,0.06)]'
                      : 'bg-white/[0.04] hover:bg-white/[0.06] border border-white/10'
                  }`}
                >
                  {/* Accordion Trigger Header */}
                  <button
                    onClick={() => toggleFAQ(idx)}
                    aria-expanded={isOpen}
                    className="w-full p-3.5 sm:p-4 text-left flex items-center justify-between gap-3 cursor-pointer focus:outline-none select-none group"
                  >
                    <div className="flex items-center gap-2.5 sm:gap-3.5 min-w-0">
                      {/* Subtle Index Number */}
                      <span
                        className={`font-mono text-xs sm:text-[13px] font-bold shrink-0 transition-colors duration-200 ${
                          isOpen
                            ? 'text-[#F5C542]'
                            : 'text-[#F5C542]/70 group-hover:text-[#F5C542]'
                        }`}
                      >
                        {indexNumber}
                      </span>

                      <span className="w-px h-3.5 bg-white/10 shrink-0 hidden sm:inline-block" />

                      {/* Question Text */}
                      <span
                        className={`text-sm sm:text-[15px] font-semibold leading-snug transition-colors duration-200 ${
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
                      className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center shrink-0 border transition-all duration-200 ${
                        isOpen
                          ? 'bg-[#F5C542] text-[#071D3D] border-[#F5C542] rotate-45 shadow-sm shadow-[#F5C542]/30'
                          : 'bg-white/5 text-slate-300 border-white/10 group-hover:border-[#F5C542]/40 group-hover:text-[#F5C542] rotate-0'
                      }`}
                    >
                      <Plus className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2.5]" />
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
                              duration: 0.28,
                              ease: [0.04, 0.62, 0.23, 0.98],
                            },
                            opacity: {
                              duration: 0.2,
                              delay: 0.05,
                            },
                          },
                        }}
                        exit={{
                          height: 0,
                          opacity: 0,
                          transition: {
                            height: {
                              duration: 0.22,
                              ease: [0.04, 0.62, 0.23, 0.98],
                            },
                            opacity: {
                              duration: 0.15,
                            },
                          },
                        }}
                        className="overflow-hidden"
                      >
                        <div className="px-3.5 pb-3.5 sm:px-4 sm:pb-4 pt-0 border-t border-white/5">
                          <div className="sm:pl-8 pt-2.5 text-slate-300 text-xs sm:text-[13.5px] leading-relaxed">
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
