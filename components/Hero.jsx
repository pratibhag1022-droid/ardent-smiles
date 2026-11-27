'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { MapPin, UserCheck, Star, ShieldCheck } from 'lucide-react';
import WordReveal from '@/components/motion/WordReveal';
import SentenceReveal from '@/components/motion/SentenceReveal';

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative w-full min-h-[90vh] lg:min-h-screen pt-24 pb-12 sm:pt-28 sm:pb-16 lg:pt-32 lg:pb-16 flex items-center overflow-x-hidden overflow-y-hidden bg-[#031D2B]"
    >
      {/* ============================================================ */}
      {/* 1. SOPHISTICATED DARK TEAL & DEEP NAVY BACKGROUND (#031D2B)   */}
      {/* ============================================================ */}
      <div className="absolute inset-0 z-0 pointer-events-none select-none">
        {/* Base dark teal / deep navy rich gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#031D2B] via-[#063B4B] to-[#031D2B]" />

        {/* Soft radial aqua lighting behind the smiling face & right side */}
        <div
          className="absolute top-1/4 right-0 w-[600px] lg:w-[850px] h-[600px] lg:h-[850px] rounded-full opacity-40 blur-3xl pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(54, 214, 216, 0.28) 0%, rgba(6, 59, 75, 0.35) 45%, transparent 75%)',
          }}
        />

        {/* Subtle deep teal ambient glow on the left */}
        <div
          className="absolute bottom-10 left-[-10%] w-[500px] h-[500px] rounded-full opacity-30 blur-3xl pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(6, 59, 75, 0.45) 0%, transparent 70%)',
          }}
        />

        {/* Center-Middle Background Glowing Tooth Watermark Silhouette */}
        <div className="absolute top-[38%] left-[44%] -translate-x-1/2 -translate-y-1/2 opacity-20 pointer-events-none hidden md:block">
          <svg
            className="w-72 h-80 lg:w-96 lg:h-[420px] text-[#36D6D8]"
            viewBox="0 0 100 120"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <defs>
              <filter id="watermarkGlow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <path
              d="M50 8 C30 8 18 20 18 42 C18 60 25 74 32 98 C35 108 40 112 45 112 C49 112 50 106 50 96 C50 106 51 112 55 112 C60 112 65 108 68 98 C75 74 82 60 82 42 C82 20 70 8 50 8 Z"
              filter="url(#watermarkGlow)"
            />
          </svg>
        </div>

        {/* Flowing Layered Aqua & Golden Curves at Bottom */}
        <svg
          className="absolute bottom-0 left-0 w-full h-[180px] sm:h-[220px] pointer-events-none overflow-visible opacity-80"
          viewBox="0 0 1440 240"
          fill="none"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="aquaWaveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#36D6D8" stopOpacity="0" />
              <stop offset="35%" stopColor="#36D6D8" stopOpacity="0.6" />
              <stop offset="70%" stopColor="#36D6D8" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#063B4B" stopOpacity="0.2" />
            </linearGradient>
            <linearGradient id="goldWaveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#F5B900" stopOpacity="0" />
              <stop offset="45%" stopColor="#F5B900" stopOpacity="0.7" />
              <stop offset="85%" stopColor="#F5B900" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#F5B900" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Sweeping Aqua Wave Ribbon */}
          <path
            d="M-80 190 C 260 230, 580 90, 940 160 C 1180 205, 1360 140, 1520 110"
            stroke="url(#aquaWaveGrad)"
            strokeWidth="3.2"
            fill="none"
          />
          {/* Subtle Secondary Aqua Wave Glow */}
          <path
            d="M-80 190 C 260 230, 580 90, 940 160 C 1180 205, 1360 140, 1520 110"
            stroke="#36D6D8"
            strokeWidth="8"
            strokeOpacity="0.15"
            fill="none"
          />

          {/* Elegant Thin Golden Curve */}
          <path
            d="M -40 220 C 340 180, 720 230, 1080 170 C 1260 140, 1400 170, 1520 160"
            stroke="url(#goldWaveGrad)"
            strokeWidth="2"
            fill="none"
          />
        </svg>

        {/* Ambient Subtle Golden and Aqua Floating Sparkles */}
        <div className="absolute top-[22%] left-[12%] w-1.5 h-1.5 rounded-full bg-[#36D6D8] opacity-60 shadow-[0_0_8px_#36D6D8] animate-pulse" />
        <div className="absolute top-[48%] left-[26%] w-2 h-2 rounded-full bg-[#F5B900] opacity-50 shadow-[0_0_10px_#F5B900] animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-[28%] left-[45%] w-1.5 h-1.5 rounded-full bg-[#36D6D8] opacity-70 shadow-[0_0_8px_#36D6D8] animate-pulse" style={{ animationDelay: '2s' }} />
        <div className="absolute top-[68%] left-[40%] w-2 h-2 rounded-full bg-[#36D6D8] opacity-40 shadow-[0_0_6px_#36D6D8] animate-pulse" style={{ animationDelay: '1.5s' }} />
        <div className="absolute top-[18%] right-[22%] w-2 h-2 rounded-full bg-[#F5B900] opacity-60 shadow-[0_0_10px_#F5B900] animate-pulse" style={{ animationDelay: '0.7s' }} />
        <div className="absolute top-[75%] right-[32%] w-1.5 h-1.5 rounded-full bg-[#36D6D8] opacity-60 shadow-[0_0_8px_#36D6D8] animate-pulse" style={{ animationDelay: '2.3s' }} />
      </div>

      {/* ============================================================ */}
      {/* MAIN CONTAINER: Split-screen composition                      */}
      {/* ============================================================ */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center w-full">
          
          {/* ========================================================== */}
          {/* LEFT SIDE – HERO CONTENT                                    */}
          {/* ========================================================== */}
          <div className="lg:col-span-6 xl:col-span-5 flex flex-col items-start text-left space-y-4 sm:space-y-5">
            
            {/* 1. Location & Timing Badge */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-full bg-white text-[#031D2B] shadow-lg shadow-black/20 text-xs sm:text-[13px] font-semibold select-none border border-white/20"
            >
              <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#1E73E8] fill-[#1E73E8]" />
              <span>Nerul , Navi Mumbai</span>
              <span className="text-slate-400 font-bold">•</span>
              <span>9 AM – 9 PM</span>
            </motion.div>

            {/* 2. Main Heading in Word-by-Word Elegant Serif Typography */}
            <div className="space-y-2">
              <WordReveal
                lines={[
                  'Crafting Smiles',
                  'with Precision &',
                  'Artistry',
                ]}
                as="h1"
                className="font-serif font-bold text-3xl sm:text-4xl lg:text-[44px] xl:text-[48px] text-white leading-[1.14] tracking-tight"
                delay={0.06}
                staggerDelay={0.09}
                duration={0.65}
                yOffset={25}
                blur={true}
                trigger="immediate"
                highlightWords={{
                  Precision: 'text-[#F5B900] drop-shadow-[0_2px_12px_rgba(245,185,0,0.35)]',
                }}
              />

              {/* Elegant Golden Sparkle Stars ✨ Below the Heading */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.45 }}
                className="flex items-center gap-1.5 pt-1 text-[#F5B900] select-none"
              >
                <svg className="w-5 h-5 sm:w-6 sm:h-6 fill-[#F5B900] text-[#F5B900] drop-shadow-[0_0_8px_rgba(245,185,0,0.6)]" viewBox="0 0 24 24">
                  <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
                </svg>
                <svg className="w-3.5 h-3.5 fill-[#F5B900] text-[#F5B900] -mt-2 -ml-1 drop-shadow-[0_0_6px_rgba(245,185,0,0.5)]" viewBox="0 0 24 24">
                  <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
                </svg>
              </motion.div>
            </div>

            {/* 3. Supporting Description with Sequential Reveal */}
            <SentenceReveal
              delay={0.35}
              duration={0.65}
              yOffset={20}
              trigger="immediate"
              className="text-slate-200 text-sm sm:text-base lg:text-[16px] max-w-lg font-normal leading-relaxed drop-shadow-sm"
            >
              <p>
                Accessible, expert care for a healthier, brighter smile — because you deserve the best.
              </p>
            </SentenceReveal>

            {/* 4. CTA Button: Talk to a Dentist → */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="pt-1"
            >
              <Link
                href="#contact"
                className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full font-semibold text-sm sm:text-base text-white bg-[#031D2B]/80 hover:bg-[#063B4B] border-2 border-[#F5B900]/90 hover:border-[#F5B900] shadow-[0_0_18px_rgba(245,185,0,0.25)] hover:shadow-[0_0_28px_rgba(245,185,0,0.5)] transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 min-h-[44px] cursor-pointer group"
              >
                <span>Talk to a Dentist</span>
                <span className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true">→</span>
              </Link>
            </motion.div>

            {/* Mobile & Tablet Visual Positioned Below Content */}
            <div className="w-full lg:hidden py-4 flex justify-center">
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="relative w-full max-w-[420px] select-none"
              >
                <Image
                  src="/images/hero-woman-smile-tooth.webp"
                  alt="Ardent Smiles - Radiant Confident Smile Framed in Glowing Aqua Tooth Outline"
                  width={1872}
                  height={1728}
                  priority={true}
                  quality={95}
                  unoptimized={true}
                  className="w-full h-auto object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.6)]"
                />
              </motion.div>
            </div>

            {/* 5. Four Premium Statistics Cards (Horizontal White Card) */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="pt-2 w-full"
            >
              <div className="w-full max-w-md lg:max-w-xl bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl p-3 sm:p-4 text-[#031D2B] border border-white/40 select-none">
                <div className="grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 gap-y-3 sm:gap-y-0">
                  {/* Column 1: 7+ Years of Experience */}
                  <div className="flex flex-col items-center text-center px-1.5 py-1">
                    <UserCheck className="w-5 h-5 text-[#1E73E8] mb-1" />
                    <span className="text-base sm:text-lg font-black text-[#031D2B] leading-tight">7+</span>
                    <span className="text-[10px] sm:text-[11px] font-medium text-slate-500 leading-tight mt-0.5">Years of Experience</span>
                  </div>

                  {/* Column 2: 9,000+ Happy Patients */}
                  <div className="flex flex-col items-center text-center px-1.5 py-1">
                    <Star className="w-5 h-5 text-[#F5B900] mb-1 fill-[#F5B900]" />
                    <span className="text-base sm:text-lg font-black text-[#031D2B] leading-tight">9,000+</span>
                    <span className="text-[10px] sm:text-[11px] font-medium text-slate-500 leading-tight mt-0.5">Happy Patients</span>
                  </div>

                  {/* Column 3: 100% Satisfaction / Trusted Care */}
                  <div className="flex flex-col items-center text-center px-1.5 py-1 pt-2 sm:pt-1">
                    <ShieldCheck className="w-5 h-5 text-[#1E73E8] mb-1" />
                    <span className="text-base sm:text-lg font-black text-[#031D2B] leading-tight">100%</span>
                    <span className="text-[10px] sm:text-[11px] font-medium text-slate-500 leading-tight mt-0.5">Trusted Care</span>
                  </div>

                  {/* Column 4: 10+ Expert Dentists / Clinic Care */}
                  <div className="flex flex-col items-center text-center px-1.5 py-1 pt-2 sm:pt-1">
                    <svg className="w-5 h-5 text-[#1E73E8] mb-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 2C8 2 6 4 6 8C6 12 7 14 8 20C8.5 21 9.5 22 10.5 22C11.5 22 12 21 12 19C12 21 12.5 22 13.5 22C14.5 22 15.5 21 16 20C17 14 18 12 18 8C18 4 16 2 12 2Z" />
                    </svg>
                    <span className="text-base sm:text-lg font-black text-[#031D2B] leading-tight">10+</span>
                    <span className="text-[10px] sm:text-[11px] font-medium text-slate-500 leading-tight mt-0.5">Expert Dentists</span>
                  </div>
                </div>
              </div>
            </motion.div>

          </div>

          {/* ========================================================== */}
          {/* RIGHT SIDE – MAIN DOMINANT VISUAL (DESKTOP)                 */}
          {/* ========================================================== */}
          <div className="hidden lg:flex lg:col-span-6 xl:col-span-7 relative items-center justify-end w-full select-none pointer-events-none">
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="relative w-full max-w-[700px] xl:max-w-[760px] 2xl:max-w-[820px] flex items-center justify-end"
            >
              {/* Master High-Resolution Smiling Woman Framed in Glowing Aqua Tooth Outline */}
              <Image
                src="/images/hero-woman-smile-tooth.webp"
                alt="Ardent Smiles - Radiant Confident Smile Framed in Glowing Aqua Tooth Outline"
                width={1872}
                height={1728}
                priority={true}
                quality={95}
                unoptimized={true}
                className="w-full h-auto object-contain drop-shadow-[0_28px_60px_rgba(0,0,0,0.65)]"
                style={{
                  maskImage: 'linear-gradient(to bottom, black 90%, transparent 100%)',
                  WebkitMaskImage: 'linear-gradient(to bottom, black 90%, transparent 100%)',
                }}
              />
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
