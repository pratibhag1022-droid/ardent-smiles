import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Dentist from '@/components/Dentist';
import Gallery from '@/components/Gallery';
import Testimonials from '@/components/Testimonials';
import FAQs from '@/components/FAQs';
import Blogs from '@/components/Blogs';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <About />
      <div id="services" className="scroll-mt-24" />
      <Dentist />
      <Gallery />
      <Testimonials />
      <FAQs />
      <Blogs />
      <Contact />
      <Footer />
    </main>
  );
}
