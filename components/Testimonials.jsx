'use client';

import { useState, useRef, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import ScrollReveal from '@/components/motion/ScrollReveal';

import 'swiper/css';
import 'swiper/css/navigation';

const reviewsData = [
  {
    id: 1,
    name: 'Appy Chauhan',
    date: '5 days ago',
    stars: 5,
    avatarUrl:
      'https://phosphor.utils.elfsightcdn.com/?url=https%3A%2F%2Flh3.googleusercontent.com%2Fa%2FACg8ocI-FoVxjirseHSshVGU0-7dmaYGKqJqCGeb45Yoww8KXq-fuw%3Ds64-c-rp-mo-br100',
    text: 'I had a very good experience with Dr. Vivek Jaiswar. He patiently listened to all my concerns and answered every question I had regarding my issue in a clear and professional manner. He explained everything thoroughly, which helped me understand my condition better and feel reassured. Overall, I am very satisfied with the consultation and would definitely appreciate his approachable and professional attitude. Highly recommended.',
  },
  {
    id: 2,
    name: 'Nidhi Ram',
    date: '6 days ago',
    stars: 5,
    avatarUrl:
      'https://phosphor.utils.elfsightcdn.com/?url=https%3A%2F%2Flh3.googleusercontent.com%2Fa%2FACg8ocLvWS2CP8K9jZY8P8zxuJQBQiJJnpRSsVxMwYKNq8U6PYsZMg%3Ds64-c-rp-mo-br100',
    text: 'I had a really great experience at Ardent Smiles. The clinic was very clean and hygienic, and everything was well taken care of. Dr. Vivek was extremely kind and reassuring. I was quite nervous initially, but he made me feel at ease and handled everything with so much patience and care. You can really tell he knows his work and is genuinely caring towards his patients. The hospitality was great too, which made the whole experience even better. Overall a very comfortable and pleasant experience. Definately recommended!',
  },
  {
    id: 3,
    name: 'lucky sharma',
    date: '9 days ago',
    stars: 5,
    avatarUrl:
      'https://phosphor.utils.elfsightcdn.com/?url=https%3A%2F%2Flh3.googleusercontent.com%2Fa-%2FALV-UjWIf1kCH5hY1ELTsjH726TmmXPAzd0PhXGCbLY2a_8MLcbWcZg%3Ds64-c-rp-mo-br100',
    text: 'Excellent experience! The doctor is highly skilled, professional, and very kind. The entire procedure was handled with great care and precision. I felt comfortable and well taken care of throughout. Truly one of the best doctors. Highly recommended!',
  },
  {
    id: 4,
    name: 'mihir prasad',
    date: '14 days ago',
    stars: 5,
    avatarUrl:
      'https://phosphor.utils.elfsightcdn.com/?url=https%3A%2F%2Flh3.googleusercontent.com%2Fa-%2FALV-UjUhRvDZYJ74FePc_7_vxzEqMNrN1pgdPJluJInR31h-EOFncdrqjw%3Ds64-c-rp-mo-ba12-br100',
    text: 'I am truly grateful for the wonderful care I received at Ardent Smiles during my recent dental checkup and cleaning. Both Dr. Roshni Prasad and Dr. Vivek Jaiswar Sir were exceptionally kind, patient, and gentle throughout my visit. Along with a very comfortable cleaning, they thoughtfully shared helpful dietary guidance to protect my teeth from acid erosion and gently explained why preventive wisdom tooth removal could help me avoid future discomfort. I felt genuinely cared for and never rushed. The clinic is spotless, calm, and welcoming. Thank you so much to Dr. Roshni, Dr. Vivek, and the entire team. I wholeheartedly recommend them to anyone looking for compassionate dental care in Navi Mumbai.',
  },
  {
    id: 5,
    name: 'Reshma Kadam',
    date: '17 days ago',
    stars: 5,
    avatarUrl:
      'https://phosphor.utils.elfsightcdn.com/?url=https%3A%2F%2Flh3.googleusercontent.com%2Fa-%2FALV-UjVIP6XHm0SDmV7_6HujqQUHLrliS3OSi4ccwwSjdbh0oHoUu8eF%3Ds64-c-rp-mo-br100',
    text: 'Very nice treatment at Ardent Smiles. Dr. Vivek was extremely kind, understanding, and made sure I had a completely pain-free dental visit. Highly satisfied with the results!',
  },
  {
    id: 6,
    name: 'Jay Kharat',
    date: '23 days ago',
    stars: 5,
    avatarUrl:
      'https://phosphor.utils.elfsightcdn.com/?url=https%3A%2F%2Flh3.googleusercontent.com%2Fa%2FACg8ocJU12bsffu0y3n8W6yBb6YbE2vBSaQOH6AZPcQCxjNoyL4fiQ%3Ds64-c-rp-mo-br100',
    text: 'Doctor Vivek Jaiswar helped me with my deep dental cleaning. He carried out the cleaning process very carefully and professionally. First he explained why this happened to me and what is the solution to the problem. After the procedure, he followed up and asked me personally on WhatsApp about how my pain sensitivity is, and is the gums healing. He is a very friendly doctor. I would recommend to visit his clinic once. The prices are also reasonable. I am satisfied with the results.',
  },
  {
    id: 7,
    name: 'Anant Pawar',
    date: '28 days ago',
    stars: 5,
    avatarUrl:
      'https://phosphor.utils.elfsightcdn.com/?url=https%3A%2F%2Flh3.googleusercontent.com%2Fa%2FACg8ocKiMe4fdgix2J4Ca04dyJWiqOR4uHMGiuP0wK2J3bHh72uqD-3H%3Ds64-c-rp-mo-br100',
    text: 'Best treatment given by Qualified Doctor. We are satisfied with their Implant procedure. Very gentle and modern equipment used throughout.',
  },
  {
    id: 8,
    name: 'Kalpesh Jain',
    date: '1 month ago',
    stars: 5,
    avatarUrl:
      'https://phosphor.utils.elfsightcdn.com/?url=https%3A%2F%2Flh3.googleusercontent.com%2Fa%2FACg8ocL56K-3Xd6FuW277ww5xdvjH2-4upKK9gEhs003jNaV_-JK1Q%3Ds64-c-rp-mo-ba12-br100',
    text: 'Dr. Vivek is a highly skilled dentist with excellent surgical skills and a very steady, precise hand. His professionalism and expertise are truly commendable. The clinic is also very neat, clean, and well-maintained, with excellent hygiene standards. I would highly recommend Dr. Vivek to anyone looking for an experienced, skilled, and trustworthy dentist. Truly an excellent doctor!',
  },
  {
    id: 9,
    name: 'Amrita Prakash',
    date: '1 month ago',
    stars: 5,
    avatarUrl:
      'https://phosphor.utils.elfsightcdn.com/?url=https%3A%2F%2Flh3.googleusercontent.com%2Fa-%2FALV-UjVQ8QLK_mh-W8avdVx5oeWe5tzw8xFjWDTHyYKhHFZwm-EJVRQkzw%3Ds64-c-rp-mo-ba12-br100',
    text: 'I visited the clinic because of severe discomfort in my teeth. I always hated going to the dentist and usually feel very anxious. Dr. Vivek and his team here completely changed that and made the whole process completely painless. Truly the best dental experience I have ever had... Highly recommend.',
  },
  {
    id: 10,
    name: 'Yashashree Warang',
    date: '1 month ago',
    stars: 5,
    avatarUrl:
      'https://phosphor.utils.elfsightcdn.com/?url=https%3A%2F%2Flh3.googleusercontent.com%2Fa%2FACg8ocKKGcDvsdYfSfgLQ8yilVv7c0v7_pJukcGYn2jI0iN8J05Vbg%3Ds64-c-rp-mo-br100',
    text: 'We had an excellent experience with Dr Vivek. My husband suffering severe pain with wisdom teeth so dr advice as to extract the wisdom teeth. We decided to do extraction it was a surgical extraction and Dr Vivek had done the surgical extraction very smoothly and carefully thank you so much Dr Vivek for the wonderful care and excellent results!!',
  },
  {
    id: 11,
    name: 'Kaushal Kamble',
    date: '1 month ago',
    stars: 5,
    avatarUrl:
      'https://phosphor.utils.elfsightcdn.com/?url=https%3A%2F%2Flh3.googleusercontent.com%2Fa%2FACg8ocI7upfZf51IkbLHA5BFxW9wANgupPrkwcAixhaidfoSPQ-tmx3q%3Ds64-c-rp-mo-br100',
    text: 'Such a brilliant surgeon. Got both upper and lower wisdom teeth removed in one go. Dr. Vivek was quick, precise and super chill throughout. Really smart, soft spoken and clearly knows his stuff. Smooth experience, 10/10.',
  },
  {
    id: 12,
    name: 'neeraj v',
    date: '1 month ago',
    stars: 5,
    avatarUrl:
      'https://phosphor.utils.elfsightcdn.com/?url=https%3A%2F%2Flh3.googleusercontent.com%2Fa-%2FALV-UjWQ_yH4kvmuFu2PZCOqVmrVngPrJWwg402PU4wSKSiynBsbYa0L%3Ds64-c-rp-mo-br100',
    text: 'I’ve known him since our school days, and he was always a scholar. Seeing him today as an excellent doctor is genuinely heartwarming. My tooth extraction was completely painless, and the filling was done really well. I was impressed by the new technology, especially the intraoral scanner. Highly recommended!',
  },
];

export default function Testimonials() {
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const [swiperInstance, setSwiperInstance] = useState(null);
  const [expandedId, setExpandedId] = useState(null);

  useEffect(() => {
    if (
      swiperInstance &&
      prevRef.current &&
      nextRef.current &&
      swiperInstance.params.navigation &&
      typeof swiperInstance.params.navigation !== 'boolean'
    ) {
      swiperInstance.params.navigation.prevEl = prevRef.current;
      swiperInstance.params.navigation.nextEl = nextRef.current;
      swiperInstance.navigation.destroy();
      swiperInstance.navigation.init();
      swiperInstance.navigation.update();
    }
  }, [swiperInstance]);

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section
      id="testimonials"
      className="scroll-mt-24 relative py-12 lg:py-14 bg-gradient-to-b from-white via-sky-50/25 to-slate-50 text-[#041a33] overflow-hidden flex items-center"
    >
      {/* Ambient background glows */}
      <div className="absolute -top-24 -right-24 w-80 h-80 bg-cyan-100/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-amber-100/35 rounded-full blur-3xl pointer-events-none" />

      {/* Main Standardized Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        {/* ========================================================== */}
        {/* A. SECTION HEADING (Streamlined)                           */}
        {/* ========================================================== */}
        <div className="text-center max-w-3xl mx-auto mb-5 sm:mb-6">
          <ScrollReveal delay={100} direction="up" distance={14}>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200/60 text-[#041a33] text-[11px] font-bold uppercase tracking-wider mb-2 shadow-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-[#dfb03e]" />
              <span>WHAT OUR PATIENTS SAY</span>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={180} direction="up" distance={16}>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#041a33] tracking-tight leading-tight">
              <span>Real Smiles, </span>
              <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-[#dfb03e] via-[#f5cb5b] to-[#c99723]">
                Real Experiences
                {/* Subtle Curved Accent Line */}
                <svg
                  className="absolute -bottom-1 left-0 w-full h-1.5 text-[#dfb03e]"
                  viewBox="0 0 160 10"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M 2 3 Q 80 9 158 3"
                    stroke="#dfb03e"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={250} direction="up" distance={14}>
            <p className="mt-1.5 text-slate-600 text-xs sm:text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
              Discover what our patients say about their experience at Ardent Smiles.
            </p>
          </ScrollReveal>
        </div>

        {/* ========================================================== */}
        {/* B. GOOGLE RATING SUMMARY BANNER (Compact & Sleek)         */}
        {/* ========================================================== */}
        <ScrollReveal delay={300} direction="up" distance={16} className="w-full mb-5 sm:mb-6">
          <div className="w-full bg-white rounded-xl sm:rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-md transition-all duration-300 px-4 py-3 sm:px-6 sm:py-3.5 flex flex-col md:flex-row items-center justify-between gap-3 sm:gap-4">
            {/* Left Info: Google Icon, "Excellent on Google", Stars & Count */}
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 sm:gap-4 text-center md:text-left">
              {/* Official Google G Logo */}
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-center shadow-xs shrink-0">
                <svg className="w-5 h-5 sm:w-5.5 sm:h-5.5" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.8-2.4 3.66v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.15z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.33 24 12 24z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 10.04 0 12s.45 3.82 1.25 5.42l4.03-3.15z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"
                  />
                </svg>
              </div>

              <div>
                <div className="flex items-center justify-center md:justify-start gap-1.5">
                  <span className="text-[#041a33] font-bold text-sm sm:text-base">
                    Excellent on Google
                  </span>
                </div>
                <div className="flex items-center justify-center md:justify-start gap-2 mt-0.5">
                  <span className="font-extrabold text-slate-900 text-base sm:text-lg">5.0</span>
                  <div className="flex text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="text-xs text-slate-500 font-medium">
                    (Based on 125 reviews)
                  </span>
                </div>
              </div>
            </div>

            {/* Right: "Review us on Google" Button */}
            <div className="shrink-0">
              <a
                href="https://search.google.com/local/writereview?placeid=ChIJxyG-AUzD5zsRmRunp04b09A"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 sm:px-5 sm:py-2.5 rounded-full font-bold text-xs sm:text-sm text-white bg-[#1a73e8] hover:bg-[#1557b0] shadow-xs hover:shadow-sm hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 min-h-[38px]"
              >
                <span>Review us on Google</span>
                <span className="text-sm leading-none">↗</span>
              </a>
            </div>
          </div>
        </ScrollReveal>

        {/* ========================================================== */}
        {/* C. GOOGLE REVIEW CARDS (4 in one row, Streamlined Height)  */}
        {/* ========================================================== */}
        <div className="relative">
          {/* Navigation Arrows positioned on edges */}
          <button
            ref={prevRef}
            aria-label="Previous reviews"
            className="absolute -left-3 sm:-left-5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white hover:bg-slate-50 text-[#041a33] border border-slate-200 shadow-md flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-95 cursor-pointer focus:outline-none"
          >
            <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5 text-[#041a33]" />
          </button>

          <button
            ref={nextRef}
            aria-label="Next reviews"
            className="absolute -right-3 sm:-right-5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white hover:bg-slate-50 text-[#041a33] border border-slate-200 shadow-md flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-95 cursor-pointer focus:outline-none"
          >
            <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 text-[#041a33]" />
          </button>

          <Swiper
            modules={[Navigation]}
            onSwiper={setSwiperInstance}
            spaceBetween={18}
            breakpoints={{
              0: { slidesPerView: 1 },
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 4 },
            }}
            className="w-full py-1 px-1"
          >
            {reviewsData.map((review) => {
              const isLong = review.text.length > 115;
              const isExpanded = expandedId === review.id;
              const displayText =
                isLong && !isExpanded ? review.text.slice(0, 110) + '...' : review.text;

              return (
                <SwiperSlide key={review.id} className="h-auto">
                  <div className="bg-white rounded-xl sm:rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-md transition-all duration-300 p-4 sm:p-5 flex flex-col justify-between h-[255px] sm:h-[270px] text-left">
                    <div>
                      {/* Reviewer Header */}
                      <div className="flex items-center justify-between gap-2.5 mb-2.5">
                        <div className="flex items-center gap-2.5">
                          {/* Avatar */}
                          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full overflow-hidden bg-slate-100 border border-slate-200 shrink-0">
                            <img
                              src={review.avatarUrl}
                              alt={review.name}
                              className="w-full h-full object-cover"
                              onError={(e) => {
                                e.currentTarget.style.display = 'none';
                              }}
                            />
                          </div>

                          <div>
                            <div className="flex items-center gap-1">
                              <span className="font-bold text-slate-900 text-xs sm:text-sm leading-tight">
                                {review.name}
                              </span>
                              {/* Google Verified Checkmark Badge */}
                              <svg
                                className="w-3.5 h-3.5 text-[#1a73e8] shrink-0"
                                viewBox="0 0 24 24"
                                fill="currentColor"
                                aria-label="Verified reviewer"
                              >
                                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                              </svg>
                            </div>
                            <span className="text-[10px] text-slate-400">{review.date}</span>
                          </div>
                        </div>

                        {/* Google Icon Badge */}
                        <div className="w-4 h-4 shrink-0 opacity-80">
                          <svg viewBox="0 0 24 24" className="w-full h-full">
                            <path
                              fill="#4285F4"
                              d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.8-2.4 3.66v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.15z"
                            />
                            <path
                              fill="#34A853"
                              d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.33 24 12 24z"
                            />
                            <path
                              fill="#FBBC05"
                              d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 10.04 0 12s.45 3.82 1.25 5.42l4.03-3.15z"
                            />
                            <path
                              fill="#EA4335"
                              d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"
                            />
                          </svg>
                        </div>
                      </div>

                      {/* Stars */}
                      <div className="flex text-amber-400 gap-0.5 mb-2">
                        {[...Array(review.stars)].map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        ))}
                      </div>

                      {/* Review Text */}
                      <p className="text-slate-600 text-xs leading-relaxed overflow-y-auto max-h-[105px] pr-1">
                        {displayText}
                      </p>
                    </div>

                    {/* "Read more" link */}
                    {isLong && (
                      <button
                        onClick={() => toggleExpand(review.id)}
                        className="text-[11px] font-bold text-[#1a73e8] hover:underline cursor-pointer pt-1 mt-auto text-left self-start"
                      >
                        {isExpanded ? 'Show less' : 'Read more'}
                      </button>
                    )}
                  </div>
                </SwiperSlide>
              );
            })}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
