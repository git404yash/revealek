import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative min-h-[calc(100vh-3.5rem)] flex items-center justify-center animated-gradient-background">
      <div className="container mx-auto px-4 z-10">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl font-extrabold tracking-tighter text-foreground sm:text-5xl md:text-6xl lg:text-7xl font-headline">
            Proactive Attack Surface Management
          </h1>
          <p className="mt-6 text-lg text-muted-foreground md:text-xl">
            Detect misconfigurations, reduce cloud costs, and secure your infrastructure — automatically.
          </p>
          <div className="mt-10 flex justify-center">
            <Button asChild size="lg">
              <Link href="#contact">Request Early Access</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
