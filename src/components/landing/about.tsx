import { Card, CardHeader, CardTitle } from '@/components/ui/card';
import { DatabaseZap, FileText, Minimize, Rocket, ShieldCheck } from 'lucide-react';

const objectives = [
  {
    icon: <ShieldCheck className="h-8 w-8 text-primary" />,
    title: 'Detection of misconfigured services',
  },
  {
    icon: <Minimize className="h-8 w-8 text-primary" />,
    title: 'Reduce attack surface for infrastructure',
  },
  {
    icon: <Rocket className="h-8 w-8 text-primary" />,
    title: 'Make attack surface management affordable and accessible',
  },
  {
    icon: <DatabaseZap className="h-8 w-8 text-primary" />,
    title: 'Reduce cloud cost by removing stale resources',
  },
  {
    icon: <FileText className="h-8 w-8 text-primary" />,
    title: 'Generation of reports with actionable insights',
  },
];

export default function About() {
  return (
    <section id="mission" className="py-20 sm:py-32">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-headline">Our Mission</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12 max-w-6xl mx-auto">
          {objectives.slice(0,3).map((obj, index) => (
            <Card key={index} className="bg-card/50 border-border/50 hover:border-primary/50 hover:bg-card transition-all duration-300 transform hover:-translate-y-1">
              <CardHeader className="flex flex-row items-center gap-4">
                {obj.icon}
                <CardTitle className="text-lg font-medium">{obj.title}</CardTitle>
              </CardHeader>
            </Card>
          ))}
           {objectives.slice(3,5).map((obj, index) => (
            <Card key={index} className="lg:col-start-2 bg-card/50 border-border/50 hover:border-primary/50 hover:bg-card transition-all duration-300 transform hover:-translate-y-1 lg:[&:nth-child(2)]:col-start-3">
              <CardHeader className="flex flex-row items-center gap-4">
                {obj.icon}
                <CardTitle className="text-lg font-medium">{obj.title}</CardTitle>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
