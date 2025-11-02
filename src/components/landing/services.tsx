import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Network, CloudCog, FileText, Scaling } from 'lucide-react';

const services = [
  {
    icon: <Network className="h-10 w-10 text-primary" />,
    title: 'Attack Surface Management',
    description: 'Revealek tracks internet-facing asset in your infrastructure — helping teams understand what’s exposed before attackers do. It gives you visibility into your digital footprint.',
  },
  {
    icon: <CloudCog className="h-10 w-10 text-primary" />,
    title: 'Cloud Exposure Monitoring',
    description: 'Monitor your cloud environments for misconfigured storage, open ports, or forgotten resources. Revealek automatically detects risky configurations that could lead to data leaks or unauthorized access.',
  },
  {
    icon: <FileText className="h-10 w-10 text-primary" />,
    title: 'Security Reporting',
    description: 'Transform raw findings into clean, actionable reports. Revealek generates detailed summaries highlighting exposured, severity, and remediation steps — ready for both engineers and executives.',
  },
  {
    icon: <Scaling className="h-10 w-10 text-primary" />,
    title: 'Infrastructure Optimization',
    description: 'Beyond security, Revealek helps reduce unnecessary cloud costs by identifying stale or unused resources. Strengthen your defenses while making your infrastructure leaner and more efficient.',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 sm:py-32">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-headline">Our Services</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            A complete platform for proactive security.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16">
          {services.map((service, index) => (
            <Card key={index} className="bg-card/50 border-border/50 hover:border-primary/50 hover:bg-card transition-all duration-300 transform hover:-translate-y-1">
              <CardHeader className="flex flex-row items-center gap-4">
                <div className="flex-shrink-0">
                  {service.icon}
                </div>
                <CardTitle>{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
