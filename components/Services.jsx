'use client';

import { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  RefreshCcw,
  AlertCircle,
  Baby,
  ShieldCheck,
  Sparkles,
  Smile,
} from 'lucide-react';
import WordReveal from '@/components/motion/WordReveal';
import ScrollReveal from '@/components/motion/ScrollReveal';

export default function Services() {
  const services = [
    {
      title: 'Restorative Services',
      icon: <RefreshCcw className="w-8 h-8 text-emerald-400" />,
      items: [
        'Root Canal',
        'Cosmetic Fillings',
        'Crowns & Bridges',
        'Implants',
        'Partial & Full Dentures',
        'Full Mouth Rehabilitation',
      ],
    },
    {
      title: 'Emergency Care',
      icon: <AlertCircle className="w-8 h-8 text-red-400" />,
      items: [
        'Toothache relief',
        'Broken tooth',
        'Knocked-out tooth',
        'Bleeding control',
        'Swelling treatment',
        'Abscess drainage',
      ],
    },
    {
      title: 'Pediatric Dentistry',
      icon: <Baby className="w-8 h-8 text-yellow-400" />,
      items: [
        'First visit',
        'Teething help',
        'Habit control',
        'Fluoride care',
        'Sealant protection',
        'Gentle cleaning',
      ],
    },
    {
      title: 'Preventive Care',
      icon: <ShieldCheck className="w-8 h-8 text-blue-400" />,
      items: [
        'Gum Disease Treatments',
        'Kids Dentistry',
        'Dental Cleanings & Polishing',
        'Oral Health Check-ups',
        'Cavity Prevention Advice',
        'Digital X-Ray Diagnostics',
      ],
    },
    {
      title: 'Cosmetic Dentistry',
      icon: <Sparkles className="w-8 h-8 text-pink-400" />,
      items: [
        'Laminates & Veneers',
        'Teeth Whitening',
        'Smile Designing',
        'Porcelain Veneers',
        'Tooth Reshaping',
        'Gum Depigmentation',
      ],
    },
    {
      title: 'Orthodontics',
      icon: <Smile className="w-8 h-8 text-purple-400" />,
      items: [
        'Orthodontic braces',
        'Clear Aligners',
        'Invisalign Therapy',
        'Mouth Guards',
        'Retainers',
        'Bite Correction',
      ],
    },
  ];

  const [startIndex, setStartIndex] = useState(0);

  const prev = () => {
    setStartIndex((prevIdx) => (prevIdx > 0 ? prevIdx - 1 : 0));
  };

  const next = () => {
    setStartIndex((prevIdx) => (prevIdx < services.length - 3 ? prevIdx + 1 : prevIdx));
  };

  return (
    <div
      id="services"
      className="relative container xl:max-w-screen mx-auto px-4 py-16 bg-[#154367] text-white scroll-mt-24 overflow-hidden"
    >
      {/* Background star texture */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img
          src="/img/star_back.webp"
          alt="Dental background pattern"
          className="w-full h-full object-cover opacity-25"
        />
      </div>

      <div className="relative z-10 text-center mb-10 max-w-4xl mx-auto">
        <WordReveal
          text="Comprehensive Dental Care Under One Roof"
          as="h2"
          className="text-[#154367] text-2xl md:text-4xl font-semibold uppercase text-center mb-2"
          delay={100}
          staggerDelay={45}
        />
        <ScrollReveal delay={250} direction="up" distance={16}>
          <p className="mt-2 text-base md:text-lg font-medium text-white/85">
            From routine checkups to full-mouth makeovers — we&apos;ve got you covered.
          </p>
        </ScrollReveal>
      </div>

      <div className="relative z-10 flex items-center justify-center gap-4">
        {/* Prev Button */}
        <button
          onClick={prev}
          disabled={startIndex === 0}
          aria-label="Previous services"
          className="p-3 bg-slate-800/90 rounded-full disabled:opacity-30 hover:bg-[#F5BF03] hover:text-[#0d2b45] text-white transition-all duration-300 shadow-md cursor-pointer disabled:cursor-not-allowed"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        {/* Carousel Grid with Staggered Scroll Reveals */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl w-full">
          {services.slice(startIndex, startIndex + 3).map((service, index) => (
            <ScrollReveal
              key={service.title}
              delay={index * 100}
              direction="up"
              distance={24}
              className="h-full"
            >
              <div className="group h-full bg-slate-900/40 backdrop-blur-sm border border-yellow-500/40 hover:border-yellow-400 p-6 rounded-2xl shadow-xl hover:shadow-[0_12px_30px_rgba(245,191,3,0.15)] hover:-translate-y-1.5 transition-all duration-500">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2.5 rounded-xl bg-white/10 group-hover:scale-110 transition-transform duration-300">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-bold text-white group-hover:text-[#F5BF03] transition-colors">
                    {service.title}
                  </h3>
                </div>
                <ul className="text-slate-300 text-sm leading-relaxed list-disc list-inside space-y-2">
                  {service.items.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Next Button */}
        <button
          onClick={next}
          disabled={startIndex >= services.length - 3}
          aria-label="Next services"
          className="p-3 bg-slate-800/90 rounded-full disabled:opacity-30 hover:bg-[#F5BF03] hover:text-[#0d2b45] text-white transition-all duration-300 shadow-md cursor-pointer disabled:cursor-not-allowed"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
}
