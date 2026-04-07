import Navbar from './components/Navbar';
import ScrollExplode from './components/ScrollExplode';
import Hero from './components/Hero';
import Products from './components/Products';
import Features from './components/Features';
import Testimonials from './components/Testimonials';
import CTA from './components/CTA';
import Footer from './components/Footer';

function App() {
  return (
    <>
      {/* Subtle film-grain noise */}
      <div className="noise-overlay" />

      {/* Nav — appears after scroll experience */}
      <Navbar />

      {/* Act I: Cinematic scroll-driven reveal */}
      <ScrollExplode />

      {/* Act II: The story continues */}
      <Hero />
      <Products />
      <Features />
      <Testimonials />
      <CTA />
      <Footer />
    </>
  );
}

export default App;
