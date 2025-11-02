import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DollarSign, Zap, Lock, BarChart } from 'lucide-react';

const reasons = [
  {
    icon: <DollarSign className="h-10 w-10 text-primary" />,
    title: 'Affordable and Scalable',
    description: 'Designed for startups and enterprises alike, Revealek brings enterprise-grade exposure management at a fraction of the usual cost — and scales effortlessly as your infrastructure grows.',
  },
  {
    icon: <Zap className="h-10 w-10 text-primary" />,
    title: 'Simple Setup',
    description: 'Get started in minutes. No complex integrations or long onboarding procedures are required to get up and running.',
  },
  {
    icon: <Lock className="h-10 w-10 text-primary" />,
    title: 'Privacy-Respecting Scanning',
    description: 'Revealek only analyzes assets explicitly authorized by you, ensuring ethical, compliant, and responsible monitoring.',
  },
  {
    icon: <BarChart className="h-10 w-10 text-primary" />,
    title: 'Transparent Reports and Insights',
    description: 'Every finding comes with context and remediation guidance. No hidden complexity — just clear, data-driven visibility into your security posture.',
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="py-20 sm:py-32 bg-secondary/20">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-headline">Why Choose Revealek</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16">
          {reasons.map((reason, index) => (
            <Card key={index} className="bg-card/50 border-border/50 hover:border-primary/50 hover:bg-card transition-all duration-300 transform hover:-translate-y-1">
              <CardHeader className="flex flex-row items-center gap-4">
                <div className="flex-shrink-0">
                  {reason.icon}
                </div>
                <CardTitle>{reason.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{reason.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
