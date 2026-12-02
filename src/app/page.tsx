import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Hero } from '@/components/sections/Hero';
import { Services } from '@/components/sections/Services';
import { Solutions } from '@/components/sections/Solutions';
import { CaseStudies } from '@/components/sections/CaseStudies';
import { Product } from '@/components/sections/Product';
import { Founder } from '@/components/sections/Founder';
import { Process } from '@/components/sections/Process';
import { Contact } from '@/components/sections/Contact';
import { ScrollProgress } from '@/components/ui/ScrollProgress';
import { StickyCta } from '@/components/ui/StickyCta';

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <StickyCta />
      <Navbar />
      <main id="main-content" className="flex-1 min-w-0 overflow-x-clip">
        <Hero />
        <Services />
        <Solutions />
        <CaseStudies />
        <Product />
        <Founder />
        <Process />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
