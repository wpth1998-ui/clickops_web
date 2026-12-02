import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Hero } from '@/components/sections/Hero';
import { Services } from '@/components/sections/Services';
import { CaseStudies } from '@/components/sections/CaseStudies';
import { MidCta } from '@/components/sections/MidCta';
import { Process } from '@/components/sections/Process';
import { Contact } from '@/components/sections/Contact';
import { ScrollProgress } from '@/components/ui/ScrollProgress';

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main id="main-content" className="flex-1 min-w-0 overflow-x-clip">
        <Hero />
        <Services />
        <CaseStudies />
        <MidCta />
        <Process />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
