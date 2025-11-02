import Header from '@/components/landing/header';
import Hero from '@/components/landing/hero';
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
        <About />
        <Services />
        <Features />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
