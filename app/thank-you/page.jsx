'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import {
  CheckCircle2,
  Calendar,
  Clock,
  Phone,
  MessageCircle,
  MapPin,
  Home,
  ShieldCheck,
  Star,
  ArrowRight,
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

function ThankYouContent() {
  const searchParams = useSearchParams();
  const name = searchParams.get('name') || '';
  const service = searchParams.get('service') || 'General Dental Consultation';
  const date = searchParams.get('date') || '';
  const time = searchParams.get('time') || 'Morning';
  const phone = searchParams.get('phone') || '';

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 sm:py-8 w-full">
      <div className="bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden">
        {/* Top Accent Band */}
        <div className="h-2 bg-gradient-to-r from-[#073B78] via-[#1e73e8] to-[#F5C542]" />

        <div className="p-5 sm:p-8 md:p-10 text-center flex flex-col items-center">
          {/* Animated Glow Icon */}
          <div className="relative flex items-center justify-center mb-3">
            <div className="w-16 h-16 sm:w-18 sm:h-18 rounded-full bg-emerald-50 border-2 border-emerald-400 flex items-center justify-center text-emerald-600 shadow-lg shadow-emerald-500/10">
              <CheckCircle2 className="w-8 h-8 sm:w-9 sm:h-9" />
            </div>
          </div>

          {/* Eyebrow Pill */}
          <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[#F5C542]/20 text-[#073B78] border border-[#F5C542]/50 mb-2 select-none">
            <Star className="w-3 h-3 fill-[#F5C542] text-[#F5C542]" />
            <span>Appointment Request Received</span>
          </div>

          {/* Main Title */}
          <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-[#073B78] tracking-tight leading-tight">
            Thank You{name ? `, ${name}` : ''}!
          </h1>

          <p className="mt-2 text-xs sm:text-sm text-slate-600 max-w-lg mx-auto leading-relaxed">
            Your appointment request has been successfully submitted to the Ardent Smiles clinic team. We are looking forward to caring for your smile.
          </p>

          {/* Summary Box */}
          <div className="mt-5 w-full bg-slate-50/90 rounded-2xl p-4 sm:p-5 border border-slate-200/80 text-left">
            <h2 className="text-xs font-extrabold uppercase tracking-widest text-[#073B78] mb-3 flex items-center gap-2">
              <Calendar className="w-4 h-4 text-[#1e73e8]" />
              <span>Requested Appointment Summary</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
              <div className="bg-white p-2.5 rounded-xl border border-slate-200/60 shadow-xs">
                <span className="text-slate-500 block text-[10px] font-semibold uppercase">Treatment</span>
                <span className="font-bold text-[#073B78] text-xs sm:text-sm mt-0.5 block">{service}</span>
              </div>

              <div className="bg-white p-2.5 rounded-xl border border-slate-200/60 shadow-xs">
                <span className="text-slate-500 block text-[10px] font-semibold uppercase">Preferred Schedule</span>
                <div className="font-bold text-slate-900 mt-0.5 flex items-center gap-2">
                  <span>{date || 'Flexible Date'}</span>
                  <span className="text-slate-300">•</span>
                  <span className="text-[#073B78] flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {time}
                  </span>
                </div>
              </div>

              {phone && (
                <div className="bg-white p-2.5 rounded-xl border border-slate-200/60 shadow-xs sm:col-span-2">
                  <span className="text-slate-500 block text-[10px] font-semibold uppercase">Contact Number</span>
                  <span className="font-bold text-slate-900 mt-0.5 block">{phone}</span>
                </div>
              )}
            </div>
          </div>

          {/* What Happens Next Steps */}
          <div className="mt-5 w-full text-left">
            <h3 className="text-[11px] font-extrabold uppercase tracking-widest text-slate-500 mb-2.5 text-center">
              What Happens Next?
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
              <div className="p-3 rounded-xl bg-blue-50/60 border border-blue-100 flex flex-col justify-between">
                <div className="flex items-center gap-2 text-[#073B78] font-bold text-xs mb-1">
                  <span className="w-4 h-4 rounded-full bg-[#073B78] text-white flex items-center justify-center text-[10px]">1</span>
                  <span>Review</span>
                </div>
                <p className="text-slate-600 text-[11px] leading-relaxed">
                  Our front-desk team reviews your preferred date and dentist availability within 1-2 hours.
                </p>
              </div>

              <div className="p-3 rounded-xl bg-amber-50/60 border border-amber-100 flex flex-col justify-between">
                <div className="flex items-center gap-2 text-amber-800 font-bold text-xs mb-1">
                  <span className="w-4 h-4 rounded-full bg-amber-500 text-white flex items-center justify-center text-[10px]">2</span>
                  <span>Confirmation</span>
                </div>
                <p className="text-slate-600 text-[11px] leading-relaxed">
                  We will call or WhatsApp your number to confirm your exact consultation time.
                </p>
              </div>

              <div className="p-3 rounded-xl bg-emerald-50/60 border border-emerald-100 flex flex-col justify-between">
                <div className="flex items-center gap-2 text-emerald-800 font-bold text-xs mb-1">
                  <span className="w-4 h-4 rounded-full bg-emerald-600 text-white flex items-center justify-center text-[10px]">3</span>
                  <span>Visit Clinic</span>
                </div>
                <p className="text-slate-600 text-[11px] leading-relaxed">
                  Visit Ardent Smiles at Sector 6, Nerul for gentle, world-class dental care.
                </p>
              </div>
            </div>
          </div>

          {/* Quick Action Buttons */}
          <div className="mt-6 pt-5 w-full border-t border-slate-100 flex flex-wrap items-center justify-center gap-2.5">
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full font-bold text-xs sm:text-sm text-white bg-[#073B78] hover:bg-[#0c3577] shadow-md shadow-blue-950/20 transition-all cursor-pointer"
            >
              <Home className="w-3.5 h-3.5" />
              <span>Back to Homepage</span>
            </Link>

            <a
              href="tel:+918097592505"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full font-bold text-xs sm:text-sm text-[#073B78] bg-slate-100 hover:bg-slate-200 transition-all border border-slate-200"
            >
              <Phone className="w-3.5 h-3.5 text-[#1e73e8]" />
              <span>Call Clinic (+91 80975 92505)</span>
            </a>

            <a
              href="https://wa.me/918097592505"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full font-bold text-xs sm:text-sm text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 transition-all"
            >
              <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
              <span>WhatsApp Us</span>
            </a>
          </div>

          {/* Clinic Location Footnote */}
          <div className="mt-5 pt-3.5 w-full flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-6 text-[11px] text-slate-500 border-t border-slate-100/60">
            <div className="flex items-center gap-1.5">
              <MapPin className="w-3 h-3 text-[#1e73e8]" />
              <span>Sector 6, Nerul, Navi Mumbai</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="w-3 h-3 text-[#1e73e8]" />
              <span>9:00 AM – 9:00 PM (Open 7 Days)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-3 h-3 text-emerald-600" />
              <span>Strict Hygiene Protocols</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ThankYouPage() {
  return (
    <main className="min-h-screen bg-[#0c283e] flex flex-col justify-between pt-20">
      <Navbar />
      <div className="flex-1 flex items-center justify-center py-6 sm:py-10">
        <Suspense fallback={
          <div className="p-12 text-center text-white">
            <div className="w-8 h-8 border-3 border-white border-t-transparent rounded-full animate-spin mx-auto mb-3" />
            <p className="text-sm font-semibold">Loading confirmation...</p>
          </div>
        }>
          <ThankYouContent />
        </Suspense>
      </div>
      <Footer />
    </main>
  );
}
