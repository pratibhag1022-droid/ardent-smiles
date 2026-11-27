import Navbar from '@/components/Navbar';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Contact Dentist in Nerul | Book Appointment - Ardent Smiles Navi Mumbai',
  description: 'Contact Ardent Smiles clinic in Sector 6, Nerul, Navi Mumbai. Call +91 80975 92505 or book your dental appointment online with Dr. Vivek Jaiswar.',
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#0c283e]">
      <Navbar />
      <Contact standalone={true} />
      <Footer />
    </main>
  );
}
