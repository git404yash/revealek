import { Card, CardHeader, CardTitle } from '@/components/ui/card';
import { Minimize, Rocket, ShieldCheck } from 'lucide-react';

const objectives = [
  {
    icon: <ShieldCheck className="h-10 w-10 text-primary" />,
    title: 'Detection of misconfigured services',
  },
  {
    icon: <Minimize className="h-10 w-10 text-primary" />,
    title: 'Reduce attack surface for infrastructure',
  },
  {
    icon: <Rocket className="h-10 w-10 text-primary" />,
    title: 'Make attack surface management affordable and accessible',
  },
];

export default function About() {
  return (
    <section id="mission" className="py-20 sm:py-32">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-headline">Our Mission</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 max-w-4xl mx-auto">
          {objectives.map((obj, index) => (
            <Card
              key={index}
              className="bg-card/50 border-border/50 hover:border-primary/50 hover:bg-card transition-all duration-300 transform hover:-translate-y-1"
            >
              <CardHeader className="flex flex-col items-center text-center">
                <div className="flex items-center justify-center w-24 h-24 rounded-lg bg-card border-2 border-border/50 mb-4">
                  {obj.icon}
                </div>
                <CardTitle className="text-lg">{obj.title}</CardTitle>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}