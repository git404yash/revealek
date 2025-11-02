'use server';

/**
 * @fileOverview Generates human-readable insights from misconfigurations, cost metrics, and potential risks.
 *
 * - generateActionableInsights - A function that generates actionable insights.
 * - GenerateActionableInsightsInput - The input type for the generateActionableInsights function.
 * - GenerateActionableInsightsOutput - The return type for the generateActionableInsights function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateActionableInsightsInputSchema = z.object({
  misconfigurations: z.string().describe('A description of misconfigurations detected in the infrastructure.'),
  costMetrics: z.string().describe('A summary of cost metrics related to cloud resources.'),
  potentialRisks: z.string().describe('An overview of potential security risks identified in the system.'),
});
export type GenerateActionableInsightsInput = z.infer<typeof GenerateActionableInsightsInputSchema>;

const GenerateActionableInsightsOutputSchema = z.object({
  insights: z.string().describe('A human-readable report providing actionable insights based on the input data.'),
});
export type GenerateActionableInsightsOutput = z.infer<typeof GenerateActionableInsightsOutputSchema>;

export async function generateActionableInsights(input: GenerateActionableInsightsInput): Promise<GenerateActionableInsightsOutput> {
  return generateActionableInsightsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateActionableInsightsPrompt',
  input: {schema: GenerateActionableInsightsInputSchema},
  output: {schema: GenerateActionableInsightsOutputSchema},
  prompt: `You are an AI assistant specializing in cybersecurity and cloud infrastructure.
  Your task is to generate a concise, human-readable report that provides actionable insights based on the provided data about misconfigurations, cost metrics, and potential risks.
  Focus on highlighting key findings and providing clear recommendations to address them.

  Misconfigurations: {{{misconfigurations}}}
  Cost Metrics: {{{costMetrics}}}
  Potential Risks: {{{potentialRisks}}}
  `,
});

const generateActionableInsightsFlow = ai.defineFlow(
  {
    name: 'generateActionableInsightsFlow',
    inputSchema: GenerateActionableInsightsInputSchema,
    outputSchema: GenerateActionableInsightsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
