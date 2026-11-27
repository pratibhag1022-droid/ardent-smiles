'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { MapPin, UserCheck, Star, ShieldCheck } from 'lucide-react';

const serviceIndicators = [
  {
    title: 'Dental Implants',
    icon: (
      <svg className="w-5 h-5 text-[#1e73e8]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2v5m-4-5h8M9 7h6M9 11h6M10 15h4M11 19h2" />
        <path d="M7 2h10c.5 0 1 .5 1 1v2c0 2-2 3-6 3s-6-1-6-3V3c0-.5.5-1 1-1z" />
      </svg>
    ),
    top: '10%',
    right: '-3%',
    delay: 0,
  },
  {
    title: 'Root Canal (RCT)',
    icon: (
      <svg className="w-5 h-5 text-[#1e73e8]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2C8 2 6 4 6 8c0 4 1 6 2 12 .5 1 1.5 2 2.5 2s1.5-1 1.5-3c0 2 .5 3 1.5 3s2-1 2.5-2c1-6 2-8 2-12 0-4-2-6-6-6z" />
        <path d="M12 6v9" />
      </svg>
    ),
    top: '33%',
    right: '-9%',
    delay: 0.5,
  },
  {
    title: 'Braces & Aligners',
    icon: (
      <svg className="w-5 h-5 text-[#1e73e8]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="9" width="6" height="6" rx="1.5" />
        <rect x="15" y="9" width="6" height="6" rx="1.5" />
        <path d="M9 12h6M3 12H1M23 12h-2" />
      </svg>
    ),
    top: '57%',
    right: '-9%',
    delay: 1.0,
  },
  {
    title: 'Smile Makeover',
    icon: (
      <svg className="w-5 h-5 text-[#1e73e8]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 10c2 6 14 6 16 0" />
        <path d="M6 10v2M10 11v2M14 11v2M18 10v2" />
      </svg>
    ),
    top: '80%',
    right: '-3%',
    delay: 1.5,
  },
];

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative w-full min-h-[85vh] lg:min-h-[88vh] pt-20 pb-8 sm:pt-22 sm:pb-10 lg:pt-24 lg:pb-12 flex items-center overflow-x-hidden overflow-y-hidden bg-[#073B78]"
    >
      {/* ============================================================ */}
      {/* CRISP CSS GRADIENT BACKGROUND (No stretched images, zero blur) */}
      {/* ============================================================ */}
      <div className="absolute inset-0 z-0 pointer-events-none select-none bg-[radial-gradient(ellipse_at_70%_50%,#0A4FA3_0%,#083E82_45%,#073B78_75%,#041B3B_100%)]">
        {/* Clean radial glow placed directly behind the 3D tooth, scaled proportionally */}
        <div className="absolute top-1/2 right-[5%] lg:right-[8%] -translate-y-1/2 w-[700px] lg:w-[850px] xl:w-[950px] h-[700px] lg:h-[850px] xl:h-[950px] rounded-full bg-[radial-gradient(circle,rgba(30,115,232,0.25)_0%,rgba(10,79,163,0.12)_45%,transparent_70%)] pointer-events-none" />
        
        {/* Subtle high-definition geometric grid lines (zero blur, clean 1px stroke) */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:48px_48px] pointer-events-none opacity-40" />
      </div>

      {/* Main Container - Compact vertical padding to eliminate empty space */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 py-1 sm:py-2">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 xl:gap-10 items-center w-full">
          
          {/* ========================================================== */}
          {/* LEFT CONTENT COLUMN (compact vertical rhythm, moved upward)*/}
          {/* ========================================================== */}
          <div className="lg:col-span-6 xl:col-span-5 flex flex-col items-start text-left space-y-3.5 sm:space-y-4">
            {/* 1. Location & Timing Badge */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-full bg-white text-[#07213d] shadow-lg shadow-black/25 text-xs sm:text-[13px] font-semibold select-none border border-white/20"
            >
              <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#1e73e8] fill-[#1e73e8]" />
              <span>Nerul , Navi Mumbai</span>
              <span className="text-slate-400 font-bold">•</span>
              <span>9 AM – 9 PM</span>
            </motion.div>

            {/* 2. Main Headline in Elegant Serif Display Typography */}
            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="font-serif font-bold text-3xl sm:text-4xl lg:text-[44px] xl:text-[50px] text-white leading-[1.12] tracking-tight"
            >
              <span className="block drop-shadow-md">
                Crafting Smiles with
              </span>
              <span className="inline-flex items-center flex-wrap gap-2 drop-shadow-md mt-1">
                <span>Precision &amp; Artistry</span>
                {/* Golden Sparkle Stars ✨ matching reference branding */}
                <span className="inline-flex items-center text-[#f5a623] align-middle select-none">
                  <svg className="w-6 h-6 sm:w-8 sm:h-8 fill-[#f5a623] text-[#f5a623]" viewBox="0 0 24 24">
                    <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
                  </svg>
                  <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-[#f5a623] text-[#f5a623] -ml-1 -mt-3 sm:-mt-4" viewBox="0 0 24 24">
                    <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
                  </svg>
                </span>
              </span>
            </motion.h1>

            {/* 3. Supporting Description */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="text-slate-100 text-sm sm:text-base lg:text-[17px] max-w-lg font-normal leading-relaxed drop-shadow-md"
            >
              Accessible, expert care for a healthier, brighter smile — because you deserve the best.
            </motion.p>

            {/* 4. Single CTA Button: Talk to a Dentist → */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="pt-0.5"
            >
              <Link
                href="#contact"
                className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full font-semibold text-sm sm:text-base text-white bg-[#07224f]/90 hover:bg-[#0c3577] border-2 border-[#1e73e8] hover:border-[#3b82f6] shadow-[0_0_20px_rgba(30,115,232,0.4)] hover:shadow-[0_0_28px_rgba(59,130,246,0.6)] transition-all duration-200 transform hover:scale-[1.03] active:scale-[0.98] min-h-[44px] cursor-pointer group"
              >
                <span>Talk to a Dentist</span>
                <span className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true">→</span>
              </Link>
            </motion.div>

            {/* 5. Mobile & Tablet Standalone 3D Tooth Visual */}
            <div className="w-full lg:hidden py-3 flex flex-col items-center">
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="relative w-full max-w-[340px] sm:max-w-[400px] flex items-center justify-center"
              >
                <Image
                  src="/images/hero-tooth-3d-mobile.png"
                  alt="Ardent Smiles 3D Architectural Cutaway Tooth Clinic"
                  width={1950}
                  height={1770}
                  priority={true}
                  quality={100}
                  unoptimized={true}
                  className="w-full h-auto max-h-[360px] sm:max-h-[420px] object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.6)]"
                />
              </motion.div>

              {/* Mobile Service Indicators (Neat 2x2 grid, zero blur) */}
              <div className="grid grid-cols-2 gap-2 w-full max-w-[340px] mt-3 px-1">
                {serviceIndicators.map((s, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2 bg-[#041d40]/90 border border-white/15 rounded-full px-3 py-1.5 shadow-sm"
                  >
                    <div className="w-7 h-7 rounded-full bg-white flex items-center justify-center shrink-0">
                      {s.icon}
                    </div>
                    <span className="text-white text-[11px] font-medium leading-tight">
                      {s.title}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* 6. Horizontal White Rounded Statistics Card */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.28 }}
              className="pt-1 sm:pt-2 w-full"
            >
              <div className="w-full max-w-md lg:max-w-lg bg-white rounded-2xl shadow-2xl p-3 sm:p-4 text-[#07213d] border border-white/40 select-none">
                <div className="grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 gap-y-3 sm:gap-y-0">
                  {/* Column 1: 7+ Years Experience */}
                  <div className="flex flex-col items-center text-center px-1.5 py-1">
                    <UserCheck className="w-5 h-5 text-[#1e73e8] mb-1" />
                    <span className="text-base sm:text-lg font-black text-[#07213d] leading-tight">7+</span>
                    <span className="text-[10px] sm:text-[11px] font-medium text-slate-500 leading-tight mt-0.5">Years Experience</span>
                  </div>

                  {/* Column 2: 9,000+ Happy Patients */}
                  <div className="flex flex-col items-center text-center px-1.5 py-1">
                    <Star className="w-5 h-5 text-[#1e73e8] mb-1" />
                    <span className="text-base sm:text-lg font-black text-[#07213d] leading-tight">9,000+</span>
                    <span className="text-[10px] sm:text-[11px] font-medium text-slate-500 leading-tight mt-0.5">Happy Patients</span>
                  </div>

                  {/* Column 3: 100% Satisfaction */}
                  <div className="flex flex-col items-center text-center px-1.5 py-1 pt-2 sm:pt-1">
                    <ShieldCheck className="w-5 h-5 text-[#1e73e8] mb-1" />
                    <span className="text-base sm:text-lg font-black text-[#07213d] leading-tight">100%</span>
                    <span className="text-[10px] sm:text-[11px] font-medium text-slate-500 leading-tight mt-0.5">Satisfaction</span>
                  </div>

                  {/* Column 4: 10+ Clinic Care */}
                  <div className="flex flex-col items-center text-center px-1.5 py-1 pt-2 sm:pt-1">
                    <svg className="w-5 h-5 text-[#1e73e8] mb-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 2C8 2 6 4 6 8C6 12 7 14 8 20C8.5 21 9.5 22 10.5 22C11.5 22 12 21 12 19C12 21 12.5 22 13.5 22C14.5 22 15.5 21 16 20C17 14 18 12 18 8C18 4 16 2 12 2Z" />
                    </svg>
                    <span className="text-base sm:text-lg font-black text-[#07213d] leading-tight">10+</span>
                    <span className="text-[10px] sm:text-[11px] font-medium text-slate-500 leading-tight mt-0.5">Clinic Care</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* ========================================================== */}
          {/* RIGHT COLUMN: 30–35% Enlarged Prominent 3D Tooth Visual    */}
          {/* ========================================================== */}
          <div className="hidden lg:flex lg:col-span-6 xl:col-span-7 relative items-center justify-center min-h-[580px] xl:min-h-[660px]">
            {/* The 3D tooth building scaled 30-35% larger for prominent visual focal presence */}
            <div className="relative w-full max-w-[720px] xl:max-w-[780px] 2xl:max-w-[820px] flex items-center justify-center">
              
              {/* Foreground Razor-Sharp 3D Tooth */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="relative z-10 w-full flex items-center justify-center select-none pointer-events-none"
              >
                <Image
                  src="/images/hero-tooth-3d-mobile.png"
                  alt="Ardent Smiles 3D Architectural Cutaway Tooth Clinic"
                  width={1950}
                  height={1770}
                  priority={true}
                  quality={100}
                  unoptimized={true}
                  className="w-full h-auto max-h-[620px] xl:max-h-[680px] 2xl:max-h-[720px] object-contain drop-shadow-[0_28px_60px_rgba(2,12,30,0.75)]"
                />
              </motion.div>

              {/* Connecting Curved Dashed Gold Line (scaled for 30-35% enlarged tooth) */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none select-none z-15" viewBox="0 0 760 680" fill="none">
                <path
                  d="M 570 70 C 700 190, 700 490, 570 610"
                  stroke="rgba(245, 166, 35, 0.65)"
                  strokeWidth="2.2"
                  strokeDasharray="4 4"
                />
              </svg>

              {/* 4 Floating Service Indicators (Crisp, aligned around enlarged tooth) */}
              {serviceIndicators.map((s, idx) => (
                <motion.div
                  key={idx}
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: s.delay }}
                  style={{ top: s.top, right: s.right }}
                  className="absolute flex items-center gap-2.5 select-none z-20 group cursor-default"
                >
                  {/* White Circular Icon Badge */}
                  <div className="w-10 h-10 rounded-full bg-white shadow-xl shadow-black/40 flex items-center justify-center shrink-0 border border-slate-100 group-hover:scale-110 transition-transform duration-200">
                    {s.icon}
                  </div>
                  {/* Service Title Badge - crisp solid background without blur */}
                  <span className="text-white text-xs xl:text-sm font-semibold tracking-wide bg-[#041d40]/95 px-3.5 py-1.5 rounded-full border border-white/20 shadow-xl shadow-black/50 whitespace-nowrap">
                    {s.title}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
