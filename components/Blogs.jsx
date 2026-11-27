'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Calendar, Clock, ArrowRight, Sparkles, CheckCircle2, Stethoscope } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import WordReveal from '@/components/motion/WordReveal';
import SentenceReveal from '@/components/motion/SentenceReveal';

const blogsData = [
  {
    id: 1,
    title: 'Warning Signs You Might Need a Root Canal ASAP (Urgent & Symptom-Based)',
    href: '/blogs/warning-signs-you-need-a-root-canal-asap',
    category: 'Root Canal Therapy',
    date: 'Feb 05, 2026',
    readTime: '20 min read',
    urgency: 'Urgent Care',
    excerpt:
      'Severe throbbing pain, sensitivity to hot and cold, or swelling around your gums? Learn the early warning signals that mean your tooth nerve needs urgent clinical attention.',
    keyTakeaway: 'Immediate treatment prevents bone infection and saves your natural tooth.',
    symptoms: [
      'Severe throbbing or spontaneous tooth pain',
      'Prolonged sensitivity to hot & cold liquids',
      'Gum swelling, tenderness, or pimple near tooth root',
    ],
  },
  {
    id: 2,
    title: 'What Is Tooth Extraction? Types, Procedure, and Recovery Guide',
    href: '/blogs/what-is-tooth-extraction-types-procedure-recovery',
    category: 'Oral Surgery',
    date: 'Feb 10, 2026',
    readTime: '12 min read',
    urgency: 'Surgical Guide',
    excerpt:
      'A comprehensive guide covering when tooth extraction is required, how simple vs surgical extractions differ, and clinical best practices for painless treatment and smooth healing.',
    keyTakeaway: 'Modern local anesthesia and surgical techniques make extractions virtually painless.',
    symptoms: [
      'Simple vs. surgical wisdom extraction criteria',
      'Post-procedure blood clot protection & hygiene',
      'Normal recovery timeline: 7–10 days with minimal downtime',
    ],
  },
  {
    id: 3,
    title: 'Wisdom Tooth Pain? Signs You Need Wisdom Tooth Removal & Recovery Guide',
    href: '/blogs/wisdom-tooth-pain-removal-recovery-guide',
    category: 'Dental Health',
    date: 'Feb 15, 2026',
    readTime: '15 min read',
    urgency: 'Clinical Advice',
    excerpt:
      'Impacted wisdom teeth can cause jaw stiffness, swelling, and tooth crowding. Discover what symptoms require surgical removal and practical advice from oral surgeons for fast recovery.',
    keyTakeaway: 'Preventive removal of impacted third molars avoids adjacent tooth crowding and cysts.',
    symptoms: [
      'Jaw stiffness, cheek bite, & difficulty chewing',
      'Recurring pericoronitis gum inflammation',
      'Digital 3D OPG diagnostic scan evaluation',
    ],
  },
];

const categories = ['All', 'Root Canal Therapy', 'Oral Surgery', 'Dental Health'];

export default function Blogs() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredBlogs =
    selectedCategory === 'All'
      ? blogsData
      : blogsData.filter((b) => b.category === selectedCategory);

  return (
    <section id="blogs" className="py-10 sm:py-12 lg:py-14 relative overflow-hidden bg-[#0D2B3D] text-white">
      {/* Solid Dark Blue-Green Background (#0D2B3D) */}
      <div className="absolute inset-0 z-0 pointer-events-none select-none bg-[#0D2B3D]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header with Concise Spacing */}
        <div className="text-center max-w-2xl mx-auto mb-5 sm:mb-6">
          {/* Eyebrow Tag */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-white text-[11px] font-bold tracking-wider uppercase mb-2 select-none">
            <Sparkles className="w-3.5 h-3.5 text-[#F5C542]" />
            <span>CLINICAL INSIGHTS &amp; ADVICE</span>
          </div>

          {/* Main Heading with Word-by-Word Reveal */}
          <div className="mb-1">
            <WordReveal
              text="Clinical Data & Dental Advice"
              as="h2"
              className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-tight"
              delay={0.1}
              staggerDelay={0.08}
              duration={0.65}
              yOffset={24}
              blur={true}
              highlightWords={{
                'Dental': 'text-[#F5C542]',
                'Advice': 'text-[#F5C542]',
              }}
            />
          </div>

          {/* Subtext with Sentence Reveal */}
          <SentenceReveal delay={0.25} duration={0.6} yOffset={16}>
            <p className="mt-1.5 text-slate-300 text-xs sm:text-sm leading-relaxed max-w-lg mx-auto">
              Trusted, evidence-based guides and recovery protocols curated by dental specialists.
            </p>
          </SentenceReveal>
        </div>

        {/* Category Filter Pills with Tight Margin */}
        <div className="mb-6 sm:mb-7">
          <div className="flex items-center gap-2 sm:gap-2.5 overflow-x-auto pb-2 sm:pb-0 px-2 sm:px-0 -mx-4 sm:mx-0 sm:justify-center flex-nowrap scrollbar-none [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  type="button"
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-[13px] font-semibold tracking-wide whitespace-nowrap transition-all duration-200 cursor-pointer select-none shrink-0 border ${
                    isActive
                      ? 'bg-[#F5C542] text-[#071D3D] font-bold border-[#F5C542] shadow-md shadow-black/25 scale-[1.02]'
                      : 'bg-white/10 hover:bg-white/20 text-slate-200 hover:text-white border-white/15 shadow-sm'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Info-Only Blog Cards Grid with Compact Gap and Padding */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6 items-stretch">
          <AnimatePresence mode="popLayout">
            {filteredBlogs.map((b) => (
              <motion.article
                layout
                key={b.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.28, ease: 'easeOut' }}
                className="group relative bg-white text-slate-800 rounded-2xl border border-white/90 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between p-4.5 sm:p-5 overflow-hidden"
              >
                {/* 3.5px Royal Blue Top Accent Line */}
                <div className="absolute top-0 left-0 right-0 h-[3.5px] bg-[#073B78]" />

                <div>
                  {/* Top Category Badge & Read Time Meta */}
                  <div className="flex items-center justify-between gap-2 mb-2.5 select-none">
                    <span className="inline-flex items-center gap-1.5 bg-[#073B78]/10 text-[#073B78] text-[10.5px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full border border-[#073B78]/15">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#dfb03e]" />
                      <span>{b.category}</span>
                    </span>

                    <span className="text-[11px] font-semibold text-slate-500 flex items-center gap-1">
                      <Clock className="w-3 h-3 text-[#dfb03e]" />
                      <span>{b.readTime}</span>
                    </span>
                  </div>

                  {/* Blog Title in Royal Blue */}
                  <h3 className="text-base sm:text-[17px] font-bold text-[#073B78] group-hover:text-[#1e73e8] leading-snug mb-2 transition-colors">
                    <Link href={b.href} className="hover:underline focus:outline-none">
                      {b.title}
                    </Link>
                  </h3>

                  {/* Summary / Excerpt */}
                  <p className="text-slate-600 text-xs sm:text-[13px] leading-relaxed mb-3 line-clamp-3">
                    {b.excerpt}
                  </p>

                  {/* Clinical Highlights / Key Symptoms Box */}
                  <div className="bg-slate-50 rounded-xl p-2.5 sm:p-3 border border-slate-200/80 mb-3.5">
                    <span className="block text-[10px] font-extrabold uppercase tracking-wider text-[#073B78] mb-1.5 flex items-center gap-1.5">
                      <Stethoscope className="w-3 h-3 text-[#dfb03e]" />
                      <span>Key Clinical Topics &amp; Signs</span>
                    </span>
                    <ul className="space-y-1 text-[11px] sm:text-xs text-slate-700">
                      {b.symptoms.map((s, idx) => (
                        <li key={idx} className="flex items-start gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{s}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Bottom CTA Row: Date & Read Article Link */}
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[11px] text-slate-400 font-medium flex items-center gap-1 select-none">
                    <Calendar className="w-3 h-3 text-slate-400" />
                    <span>{b.date}</span>
                  </span>

                  <Link
                    href={b.href}
                    className="inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-bold text-[#073B78] group-hover:text-[#1e73e8] transition-colors"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#dfb03e] transform group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>

                {/* Hover Accent Line at bottom */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#F5C542] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out origin-left pointer-events-none"
                  aria-hidden="true"
                />
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
