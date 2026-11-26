'use client';

import { Phone, ArrowUp, MessageCircle, Clock, MapPin, Mail } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <footer className="bg-[#0c283e] text-white pt-14 pb-8 border-t border-yellow-500/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Centered Logo */}
          <div className="flex justify-center mb-10">
            <img
              src="/img/logo1.png"
              alt="Ardent Smiles Dental Care"
              className="h-16 md:h-20 w-auto object-contain"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12 text-sm">
            {/* Column 1: About Blurb */}
            <div>
              <h3 className="text-yellow-400 font-bold text-base mb-3 tracking-wider uppercase">
                Ardent Smiles
              </h3>
              <p className="text-slate-300 leading-relaxed text-xs">
                A premier multi-speciality dental clinic in Nerul, Navi Mumbai. Dedicated to
                crafting healthy, confident smiles using gentle care, modern technology, and surgical
                precision. Preferred choice for patients from Nerul, Seawoods, Belapur, and Vashi.
              </p>
            </div>

            {/* Column 2: Social Links (Official Logos Only) */}
            <div>
              <h3 className="text-yellow-400 font-bold text-base mb-3 tracking-wider uppercase">
                Connect With Us
              </h3>
              <div className="flex flex-wrap items-center gap-2 pt-1">
                {/* Instagram */}
                <a
                  href="https://www.instagram.com/ardentsmiles/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow Ardent Smiles on Instagram"
                  className="w-8 h-8 sm:w-8.5 sm:h-8.5 rounded-full bg-white/10 hover:bg-gradient-to-tr hover:from-amber-500 hover:to-pink-500 border border-white/20 hover:border-yellow-400 text-slate-200 hover:text-white flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg active:scale-95 group"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                  <span className="sr-only">Instagram</span>
                </a>

                {/* Facebook */}
                <a
                  href="https://www.facebook.com/ardentsmiles/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow Ardent Smiles on Facebook"
                  className="w-8 h-8 sm:w-8.5 sm:h-8.5 rounded-full bg-white/10 hover:bg-[#1877F2] border border-white/20 hover:border-yellow-400 text-slate-200 hover:text-white flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg active:scale-95 group"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M9 8H6v4h3v12h5V12h3.642L18 8h-4V6.333C14 5.374 14.5 5 15.667 5H18V0h-3.808C10.595 0 9 1.583 9 4.615V8z" />
                  </svg>
                  <span className="sr-only">Facebook</span>
                </a>

                {/* YouTube */}
                <a
                  href="https://www.youtube.com/@vjardentsmiles"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Subscribe to Ardent Smiles on YouTube"
                  className="w-8 h-8 sm:w-8.5 sm:h-8.5 rounded-full bg-white/10 hover:bg-[#FF0000] border border-white/20 hover:border-yellow-400 text-slate-200 hover:text-white flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg active:scale-95 group"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                  <span className="sr-only">YouTube</span>
                </a>

                {/* LinkedIn */}
                <a
                  href="https://www.linkedin.com/in/ardent-smiles-nerul/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Connect with Ardent Smiles on LinkedIn"
                  className="w-8 h-8 sm:w-8.5 sm:h-8.5 rounded-full bg-white/10 hover:bg-[#0A66C2] border border-white/20 hover:border-yellow-400 text-slate-200 hover:text-white flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg active:scale-95 group"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                  </svg>
                  <span className="sr-only">LinkedIn</span>
                </a>

                {/* Linktree */}
                <a
                  href="https://linktr.ee/ardentsmiles"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit Ardent Smiles on Linktree"
                  className="w-8 h-8 sm:w-8.5 sm:h-8.5 rounded-full bg-white/10 hover:bg-[#43E660] hover:text-black border border-white/20 hover:border-yellow-400 text-slate-200 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg active:scale-95 group"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="m13.736 5.853 4.005-4.117 2.325 2.38-4.2 4.005h5.908v3.305h-5.937l4.229 4.108-2.325 2.38-4.005-4.117v7.976H9.985v-7.976l-4.005 4.117-2.325-2.38 4.2-4.005H1.947V8.121h5.937L3.655 4.013l2.325-2.38 4.005 4.117V0h3.751v5.853z" />
                  </svg>
                  <span className="sr-only">Linktree</span>
                </a>

                {/* ClinicSpot */}
                <a
                  href="https://www.clinicspots.com/clinic/ardent-smiles"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="View Ardent Smiles on ClinicSpots"
                  className="w-8 h-8 sm:w-8.5 sm:h-8.5 rounded-full bg-white/10 hover:bg-[#00A86B] border border-white/20 hover:border-yellow-400 text-slate-200 hover:text-white flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg active:scale-95 group"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5zm-1-6h2v2h-2v-2zm0 3h2v2h-2v-2z" />
                  </svg>
                  <span className="sr-only">ClinicSpot</span>
                </a>
              </div>
            </div>

            {/* Column 3: Open Hours & Contact */}
            <div>
              <h3 className="text-yellow-400 font-bold text-base mb-3 tracking-wider uppercase">
                Open Hours
              </h3>
              <div className="space-y-2 text-xs text-slate-300 mb-4">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-yellow-400 shrink-0" />
                  <span>Mon to Sat: 10:00 AM – 08:00 PM</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-yellow-400 shrink-0" />
                  <span>Sunday: 10:00 AM – 02:00 PM</span>
                </div>
              </div>

              <h4 className="text-yellow-400 font-bold text-xs uppercase mb-1">Direct Contact</h4>
              <p className="text-xs text-slate-300">
                Phone:{' '}
                <a href="tel:+918097592505" className="hover:text-yellow-400 underline">
                  +91 80975 92505
                </a>
              </p>
              <p className="text-xs text-slate-300">
                Email:{' '}
                <a
                  href="mailto:ardentsmiles2025@gmail.com"
                  className="hover:text-yellow-400 underline"
                >
                  ardentsmiles2025@gmail.com
                </a>
              </p>
            </div>

            {/* Column 4: Address */}
            <div>
              <h3 className="text-yellow-400 font-bold text-base mb-3 tracking-wider uppercase">
                Clinic Address
              </h3>
              <div className="flex items-start gap-2 text-xs text-slate-300 leading-relaxed">
                <MapPin className="w-5 h-5 text-yellow-400 shrink-0 mt-0.5" />
                <span>
                  Shop No. 02, Gr. Floor, Shivalik Apartment, Plot No. 220-221, Sector 6, Nerul,
                  Navi Mumbai, Maharashtra 400706
                </span>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-white/10 text-center text-xs text-slate-400">
            <p>© 2026 Ardent Smiles All Rights Reserved.</p>
          </div>
        </div>
      </footer>

      {/* Floating Action Buttons */}
      <div className="hidden md:flex fixed bottom-6 left-6 flex-col space-y-3 z-50">
        <a
          href="tel:+918097592505"
          aria-label="Call Doctor"
          className="bg-green-500 text-white p-3.5 rounded-full shadow-2xl hover:bg-green-600 hover:scale-110 transition-all border border-white/30"
        >
          <Phone className="w-5 h-5" />
        </a>
        <a
          href="https://wa.me/918097592505"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="bg-green-600 text-white p-3.5 rounded-full shadow-2xl hover:bg-green-700 hover:scale-110 transition-all border border-white/30"
        >
          <MessageCircle className="w-5 h-5" />
        </a>
      </div>

      <button
        onClick={scrollToTop}
        aria-label="Scroll to top"
        className="fixed md:bottom-6 md:right-6 bottom-20 right-4 bg-[#0C283E] text-yellow-400 p-3 rounded-full shadow-2xl hover:bg-yellow-400 hover:text-[#0C283E] transition-all border border-yellow-400/40 z-50 cursor-pointer"
      >
        <ArrowUp className="w-5 h-5" />
      </button>
    </>
  );
}
