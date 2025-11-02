'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { generateInsightsAction } from '@/app/actions';
import { Terminal, Bot } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Skeleton } from '@/components/ui/skeleton';

export default function AiDemo() {
  const [report, setReport] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGenerateReport = async () => {
    setLoading(true);
    setError('');
    setReport('');
    const result = await generateInsightsAction();
    if ('error' in result) {
      setError(result.error);
    } else {
      setReport(result.insights);
    }
    setLoading(false);
  };

  return (
    <section id="demo" className="py-20 sm:py-32">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-headline">Automated Reporting Insights</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Leverage our AI to get human-readable insights from misconfigurations, cost metrics, and potential risks. See a sample report generated below.
          </p>
        </div>

        <Card className="max-w-4xl mx-auto mt-12 bg-secondary/30 border-secondary">
          <CardHeader>
            <CardTitle>AI-Powered Insights Generator</CardTitle>
            <CardDescription>Click the button to generate a sample security and cost-saving report.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-4">
              <Button onClick={handleGenerateReport} disabled={loading}>
                {loading ? 'Generating...' : 'Generate Sample Report'}
              </Button>

              {loading && (
                <div className="space-y-2 pt-4">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-3/4" />
                </div>
              )}

              {error && (
                <Alert variant="destructive">
                  <Terminal className="h-4 w-4" />
                  <AlertTitle>Error</AlertTitle>
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              {report && (
                <div className="mt-4 p-6 rounded-lg bg-background border">
                   <div className="flex items-center gap-3 mb-4">
                     <div className="p-2 bg-primary/10 rounded-full">
                       <Bot className="h-6 w-6 text-primary" />
                     </div>
                     <h3 className="font-semibold text-lg font-headline">Actionable Insights Report</h3>
                  </div>
                  <p className="text-sm text-foreground/80 whitespace-pre-wrap leading-relaxed">{report}</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
