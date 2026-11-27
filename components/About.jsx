'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import WordReveal from '@/components/motion/WordReveal';
import ScrollReveal from '@/components/motion/ScrollReveal';

export default function About() {
  const images = [
    '/img/clinic/about1.jpeg',
    '/img/clinic/about2.jpeg',
    '/img/clinic/clinic1.jpeg',
    '/img/clinic/clinic2.jpeg',
    '/img/clinic/clinic3.jpeg',
    '/img/clinic/clinic4.jpeg',
    '/img/clinic/clinic5.jpeg',
    '/img/clinic/clinic6.jpeg',
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      id="about"
      className="scroll-mt-24 relative py-16 lg:py-20 overflow-hidden bg-[#0d1c3b] text-white flex items-center"
    >
      {/* Dental Clinic Smile Background */}
      <div className="absolute inset-0 z-0 pointer-events-none select-none">
        <img
          src="/images/about-contact-dental-bg.jpg"
          alt="Ardent Smiles Dental Care Background"
          className="w-full h-full object-cover object-center pointer-events-none select-none"
        />
        {/* Responsive directional overlay: deepens contrast on the left for text while keeping the dental tooth logo bright on the right */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#04162e]/85 via-[#04162e]/45 to-transparent pointer-events-none hidden lg:block" />
        {/* Mobile / Tablet overlay for crisp readability when stacked */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#04162e]/80 via-[#04162e]/75 to-[#04162e]/90 lg:hidden pointer-events-none" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-12">
        {/* Left Column: Clinic Description */}
        <div className="lg:w-1/2 order-1 lg:order-0">
        <div className="flex items-center gap-3 mb-4">
          <div className="grow border-t-2 border-[#dfb03e]/40" />
          <WordReveal
            text="Your Family Dental Clinic in Nerul, Navi Mumbai"
            as="h3"
            className="text-white md:text-3xl text-2xl font-bold uppercase text-center tracking-wide drop-shadow-md"
            delay={100}
            staggerDelay={45}
          />
          <div className="grow border-t-2 border-[#dfb03e]/40" />
        </div>

        {/* Staggered Sentence and Block Scroll Reveals */}
        <div className="mt-6 space-y-4 text-slate-100 font-normal text-justify text-base leading-relaxed drop-shadow-sm">
          <ScrollReveal delay={150} direction="up" distance={20}>
            <p>
              Ardent Smiles is a premier dental clinic in Nerul, Navi Mumbai, dedicated to delivering
              high-quality oral care in a friendly and relaxing environment. Under the leadership of{' '}
              <strong className="text-[#dfb03e] font-extrabold underline decoration-[#dfb03e]/50">
                Dr. Vivek Jaiswar
              </strong>
              , an experienced Oral &amp; Maxillofacial Surgeon, we offer a wide range of dental
              treatments including preventive, cosmetic, restorative, and surgical care.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={250} direction="up" distance={20}>
            <p>
              Our dental clinic in Nerul is equipped with modern dental equipment and a compassionate
              team that ensures every patient feels at ease. At Ardent Smiles, we believe in crafting
              smiles with passion, focusing on personalized care that meets your unique needs and
              goals. Our advanced treatments include Root Canal Treatment (RCT), Dental Implants for
              missing teeth, and Porcelain Veneers for complete smile makeovers.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={350} direction="up" distance={20}>
            <p>
              Whether you need a surgical procedure like wisdom tooth extraction or a routine dental
              check-up, our compassionate team ensures a stress-free experience using modern
              technology. We are the preferred choice for patients visiting from Vashi, Seawoods,
              Juinagar, and Belapur.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={450} direction="up" distance={20}>
            <p>
              If you are searching for a dental clinic near me or a dental clinic in Nerul that handles
              everything from extractions to aligners, your search ends here.
            </p>
          </ScrollReveal>
        </div>
      </div>

        {/* Right Column: Photo Slider with Gold Border & Controls */}
        <div className="lg:w-1/2 flex justify-center items-center order-0 lg:order-1 mb-8 lg:mb-0">
          <ScrollReveal delay={200} direction="up" distance={28} className="relative">
            <div className="group relative w-80 h-[420px] md:h-[500px] md:w-[380px] border-4 border-[#dfb03e] ring-4 ring-[#dfb03e]/20 shadow-[0_15px_50px_rgba(0,0,0,0.45)] rounded-2xl overflow-hidden bg-black/20">
              <img
                key={currentIndex}
                src={images[currentIndex]}
                alt={`Clinic interior ${currentIndex + 1}`}
                className="w-full h-full object-cover transform-gpu transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] scale-100 group-hover:scale-105"
              />

              {/* Subtle Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

              {/* Navigation Controls in Dark Navy & Gold */}
              <button
                onClick={prevSlide}
                aria-label="Previous clinic image"
                className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 bg-[#091a32]/90 hover:bg-[#122e58] text-[#dfb03e] border border-[#dfb03e]/40 rounded-full transition-all duration-300 focus:outline-none shadow-lg cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={nextSlide}
                aria-label="Next clinic image"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 bg-[#091a32]/90 hover:bg-[#122e58] text-[#dfb03e] border border-[#dfb03e]/40 rounded-full transition-all duration-300 focus:outline-none shadow-lg cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              {/* Indicator Dots in Gold and White */}
              <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-1.5">
                {images.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentIndex(i)}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      currentIndex === i ? 'w-6 bg-[#dfb03e]' : 'w-2 bg-white/70 hover:bg-white'
                    }`}
                    aria-label={`Slide ${i + 1}`}
                  />
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}