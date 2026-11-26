'use client';

/**
 * ContinuousImageStrip - Infinite horizontal image and card marquee.
 * Features extra-large prominent cards (~500px wide on desktop) with enhanced badges,
 * rich typography, pause-on-hover, and smooth 60fps GPU translate.
 */
export default function ContinuousImageStrip({
  items,
  speed = 40,
  reverse = false,
  className = '',
  edgeColor = '#091a32',
}) {
  // Clinic & smile transformation showcase items
  const defaultItems = [
    {
      img: '/img/clinic/clinic1.jpeg',
      title: 'Advanced Operatory',
      tag: 'Modern Clinic',
    },
    {
      img: '/img/Gallery/16.webp',
      title: 'Full Arch Restoration',
      tag: 'Dental Implants',
    },
    {
      img: '/img/clinic/about1.jpeg',
      title: 'Patient Lounge',
      tag: 'Comfort First',
    },
    {
      img: '/img/Gallery/17.webp',
      title: 'Porcelain Veneers',
      tag: 'Aesthetic Smile',
    },
    {
      img: '/img/clinic/clinic2.jpeg',
      title: 'Digital Diagnostics',
      tag: 'Precision Care',
    },
    {
      img: '/img/Gallery/15.webp',
      title: 'Smile Transformation',
      tag: 'Cosmetic Dentistry',
    },
    {
      img: '/img/clinic/about2.jpeg',
      title: 'Consultation Suite',
      tag: 'Personalised Plans',
    },
    {
      img: '/img/Gallery/18.webp',
      title: 'Teeth Alignment',
      tag: 'Clear Aligners',
    },
  ];

  const displayItems = items || defaultItems;

  return (
    <div
      className={`group relative w-full overflow-hidden py-8 select-none ${className}`}
      aria-label="Continuous dental gallery and facility showcase"
    >
      {/* Edge gradient masks for seamless fade into section background */}
      <div
        className="absolute left-0 top-0 bottom-0 w-16 sm:w-28 lg:w-40 z-10 pointer-events-none"
        style={{
          background: `linear-gradient(to right, ${edgeColor} 0%, ${edgeColor}e6 50%, transparent 100%)`,
        }}
      />
      <div
        className="absolute right-0 top-0 bottom-0 w-16 sm:w-28 lg:w-40 z-10 pointer-events-none"
        style={{
          background: `linear-gradient(to left, ${edgeColor} 0%, ${edgeColor}e6 50%, transparent 100%)`,
        }}
      />

      {/* Infinite Scrolling Track with Enlarged Cards */}
      <div
        className={`flex items-center gap-6 sm:gap-8 w-max transform-gpu will-change-transform ${
          reverse ? 'animate-marquee-reverse' : 'animate-marquee'
        } group-hover:[animation-play-state:paused]`}
        style={{
          animationDuration: `${speed}s`,
        }}
      >
        {/* Track 1: First set (Each card enlarged to ~500px on desktop) */}
        {displayItems.map((item, index) => (
          <div
            key={`strip-1-${index}`}
            className="w-[320px] sm:w-[390px] md:w-[450px] lg:w-[490px] xl:w-[520px] shrink-0 group/card relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 bg-slate-900 border-4 border-white/20 hover:border-[#dfb03e]"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden">
              <img
                src={item.img}
                alt={item.title}
                loading="lazy"
                className="w-full h-full object-cover transform-gpu transition-transform duration-700 ease-out group-hover/card:scale-108"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent opacity-85 group-hover/card:opacity-95 transition-opacity duration-300" />
              <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6 text-white">
                <span className="inline-block px-3.5 py-1 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider bg-[#dfb03e] text-[#041a33] border border-[#dfb03e]/40 mb-2 sm:mb-2.5 shadow-md">
                  {item.tag}
                </span>
                <h4 className="text-xl sm:text-2xl lg:text-3xl font-extrabold leading-snug drop-shadow-md text-white">
                  {item.title}
                </h4>
              </div>
            </div>
          </div>
        ))}

        {/* Track 2: Duplicate set for seamless continuous loop */}
        {displayItems.map((item, index) => (
          <div
            key={`strip-2-${index}`}
            className="w-[320px] sm:w-[390px] md:w-[450px] lg:w-[490px] xl:w-[520px] shrink-0 group/card relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 bg-slate-900 border-4 border-white/20 hover:border-[#dfb03e]"
            aria-hidden="true"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden">
              <img
                src={item.img}
                alt={item.title}
                loading="lazy"
                className="w-full h-full object-cover transform-gpu transition-transform duration-700 ease-out group-hover/card:scale-108"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent opacity-85 group-hover/card:opacity-95 transition-opacity duration-300" />
              <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6 text-white">
                <span className="inline-block px-3.5 py-1 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider bg-[#dfb03e] text-[#041a33] border border-[#dfb03e]/40 mb-2 sm:mb-2.5 shadow-md">
                  {item.tag}
                </span>
                <h4 className="text-xl sm:text-2xl lg:text-3xl font-extrabold leading-snug drop-shadow-md text-white">
                  {item.title}
                </h4>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}