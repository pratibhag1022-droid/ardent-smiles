import Navbar from '@/components/Navbar';
import Blogs from '@/components/Blogs';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Dental Health Blogs & Clinical Advice | Ardent Smiles Nerul',
  description: 'Expert dental advice, treatment guides, and clinical insights from Dr. Vivek Jaiswar at Ardent Smiles clinic in Nerul, Navi Mumbai.',
};

export default function BlogsPage() {
  return (
    <main className="min-h-screen bg-[#0D2B3D]">
      <Navbar />
      <div className="pt-28 pb-12 bg-[#0D2B3D] text-white text-center border-b border-white/10">
        <h1 className="text-3xl md:text-5xl font-bold uppercase tracking-wider mb-3">
          <span className="bg-gradient-to-r from-[#DAA520] via-[#FFD700] to-[#B8860B] bg-clip-text text-transparent">
            Dental Insights &amp; Clinical Guides
          </span>
        </h1>
        <p className="text-slate-200 text-base max-w-2xl mx-auto px-4">
          Evidence-based dental care information and practical recovery guides to keep your smile healthy and radiant.
        </p>
      </div>
      <Blogs />
      <Footer />
    </main>
  );
}
