import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { ArrowLeft, Calendar, Clock } from 'lucide-react';

const articles = {
  'warning-signs-you-need-a-root-canal-asap': {
    title: 'Warning Signs You Might Need a Root Canal ASAP (Urgent & Symptom-Based)',
    category: 'Root Canal Therapy',
    date: 'Feb 05, 2026',
    readTime: '20 min read',
    content: [
      'A root canal treatment is designed to eliminate bacteria from the infected root canal, prevent reinfection of the tooth and save the natural tooth. When one undergoes a root canal, the inflamed or infected pulp is removed and the inside of the tooth is carefully cleaned and disinfected, then filled and sealed.',
      'Common symptoms indicating you need a root canal include severe throbbing toothache upon chewing or application of pressure, prolonged sensitivity to heat or cold temperatures, discoloration of the tooth, and swelling and tenderness in nearby gums.',
      'At Ardent Smiles, Dr. Vivek Jaiswar utilizes modern rotary endodontics and computerized apex locators to complete root canal treatments gently, comfortably, and often in a single sitting.',
    ],
  },
  'what-is-tooth-extraction-types-procedure-recovery': {
    title: 'What Is Tooth Extraction? Types, Procedure, and Recovery Guide',
    category: 'Oral Surgery',
    date: 'Feb 10, 2026',
    readTime: '12 min read',
    content: [
      'Tooth extraction is a routine dental procedure where a tooth is removed from its dental alveolus (socket) in the alveolar bone. While dentists prioritize saving natural teeth whenever possible, severe decay, trauma, crowding, or periodontal disease may necessitate extraction.',
      'Simple extractions are performed on teeth that are visible in the mouth, usually under local anesthesia, using specialized dental elevators and forceps. Surgical extractions are performed when teeth are broken off at the gum line or have not fully erupted.',
      'Proper post-operative recovery includes biting firmly on a gauze pad, avoiding smoking or drinking through straws, and resting for the first 24 hours to promote healthy blood clot formation.',
    ],
  },
  'wisdom-tooth-pain-removal-recovery-guide': {
    title: 'Wisdom Tooth Pain? Signs You Need Wisdom Tooth Removal & Recovery Guide',
    category: 'Dental Health',
    date: 'Feb 15, 2026',
    readTime: '15 min read',
    content: [
      'Wisdom teeth, or third molars, are the last teeth to emerge, usually between the ages of 17 and 25. In many individuals, the jaw does not have sufficient space to accommodate these molars, resulting in impacted wisdom teeth.',
      'Impacted wisdom teeth can lead to localized pericoronitis (infection of the gum flap), damage to neighboring molars, jaw cysts, and orthodontic crowding. Persistent jaw pain, sinus pressure, and bad breath are frequent warning signs.',
      'Oral & Maxillofacial Surgeons like Dr. Vivek Jaiswar routinely perform minimally invasive wisdom tooth removals under effective local anesthesia with fast recovery times and minimal discomfort.',
    ],
  },
};

export async function generateStaticParams() {
  return [
    { slug: 'warning-signs-you-need-a-root-canal-asap' },
    { slug: 'what-is-tooth-extraction-types-procedure-recovery' },
    { slug: 'wisdom-tooth-pain-removal-recovery-guide' },
  ];
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = articles[slug] || {
    title: 'Clinical Article',
    category: 'Dental Advice',
    date: 'Feb 2026',
    readTime: '10 min read',
    content: ['Article details are available at Ardent Smiles clinic in Nerul.'],
  };

  return (
    <main className="min-h-screen bg-white pt-24 pb-16">
      <Navbar />
      <article className="max-w-3xl mx-auto px-4 py-8">
        <Link
          href="/blogs"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#154367] hover:text-yellow-600 mb-6 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to all blogs</span>
        </Link>

        <span className="inline-block bg-[#154367] text-white px-3 py-1 rounded-sm text-xs font-bold uppercase tracking-wider mb-4">
          {post.category}
        </span>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#154367] tracking-tight leading-tight mb-4">
          {post.title}
        </h1>

        <div className="flex items-center gap-4 text-slate-500 text-xs mb-8 pb-6 border-b border-slate-200">
          <span className="flex items-center gap-1">
            <Calendar className="w-4 h-4 text-[#DAA520]" />
            {post.date}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="w-4 h-4 text-[#DAA520]" />
            {post.readTime}
          </span>
          <span className="font-semibold text-slate-700">By Dr. Vivek Jaiswar (BDS, MDS)</span>
        </div>

        <div className="space-y-6 text-slate-700 text-base leading-relaxed">
          {post.content.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        <div className="mt-12 p-8 bg-blue-50 rounded-xl border border-blue-200 text-center">
          <h3 className="text-xl font-bold text-[#154367] mb-2">Need Personalized Dental Advice?</h3>
          <p className="text-sm text-slate-600 mb-4">
            Schedule a consultation with Dr. Vivek Jaiswar at Ardent Smiles clinic in Nerul.
          </p>
          <Link
            href="/#contact"
            className="inline-block px-6 py-3 rounded-full font-bold text-white bg-[#154367] hover:bg-[#0c283e] transition"
          >
            Book Your Consultation
          </Link>
        </div>
      </article>
      <Footer />
    </main>
  );
}
