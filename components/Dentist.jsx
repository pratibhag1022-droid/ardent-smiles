'use client';

import Link from 'next/link';
import { ArrowRight, Award, ShieldCheck, Users, Sparkles } from 'lucide-react';
import WordReveal from '@/components/motion/WordReveal';
import SentenceReveal from '@/components/motion/SentenceReveal';
import CharacterReveal from '@/components/motion/CharacterReveal';
import ScrollReveal from '@/components/motion/ScrollReveal';

export default function Dentist() {
  return (
    <section
      id="dentist"
      className="scroll-mt-24 relative py-16 lg:py-20 bg-[#041a33] text-white overflow-hidden flex items-center"
    >
      {/* Subtle decorative background ambient glows */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Large Circular Dentist Portrait with Yellow Border */}
          <div className="lg:col-span-5 flex justify-center items-center relative order-1 lg:order-0">
            <ScrollReveal delay={150} direction="up" distance={24} className="relative">
              {/* Decorative Concentric Rings in subtle yellow */}
              <div
                className="absolute -inset-4 sm:-inset-6 rounded-full border border-[#FACC15]/25 pointer-events-none"
                aria-hidden="true"
              />
              <div
                className="absolute -inset-8 sm:-inset-10 rounded-full border border-dashed border-[#FACC15]/20 pointer-events-none"
                aria-hidden="true"
              />
              <div
                className="absolute -inset-6 rounded-full bg-radial from-[#FACC15]/15 to-transparent blur-xl -z-10"
                aria-hidden="true"
              />

              {/* Large Circular Dentist Frame with Yellow Border */}
              <div className="group relative w-64 h-64 sm:w-80 sm:h-80 lg:w-[380px] lg:h-[380px] rounded-full overflow-hidden border-4 sm:border-8 border-[#FACC15] ring-4 ring-[#FACC15]/30 shadow-[0_0_50px_rgba(250,204,21,0.25)] bg-slate-900">
                <img
                  src="/img/dentist.jpeg"
                  alt="Dr. Vivek Jaiswar - BDS, MDS Oral & Maxillofacial Surgeon"
                  loading="lazy"
                  className="w-full h-full object-cover object-[center_6%] transform-gpu group-hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                />
              </div>

              {/* Experience Badge with Yellow Background */}
              <div className="absolute -bottom-2 right-2 sm:right-6 lg:right-4 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FACC15] text-[#041a33] font-bold text-xs sm:text-sm shadow-xl border-2 border-[#041a33] transform-gpu hover:scale-105 transition-transform duration-300">
                <Award className="w-4 h-4 text-[#041a33]" />
                <span>5+ Years Experience</span>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Column: Dentist Information in Crisp White & Gold */}
          <div className="lg:col-span-7 flex flex-col items-start order-2 lg:order-1 sm:pl-8 lg:pl-0">
            {/* Small Introductory Label */}
            <ScrollReveal delay={100} direction="up" distance={16}>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-white text-xs font-bold uppercase tracking-wider mb-4 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-[#FACC15]" />
                MEET OUR DENTIST
              </div>
            </ScrollReveal>

            {/* Large Heading in White */}
            <WordReveal
              text="Dr. Vivek Jaiswar"
              as="h2"
              className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight mb-2 font-serif"
              delay={0.15}
              staggerDelay={0.09}
              duration={0.65}
              yOffset={25}
              blur={true}
            />

            {/* Qualifications in Warm Gold with Character Reveal */}
            <div className="mb-6">
              <CharacterReveal
                text="BDS, MDS (Oral & Maxillofacial Surgeon)"
                as="p"
                className="text-lg sm:text-xl font-bold text-[#FACC15]"
                delay={0.25}
                staggerDelay={0.03}
                duration={0.5}
                yOffset={16}
                blur={true}
              />
            </div>

            {/* Short Description with Sentence-by-Sentence Reveal */}
            <SentenceReveal
              delay={0.3}
              staggerDelay={0.16}
              duration={0.65}
              yOffset={22}
              className="space-y-4 text-white/90 text-base leading-relaxed mb-8"
            >
              <p>
                Dr. Vivek Jaiswar is an accomplished Oral &amp; Maxillofacial Surgeon with over 5 years
                of specialized clinical experience in advanced restorative, surgical, and cosmetic
                dental procedures at Ardent Smiles.
              </p>

              <p>
                Having earned his Master of Dental Surgery (MDS) in Oral &amp; Maxillofacial Surgery,
                Dr. Jaiswar combines high surgical precision with an artist&apos;s touch. He specializes
                in immediate dental implants, complicated wisdom tooth surgeries, full mouth
                reconstructions, and gentle, stress-free root canal therapies.
              </p>
            </SentenceReveal>

            {/* Relevant Credentials / Badges in White on Glass */}
            <ScrollReveal delay={350} direction="up" distance={20} className="w-full">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8 w-full">
                <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white/10 backdrop-blur-md border border-white/15 shadow-sm">
                  <ShieldCheck className="w-5 h-5 text-cyan-300 shrink-0" />
                  <span className="text-xs sm:text-sm font-semibold text-white">
                    MDS Surgeon
                  </span>
                </div>
                <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white/10 backdrop-blur-md border border-white/15 shadow-sm">
                  <Sparkles className="w-5 h-5 text-[#FACC15] shrink-0" />
                  <span className="text-xs sm:text-sm font-semibold text-white">
                    Painless Implants
                  </span>
                </div>
                <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white/10 backdrop-blur-md border border-white/15 shadow-sm">
                  <Users className="w-5 h-5 text-cyan-300 shrink-0" />
                  <span className="text-xs sm:text-sm font-semibold text-white">
                    5000+ Smiles
                  </span>
                </div>
              </div>
            </ScrollReveal>

            {/* Clean CTA Button: BOOK AN APPOINTMENT in Yellow */}
            <ScrollReveal delay={400} direction="up" distance={20}>
              <Link
                href="#contact"
                className="inline-flex items-center gap-2.5 px-8 sm:px-9 py-3.5 sm:py-4 rounded-full font-bold text-sm sm:text-base text-[#041a33] bg-[#FACC15] hover:bg-[#ffc91b] hover:shadow-[0_10px_25px_rgba(250,204,21,0.35)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#FACC15] focus:ring-offset-2 focus:ring-offset-[#041a33]"
              >
                <span>BOOK AN APPOINTMENT</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
