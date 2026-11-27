'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Calendar, Clock, ArrowRight, BookOpen, Sparkles, CheckCircle2, AlertTriangle, Stethoscope } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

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
      'Severe throbbing pain, sensitivity to hot and cold, or swelling around your gums? Learn the early warning signals that mean your tooth nerve needs urgent attention before infection spreads.',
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
    <section id="blogs" className="py-16 sm:py-20 lg:py-24 relative overflow-hidden bg-[#0D2B3D] text-white">
      {/* Solid Dark Blue-Green Background (#0D2B3D) */}
      <div className="absolute inset-0 z-0 pointer-events-none select-none bg-[#0D2B3D]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          {/* Eyebrow Tag */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-white text-xs font-bold tracking-wider uppercase mb-3 select-none">
            <Sparkles className="w-3.5 h-3.5 text-[#F5C542]" />
            <span>CLINICAL INSIGHTS &amp; ADVICE</span>
          </div>

          {/* Main Heading */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Clinical Data &amp;{' '}
            <span className="relative inline-block text-white">
              Dental Advice
              <span className="absolute bottom-1 left-0 w-full h-[3px] bg-[#F5C542] rounded-full" />
            </span>
          </h2>

          {/* Subtext */}
          <p className="mt-3 text-slate-300 text-sm sm:text-base leading-relaxed">
            Trusted, evidence-based knowledge and recovery guides curated by dental specialists to protect your oral health.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="mb-10 sm:mb-12">
          <div className="flex items-center gap-2 sm:gap-2.5 overflow-x-auto pb-3 sm:pb-0 px-2 sm:px-0 -mx-4 sm:mx-0 sm:justify-center flex-nowrap scrollbar-none [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  type="button"
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-semibold tracking-wide whitespace-nowrap transition-all duration-200 cursor-pointer select-none shrink-0 border ${
                    isActive
                      ? 'bg-[#F5C542] text-[#071D3D] font-bold border-[#F5C542] shadow-lg shadow-black/25 scale-[1.02]'
                      : 'bg-white/10 hover:bg-white/20 text-slate-200 hover:text-white border-white/15 shadow-sm'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Info-Only Blog Cards Grid (NO IMAGES) */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          <AnimatePresence mode="popLayout">
            {filteredBlogs.map((b) => (
              <motion.article
                layout
                key={b.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                className="group relative bg-white text-slate-800 rounded-2xl border border-white/90 shadow-xl hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between p-6 sm:p-7 overflow-hidden"
              >
                {/* 4px Royal Blue Top Accent Line */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-[#073B78]" />

                <div>
                  {/* Top Category Badge & Read Time Meta */}
                  <div className="flex items-center justify-between gap-2 mb-4 select-none">
                    <span className="inline-flex items-center gap-1.5 bg-[#073B78]/10 text-[#073B78] text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full border border-[#073B78]/15">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#dfb03e]" />
                      <span>{b.category}</span>
                    </span>

                    <span className="text-[11px] font-semibold text-slate-500 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#dfb03e]" />
                      <span>{b.readTime}</span>
                    </span>
                  </div>

                  {/* Blog Title in Royal Blue */}
                  <h3 className="text-lg sm:text-xl font-bold text-[#073B78] group-hover:text-[#1e73e8] leading-snug mb-3 transition-colors">
                    <Link href={b.href} className="hover:underline focus:outline-none">
                      {b.title}
                    </Link>
                  </h3>

                  {/* Summary / Excerpt */}
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-4">
                    {b.excerpt}
                  </p>

                  {/* Clinical Highlights / Key Symptoms Box */}
                  <div className="bg-slate-50 rounded-xl p-3.5 border border-slate-200/80 mb-5">
                    <span className="block text-[10px] font-extrabold uppercase tracking-wider text-[#073B78] mb-2 flex items-center gap-1.5">
                      <Stethoscope className="w-3.5 h-3.5 text-[#dfb03e]" />
                      <span>Key Clinical Topics &amp; Signs</span>
                    </span>
                    <ul className="space-y-1.5 text-[11px] sm:text-xs text-slate-700">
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
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[11px] text-slate-400 font-medium flex items-center gap-1 select-none">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    <span>{b.date}</span>
                  </span>

                  <Link
                    href={b.href}
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#073B78] group-hover:text-[#1e73e8] transition-colors"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="w-4 h-4 text-[#dfb03e] transform group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>

                {/* Hover Accent Line at bottom */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#F5C542] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out origin-left pointer-events-none"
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
