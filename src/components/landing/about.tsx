import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ShieldMinus, Rocket, ShieldCheck, Coins } from 'lucide-react';

const objectives = [
  {
    icon: <ShieldCheck className="h-10 w-10 text-primary" />,
    title: 'Detection of misconfigured services',
    description: 'Identify security vulnerabilities and misconfigurations across your infrastructure',
  },
  {
    icon: <ShieldMinus className="h-10 w-10 text-primary" />,
    title: 'Reduce attack surface for infrastructure',
    description: 'Minimize exposure points and strengthen your security posture',
  },
  {
    icon: <Rocket className="h-10 w-10 text-primary" />,
    title: 'Make attack surface management affordable and accessible',
    description: 'Enterprise-grade security without the enterprise price tag',
  },
  {
    icon: <Coins className="h-10 w-10 text-primary" />,
    title: 'Reduce cloud cost by removing stale resources',
    description: 'Identify and eliminate unused resources, saving money while improving security',
  },
];

export default function About() {
  return (
    <section id="mission" className="py-20 sm:py-32">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-headline">Our Mission</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Simplifying attack surface management and improving security visibility for businesses of all sizes.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16 max-w-4xl mx-auto">
          {objectives.map((obj, index) => (
            <Card
              key={index}
              className="bg-card/50 border-border/50 hover:border-primary/50 hover:bg-card transition-all duration-300 transform hover:-translate-y-1"
            >
              <CardHeader className="flex flex-row items-center gap-4">
                <div className="flex-shrink-0">{obj.icon}</div>
                <CardTitle>{obj.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{obj.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
