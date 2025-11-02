import Header from '@/components/landing/header';
import Hero from '@/components/landing/hero';
import WhyChooseUs from '@/components/landing/why-choose-us';
import About from '@/components/landing/about';
import Features from '@/components/landing/features';
import Contact from '@/components/landing/contact';
import Footer from '@/components/landing/footer';
import Services from '@/components/landing/services';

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
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
