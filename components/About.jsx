'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import WordReveal from '@/components/motion/WordReveal';
import SentenceReveal from '@/components/motion/SentenceReveal';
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
      className="scroll-mt-24 relative py-14 lg:py-18 overflow-hidden bg-[#0D2B3D] text-white flex items-center"
    >
      {/* Solid Dark Blue-Green Background (#0D2B3D) */}
      <div className="absolute inset-0 z-0 pointer-events-none select-none bg-[#0D2B3D]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-14">
        {/* Left Column: Clinic Description */}
        <div className="lg:w-1/2 order-1 lg:order-0">
          <div className="flex items-center gap-3 mb-4">
            <div className="grow border-t-2 border-[#dfb03e]/60" />
            <WordReveal
              text="Your Family Dental Clinic in Nerul, Navi Mumbai"
              as="h3"
              className="text-white md:text-3xl text-2xl font-bold uppercase text-center tracking-wide drop-shadow-sm font-serif"
              delay={0.1}
              staggerDelay={0.08}
              duration={0.65}
              yOffset={25}
              blur={true}
            />
            <div className="grow border-t-2 border-[#dfb03e]/60" />
          </div>

          {/* Sequential Sentence & Paragraph Reveal with Eased Flow */}
          <SentenceReveal
            delay={0.2}
            staggerDelay={0.16}
            duration={0.65}
            yOffset={20}
            className="mt-6 space-y-4 text-slate-200 font-normal text-justify text-base leading-relaxed"
          >
            <p>
              Ardent Smiles is a premier dental clinic in Nerul, Navi Mumbai, dedicated to delivering
              high-quality oral care in a friendly and relaxing environment. Under the leadership of{' '}
              <strong className="text-white font-bold underline decoration-[#dfb03e] decoration-2">
                Dr. Vivek Jaiswar
              </strong>
              , an experienced Oral &amp; Maxillofacial Surgeon, we offer a wide range of dental
              treatments including preventive, cosmetic, restorative, and surgical care.
            </p>

            <p>
              Our dental clinic in Nerul is equipped with modern dental equipment and a compassionate
              team that ensures every patient feels at ease. At Ardent Smiles, we believe in crafting
              smiles with passion, focusing on personalized care that meets your unique needs and
              goals. Our advanced treatments include Root Canal Treatment (RCT), Dental Implants for
              missing teeth, and Porcelain Veneers for complete smile makeovers.
            </p>

            <p>
              Whether you need a surgical procedure like wisdom tooth extraction or a routine dental
              check-up, our compassionate team ensures a stress-free experience using modern
              technology. We are the preferred choice for patients visiting from Vashi, Seawoods,
              Juinagar, and Belapur.
            </p>

            <p>
              If you are searching for a dental clinic near me or a dental clinic in Nerul that handles
              everything from extractions to aligners, your search ends here.
            </p>
          </SentenceReveal>
        </div>

        {/* Right Column: Boutique Arch Image Carousel */}
        <div className="lg:w-1/2 flex justify-center items-center order-0 lg:order-1 mb-8 lg:mb-0">
          <ScrollReveal delay={200} direction="up" distance={28} className="relative">
            {/* Boutique Arch Container: 4:5 aspect ratio, max-w-[420px], rounded-t-full rounded-b-3xl, 4px solid rgba(255,255,255,0.9) border, soft shadow */}
            <div className="group relative w-full max-w-[340px] sm:max-w-[380px] md:max-w-[420px] aspect-[4/5] rounded-t-full rounded-b-3xl border-4 border-white/90 shadow-[0_12px_30px_rgba(0,0,0,0.3)] overflow-hidden bg-[#07213d]">
              {/* Carousel Image Filling the Arch with object-fit: cover */}
              <img
                key={currentIndex}
                src={images[currentIndex]}
                alt={`Ardent Smiles Clinic Interior ${currentIndex + 1}`}
                className="w-full h-full object-cover transform-gpu transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] scale-100 group-hover:scale-105"
              />

              {/* Subtle Gradient Overlay for Control Legibility */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

              {/* Navigation Controls Positioned in Lower Straight Section to Avoid Arch Top Curve */}
              <button
                onClick={prevSlide}
                aria-label="Previous clinic image"
                className="absolute left-3.5 top-[60%] -translate-y-1/2 p-2.5 bg-[#073B78]/90 hover:bg-[#0c3577] text-white border border-white/40 rounded-full transition-all duration-200 focus:outline-none shadow-lg cursor-pointer transform hover:scale-110 active:scale-95 z-20"
              >
                <ChevronLeft className="w-5 h-5 text-white" />
              </button>

              <button
                onClick={nextSlide}
                aria-label="Next clinic image"
                className="absolute right-3.5 top-[60%] -translate-y-1/2 p-2.5 bg-[#073B78]/90 hover:bg-[#0c3577] text-white border border-white/40 rounded-full transition-all duration-200 focus:outline-none shadow-lg cursor-pointer transform hover:scale-110 active:scale-95 z-20"
              >
                <ChevronRight className="w-5 h-5 text-white" />
              </button>

              {/* Indicator Dots Positioned at the Bottom */}
              <div className="absolute bottom-4 left-0 right-0 flex justify-center items-center gap-1.5 z-20">
                {images.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentIndex(i)}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      currentIndex === i
                        ? 'w-6 bg-[#F5B900] shadow-[0_0_8px_rgba(245,185,0,0.6)]'
                        : 'w-2 bg-white/70 hover:bg-white'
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
