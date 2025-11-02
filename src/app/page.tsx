import Header from '@/components/landing/header';
import Hero from '@/components/landing/hero';
import WhyChooseUs from '@/components/landing/why-choose-us';
import About from '@/components/landing/about';
import Features from '@/components/landing/features';
import Contact from '@/components/landing/contact';
import Footer from '@/components/landing/footer';
import Services from '@/components/landing/services';
import CaseStudies from '@/components/landing/case-studies';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <Hero />
        <WhyChooseUs />
        <About />
        <Services />
        <Features />
        <CaseStudies />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
