import { ShieldHalf, Linkedin, Mail } from 'lucide-react';
import Link from 'next/link';

const XIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 1200 1227"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M714.163 519.284L1160.89 0H1055.03L667.137 450.887L357.328 0H0L468.492 681.821L0 1226.37H105.866L515.491 750.218L842.672 1226.37H1200L714.163 519.284ZM569.165 687.828L521.697 619.934L112.633 48.3867H291.616L604.343 519.495L651.811 587.388L1099.05 1178.7H920.066L569.165 687.828Z"
      fill="currentColor"
    />
  </svg>
);

export default function Footer() {
  return (
    <footer className="border-t border-border/40">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
          <div className="text-center sm:text-left">
            <Link href="/" className="flex items-center justify-center sm:justify-start space-x-2 mb-2">
              <ShieldHalf className="h-5 w-5 text-primary" />
              <span className="font-bold">Revealek</span>
            </Link>
            <p className="text-sm text-muted-foreground">Reveal. Secure. Evolve.</p>
            <p className="text-sm text-muted-foreground mt-2">© 2025 Revealek. All rights reserved.</p>
          </div>
          <div className="flex items-center space-x-6">
            <Link href="#" aria-label="X (formerly Twitter)" className="text-muted-foreground hover:text-primary transition-colors">
              <XIcon className="h-5 w-5" />
            </Link>
            <Link href="#" aria-label="LinkedIn" className="text-muted-foreground hover:text-primary transition-colors">
              <Linkedin className="h-5 w-5" />
            </Link>
            <Link href="mailto:contact@revealek.com" aria-label="Email" className="text-muted-foreground hover:text-primary transition-colors">
              <Mail className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
