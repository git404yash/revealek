import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { TrendingUp, Coins } from 'lucide-react';

const caseStudies = [
  {
    icon: <TrendingUp className="h-10 w-10 text-primary" />,
    title: 'SaaS Client – Exposure Reduction',
    description:
      'After connecting with Revealek, a SaaS company reduced its external cloud exposure by 40% within 3 weeks, improving uptime and security posture simultaneously.',
  },
  {
    icon: <Coins className="h-10 w-10 text-primary" />,
    title: 'FinTech Pilot – Cloud Cost Optimization',
    description:
      'Revealek identified unused compute instances and misconfigured resources, cutting cloud spend by 15% while tightening compliance controls.',
  },
];

export default function CaseStudies() {
  return (
    <section id="case-studies" className="py-20 sm:py-32">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-headline">
            Case Studies / Impact
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16 max-w-4xl mx-auto">
          {caseStudies.map((study, index) => (
            <Card
              key={index}
              className="bg-card/50 border-border/50 hover:border-primary/50 hover:bg-card transition-all duration-300 transform hover:-translate-y-1"
            >
              <CardHeader className="flex flex-row items-center gap-4">
                <div className="flex-shrink-0">{study.icon}</div>
                <CardTitle>{study.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{study.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
