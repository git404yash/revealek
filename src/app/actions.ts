'use server';

import { generateActionableInsights } from '@/ai/flows/generate-actionable-insights';

export async function generateInsightsAction(): Promise<{
  insights: string;
} | {
  error: string;
}> {
  try {
    // Simulate a short delay for a better user experience
    await new Promise(resolve => setTimeout(resolve, 1000));

    const dummyData = {
      misconfigurations: 'Open S3 buckets found with public read access, multiple RDS instances using default passwords, and several security groups with unrestricted (0.0.0.0/0) ingress rules on critical ports like SSH and RDP.',
      costMetrics: 'Identified 15 large, unused EBS volumes contributing to $500/month in unnecessary costs. Detected 5 oversized EC2 instances leading to an estimated 25% cost inefficiency and resource waste.',
      potentialRisks: 'Multiple publicly exposed administrator panels without MFA, use of outdated software libraries with known critical vulnerabilities (e.g., Log4j), and lack of egress traffic filtering from sensitive subnets.',
    };

    const result = await generateActionableInsights(dummyData);

    if (result && result.insights) {
      return { insights: result.insights };
    } else {
      return { error: 'Failed to generate insights. The AI model did not return a valid response.' };
    }
  } catch (e) {
    console.error(e);
    return { error: 'An unexpected error occurred while generating insights.' };
  }
}
