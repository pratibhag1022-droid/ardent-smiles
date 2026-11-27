'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Calendar, Clock, ArrowRight, BookOpen, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const blogsData = [
  {
    id: 1,
    title: 'Warning Signs You Might Need a Root Canal ASAP (Urgent & Symptom-Based)',
    href: '/blogs/warning-signs-you-need-a-root-canal-asap',
    category: 'Root Canal Therapy',
    image: '/img/clinic/about1.jpeg',
    date: 'Feb 05, 2026',
    readTime: '20 min read',
    excerpt:
      'Severe throbbing pain, sensitivity to hot and cold, or swelling around your gums? Learn the early warning signals that mean your tooth nerve needs urgent attention.',
  },
  {
    id: 2,
    title: 'What Is Tooth Extraction? Types, Procedure, and Recovery Guide',
    href: '/blogs/what-is-tooth-extraction-types-procedure-recovery',
    category: 'Oral Surgery',
    image: '/img/clinic/clinic3.jpeg',
    date: 'Feb 10, 2026',
    readTime: '12 min read',
    excerpt:
      'A comprehensive guide covering when tooth extraction is required, how simple vs surgical extractions differ, and best practices for painless, smooth healing.',
  },
  {
    id: 3,
    title: 'Wisdom Tooth Pain? Signs You Need Wisdom Tooth Removal & Recovery Guide',
    href: '/blogs/wisdom-tooth-pain-removal-recovery-guide',
    category: 'Dental Health',
    image: '/img/clinic/clinic2.jpeg',
    date: 'Feb 15, 2026',
    readTime: '15 min read',
    excerpt:
      'Impacted wisdom teeth can cause jaw stiffness, swelling, and crowding. Discover what symptoms require removal and tips from oral surgeons for fast recovery.',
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
    <section id="blogs" className="py-16 sm:py-20 lg:py-24 relative overflow-hidden bg-[#F8FAFC]">
      {/* Subtle Background Glows */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-[#073B78]/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-[#F5C542]/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          {/* Eyebrow Tag */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#073B78]/10 border border-[#073B78]/20 text-[#073B78] text-xs font-bold tracking-wider uppercase mb-3 select-none">
            <Sparkles className="w-3.5 h-3.5 text-[#F5C542]" />
            <span>CLINICAL INSIGHTS &amp; ADVICE</span>
          </div>

          {/* Main Heading in Royal Blue */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#073B78] tracking-tight leading-tight">
            Clinical Data &amp;{' '}
            <span className="relative inline-block text-[#073B78]">
              Dental Advice
              <span className="absolute bottom-1 left-0 w-full h-[3px] bg-[#F5C542] rounded-full" />
            </span>
          </h2>

          {/* Subtext */}
          <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
            Trusted, evidence-based knowledge and recovery guides curated by dental specialists to protect your oral health.
          </p>
        </div>

        {/* Horizontally Scrollable Category Filter Pills for Mobile & Centered on Desktop */}
        <div className="mb-10 sm:mb-12">
          <div className="flex items-center gap-2 sm:gap-2.5 overflow-x-auto pb-3 sm:pb-0 px-2 sm:px-0 -mx-4 sm:mx-0 sm:justify-center flex-nowrap scrollbar-none [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-semibold tracking-wide whitespace-nowrap transition-all duration-200 cursor-pointer select-none shrink-0 border ${
                    isActive
                      ? 'bg-[#073B78] text-white border-[#073B78] shadow-md shadow-[#073B78]/25 scale-[1.02]'
                      : 'bg-white text-slate-700 hover:text-[#073B78] hover:bg-slate-100/80 border-slate-200/90 shadow-sm'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Blog Cards Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          <AnimatePresence mode="popLayout">
            {filteredBlogs.map((b) => (
              <motion.article
                layout
                key={b.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                className="group relative bg-white rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col overflow-hidden"
              >
                {/* Top 16:10 Thumbnail */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                  <img
                    src={b.image}
                    alt={b.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out select-none"
                    loading="lazy"
                  />
                  {/* Subtle dark gradient overlay on image */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />

                  {/* Overlaid Navy Category Badge */}
                  <div className="absolute top-3.5 left-3.5 z-10">
                    <span className="inline-flex items-center gap-1.5 bg-[#073B78]/95 backdrop-blur-md text-white text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-md border border-white/10 select-none">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#F5C542]" />
                      <span>{b.category}</span>
                    </span>
                  </div>
                </div>

                {/* Card Content Area */}
                <div className="p-5 sm:p-6 flex flex-col flex-grow justify-between">
                  <div>
                    {/* Compact Combined Metadata Row: Date & Read Time */}
                    <div className="flex items-center gap-2 text-xs text-slate-500 font-medium mb-3 select-none">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-[#F5C542]" />
                        <span>{b.date}</span>
                      </span>
                      <span className="text-slate-300">•</span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-[#F5C542]" />
                        <span>{b.readTime}</span>
                      </span>
                    </div>

                    {/* Blog Title in Royal Blue */}
                    <h3 className="text-lg sm:text-[19px] font-bold text-[#073B78] group-hover:text-[#073B78] leading-snug mb-2.5 transition-colors">
                      <Link href={b.href} className="hover:underline focus:outline-none">
                        {b.title}
                      </Link>
                    </h3>

                    {/* Excerpt */}
                    <p className="text-slate-600 text-xs sm:text-sm leading-relaxed line-clamp-3">
                      {b.excerpt}
                    </p>
                  </div>

                  {/* Card Bottom CTA Link */}
                  <div className="pt-4 sm:pt-5 mt-4 sm:mt-5 border-t border-slate-100 flex items-center justify-between">
                    <Link
                      href={b.href}
                      className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#073B78] group-hover:text-[#073B78] transition-colors"
                    >
                      <span>Read Clinical Article</span>
                      <ArrowRight className="w-4 h-4 text-[#F5C542] transform group-hover:translate-x-1.5 transition-transform duration-200" />
                    </Link>

                    <div className="w-7 h-7 rounded-full bg-[#073B78]/5 group-hover:bg-[#073B78] flex items-center justify-center text-[#073B78] group-hover:text-white transition-colors duration-200">
                      <BookOpen className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </div>

                {/* Animated Yellow Bottom Accent Bar on Card Hover */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-[3.5px] bg-[#F5C542] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out origin-left pointer-events-none"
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
