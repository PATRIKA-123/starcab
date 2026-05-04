import Hero from '../components/Hero';
import About from '../components/About';
import FleetSection from '../components/FleetSection';
import WhyChooseUs from '../components/WhyChooseUs';
import Destinations from '../components/Destinations';
import HowToBook from '../components/HowToBook';
import Testimonials from '../components/Testimonials';
import CTABanner from '../components/CTABanner';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <FleetSection />
      <WhyChooseUs />
      <Destinations />
      <HowToBook />
      <Testimonials />
      <CTABanner />
      <Footer />
    </main>
  );
}
