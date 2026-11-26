'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import WordReveal from '@/components/motion/WordReveal';
import ScrollReveal from '@/components/motion/ScrollReveal';

export default function FAQs() {
  const [openIdx, setOpenIdx] = useState(null);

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

  return (
    <section
      id="faqs"
      className="scroll-mt-24 relative z-10 overflow-hidden bg-[#0d1c3b] py-12 lg:py-14 text-white flex items-center"
    >
      {/* Background Graphic Asset from Image 2 */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/about-bg.jpg"
          alt="Geometric Background"
          className="w-full h-full object-cover object-center pointer-events-none select-none"
        />
        {/* Navy gradient overlay for optimal readability of FAQ cards */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#091a32]/70 via-[#091a32]/55 to-[#091a32]/85 pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="text-center mb-6 sm:mb-7">
          <WordReveal
            text="Got Questions? We've Got Answers!"
            as="h3"
            className="text-2xl sm:text-3xl font-extrabold uppercase text-center mb-1.5 text-white tracking-tight drop-shadow-md"
            delay={100}
            staggerDelay={45}
          />
          <ScrollReveal delay={250} direction="up" distance={16}>
            <h2 className="text-xs sm:text-sm md:text-base font-semibold text-center text-slate-200 leading-snug drop-shadow-sm">
              Your concerns, answered with clarity and care.
            </h2>
          </ScrollReveal>
        </div>

        <div className="space-y-2.5 sm:space-y-3">
          {faqs.map((faq, idx) => (
            <ScrollReveal
              key={idx}
              delay={idx * 50}
              direction="up"
              distance={16}
              className="w-full"
            >
              <div className="border border-white/20 hover:border-[#dfb03e]/50 rounded-xl overflow-hidden bg-white/95 backdrop-blur-md shadow-md hover:shadow-lg transition-all duration-300">
                <button
                  onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                  className="w-full px-4 py-3 sm:px-5 sm:py-3.5 text-left flex justify-between items-center text-[#041a33] font-bold text-xs sm:text-sm md:text-base focus:outline-none cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 sm:w-5 sm:h-5 text-[#dfb03e] transition-transform duration-300 shrink-0 ml-3 ${
                      openIdx === idx ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openIdx === idx && (
                  <div className="px-4 pb-3.5 sm:px-5 sm:pb-4 text-slate-800 text-xs sm:text-sm leading-relaxed border-t border-slate-100 pt-2.5">
                    {faq.a}
                  </div>
                )}
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
