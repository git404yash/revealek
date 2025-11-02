import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Activity, BookText, LayoutDashboard, ShieldAlert } from 'lucide-react';

const features = [
  {
    icon: <Activity className="h-10 w-10 text-primary" />,
    title: 'Continuous Monitoring',
    description: 'Real-time monitoring of your entire cloud infrastructure to detect changes and potential threats as they happen.',
  },
  {
    icon: <ShieldAlert className="h-10 w-10 text-primary" />,
    title: 'Automated Detection',
    description: 'Automatically identify misconfigurations and security vulnerabilities across your services before they can be exploited.',
  },
  {
    icon: <LayoutDashboard className="h-10 w-10 text-primary" />,
    title: 'Asset & Analytics Dashboard',
    description: 'Gain complete visibility into your assets with a centralized dashboard and powerful analytics to track your security posture.',
  },
  {
    icon: <BookText className="h-10 w-10 text-primary" />,
    title: 'Custom Security Reports',
    description: 'Generate detailed reports with actionable recommendations tailored to your organization to prioritize and remediate risks.',
  },
];

export default function Features() {
  return (
    <section id="features" className="py-20 sm:py-32 bg-secondary/20">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-headline">Simplify Your Security Journey</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Revealek provides the tools you need for comprehensive exposure management and security visibility.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
          {features.map((feature, index) => (
            <Card key={index} className="text-center bg-card/50 border-border/50 hover:border-primary/50 hover:bg-card transition-all duration-300 transform hover:-translate-y-1">
              <CardHeader>
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-4">
                  {feature.icon}
                </div>
                <CardTitle>{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
