import { Nav } from '@/components/Nav';
import { Hero } from '@/components/Hero';
import { Work } from '@/components/Work';
import { About } from '@/components/About';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';

export function App() {
  return (
    <>
      <Nav />
      <Hero />
      <Work />
      <About />
      <Contact />
      <Footer />
    </>
  );
}
