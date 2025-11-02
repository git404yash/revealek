import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ShieldHalf } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-14 max-w-screen-2xl items-center justify-between px-4">
        <div className="flex items-center space-x-4">
          <Link href="/" className="flex items-center space-x-2">
            <ShieldHalf className="h-6 w-6 text-primary" />
            <span className="font-bold text-lg">Revealek</span>
          </Link>
          <Separator orientation="vertical" className="h-6" />
          <p className="hidden sm:block text-sm text-muted-foreground">Reveal. Secure. Evolve.</p>
        </div>
        <nav>
          <Button asChild>
            <Link href="#contact">Request Early Access</Link>
          </Button>
        </nav>
      </div>
    </header>
  );
}
