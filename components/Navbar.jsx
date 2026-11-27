'use client';

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { Menu, X, Calendar } from 'lucide-react';

export default function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isSolid = isScrolled || pathname !== '/';

  const navLinks = [
    { name: 'Home', href: '/#hero', isActive: true },
    { name: 'About', href: '/#about' },
    { name: 'Dentist', href: '/#dentist' },
    { name: 'Gallery', href: '/#gallery' },
    { name: 'Testimonials', href: '/#testimonials' },
    { name: 'FAQs', href: '/#faqs' },
    { name: 'Blogs', href: '/blogs' },
    { name: 'Contact', href: '/#contact' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          isSolid
            ? 'bg-[#03132b]/95 backdrop-blur-md shadow-lg py-2.5 sm:py-3 border-b border-white/10'
            : 'bg-transparent py-4 sm:py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Left: Original ARDENT SMILES Logo matching Reference Image 1 */}
          <Link
            href="/"
            className="flex items-center select-none group cursor-pointer focus:outline-none py-0.5"
            aria-label="ARDENT SMILES - Crafting Smiles with Passion"
          >
            <img
              src="/img/ardent-smiles-logo.png"
              alt="ARDENT SMILES - Crafting Smiles with Passion"
              className="h-9 sm:h-10 md:h-11 lg:h-12 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.02]"
              loading="eager"
            />
          </Link>

          {/* Center: Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-5 xl:space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`relative text-sm xl:text-[15px] font-medium transition-colors duration-200 py-1 whitespace-nowrap ${
                  link.isActive
                    ? 'text-white font-semibold'
                    : 'text-slate-200 hover:text-white'
                }`}
              >
                {link.name}
                {/* Yellow Underline for Active item */}
                {link.isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#f5a623] rounded-full" />
                )}
              </Link>
            ))}
          </nav>

          {/* Right: Rounded Book Appointment Pill Button with Thin Yellow Border */}
          <div className="hidden sm:flex items-center gap-3">
            <Link
              href="#contact"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full font-medium text-xs xl:text-sm text-white bg-[#07224f]/70 hover:bg-[#0c3577]/90 border border-[#f5a623]/80 hover:border-[#f5a623] shadow-md shadow-blue-950/30 hover:shadow-[0_0_15px_rgba(245,166,35,0.3)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 min-h-[42px] shrink-0 whitespace-nowrap group"
            >
              <Calendar className="w-3.5 h-3.5 text-amber-300" />
              <span>Book Appointment</span>
            </Link>

            {/* Mobile/Tablet Menu Button for sm..lg */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-white hover:text-amber-400 focus:outline-none cursor-pointer rounded-lg hover:bg-white/10 transition min-h-[42px] min-w-[42px] flex items-center justify-center"
              aria-label="Toggle navigation"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu Button for xs screens */}
          <div className="sm:hidden flex items-center gap-2">
            <Link
              href="#contact"
              className="inline-flex items-center justify-center px-3.5 py-1.5 rounded-full font-medium text-xs text-white bg-[#07224f]/80 border border-[#f5a623]/80 min-h-[36px] whitespace-nowrap"
            >
              Book
            </Link>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-white hover:text-amber-400 focus:outline-none cursor-pointer rounded-lg hover:bg-white/10 transition min-h-[40px] min-w-[40px] flex items-center justify-center"
              aria-label="Toggle navigation"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#03132b]/98 backdrop-blur-xl border-t border-white/10 px-6 py-6 shadow-2xl space-y-3.5 text-white animate-in slide-in-from-top duration-300">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block text-base font-semibold hover:translate-x-1 transition py-1 ${
                  link.isActive ? 'text-[#f5a623]' : 'text-slate-200 hover:text-white'
                }`}
              >
                {link.name}
              </Link>
            ))}

            <div className="pt-3 border-t border-white/10">
              <Link
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full font-semibold text-sm text-white bg-[#07224f] hover:bg-[#0c3577] border border-[#f5a623] shadow-lg transition min-h-[44px]"
              >
                <Calendar className="w-4 h-4 text-amber-300" />
                <span>Book Appointment</span>
              </Link>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
