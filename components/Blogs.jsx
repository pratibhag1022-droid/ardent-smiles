'use client';

import Link from 'next/link';
import { Calendar, Clock, ArrowRight } from 'lucide-react';
import WordReveal from '@/components/motion/WordReveal';
import ScrollReveal from '@/components/motion/ScrollReveal';

export default function Blogs() {
  const blogs = [
    {
      title: 'Warning Signs You Might Need a Root Canal ASAP (Urgent & Symptom-Based)',
      href: '/blogs/warning-signs-you-need-a-root-canal-asap',
      category: 'Root Canal Therapy',
      date: 'Feb 05, 2026',
      readTime: '20 min read',
      excerpt:
        'Severe throbbing pain, sensitivity to hot and cold, or swelling around your gums? Learn the early warning signals that mean your tooth nerve needs urgent attention.',
    },
    {
      title: 'What Is Tooth Extraction? Types, Procedure, and Recovery Guide',
      href: '/blogs/what-is-tooth-extraction-types-procedure-recovery',
      category: 'Oral Surgery',
      date: 'Feb 10, 2026',
      readTime: '12 min read',
      excerpt:
        'A comprehensive guide covering when tooth extraction is required, how simple vs surgical extractions differ, and best practices for painless, smooth healing.',
    },
    {
      title: 'Wisdom Tooth Pain? Signs You Need Wisdom Tooth Removal & Recovery Guide',
      href: '/blogs/wisdom-tooth-pain-removal-recovery-guide',
      category: 'Dental Health',
      date: 'Feb 15, 2026',
      readTime: '15 min read',
      excerpt:
        'Impacted wisdom teeth can cause jaw stiffness, swelling, and crowding. Discover what symptoms require removal and tips from oral surgeons for fast recovery.',
    },
  ];

  return (
    <section id="blogs" className="py-16 lg:py-20 relative overflow-hidden bg-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <WordReveal
            text="Clinical Data & Dental Advice"
            as="h3"
            className="text-2xl md:text-4xl font-semibold uppercase text-center mb-2 text-[#154367]"
            delay={100}
            staggerDelay={50}
          />
          <ScrollReveal delay={250} direction="up" distance={16}>
            <h2 className="text-lg md:text-xl font-bold text-center text-[#154367] leading-snug">
              Trusted information and expert knowledge on modern dental treatments
            </h2>
          </ScrollReveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.map((b, index) => (
            <ScrollReveal
              key={b.title}
              delay={index * 110}
              direction="up"
              distance={24}
              className="h-full"
            >
              <div className="h-full bg-white rounded-2xl shadow-lg border border-slate-200/80 p-8 flex flex-col justify-between hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-500">
                <div>
                  <span className="inline-block bg-[#154367] text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
                    {b.category}
                  </span>
                  <h4 className="text-xl font-bold text-[#154367] mb-3 leading-snug hover:text-yellow-600 transition-colors">
                    <Link href={b.href}>{b.title}</Link>
                  </h4>
                  <p className="text-slate-600 text-sm leading-relaxed mb-6">{b.excerpt}</p>
                </div>

                <div>
                  <div className="flex items-center gap-4 text-xs text-slate-500 mb-4 border-t border-slate-100 pt-4">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-yellow-500" />
                      {b.date}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-yellow-500" />
                      {b.readTime}
                    </span>
                  </div>

                  <Link
                    href={b.href}
                    className="inline-flex items-center gap-2 text-[#154367] font-bold text-sm hover:text-yellow-600 transition-colors group"
                  >
                    <span>Read Full Clinical Article</span>
                    <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
