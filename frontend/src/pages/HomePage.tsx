import Header from '../components/Header';
import PhotoGallery from '../components/PhotoGallery';
import FAQ from '../components/FAQ';
import BookingSection from '../components/BookingSection';
import ContactSection from '../components/ContactSection';
import Footer from '../components/Footer';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white text-stone-800">
      <Header />
      <main>
        <PhotoGallery />
        <FAQ />
        <BookingSection />
        <ContactSection />
      </main>
      {/* Future AI chat widget */}
      <div id="chat-widget" />
      <Footer />
    </div>
  );
}
