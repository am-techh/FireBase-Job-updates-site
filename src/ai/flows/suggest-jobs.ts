'use server';

/**
 * @fileOverview This file defines a Genkit flow for suggesting new job postings based on data from job boards.
 *
 * It uses an AI model to identify and assess job postings, then queues them for admin review.
 *
 * @requires genkit
 * @requires zod
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

/**
 * Input schema for the suggestJobs flow.
 */
const SuggestJobsInputSchema = z.object({
  jobBoardData: z.string().describe('Data fetched from a job board, possibly including HTML content.'),
});

/**
 * Type definition for the input to the suggestJobs flow.
 */
export type SuggestJobsInput = z.infer<typeof SuggestJobsInputSchema>;

/**
 * Output schema for the suggestJobs flow.
 */
const SuggestJobsOutputSchema = z.object({
  suggestedJobs: z.array(
    z.object({
      title: z.string().describe('The job title.'),
      company: z.string().describe('The company name.'),
      location: z.string().describe('The job location.'),
      url: z.string().url().describe('The URL of the job posting.'),
      reasoning: z.string().describe('Reasoning for why this job was selected.')
    })
  ).describe('An array of suggested job postings.'),
});

/**
 * Type definition for the output of the suggestJobs flow.
 */
export type SuggestJobsOutput = z.infer<typeof SuggestJobsOutputSchema>;

/**
 * The main function to suggest jobs.
 * @param input The input containing job board data.
 * @returns A promise resolving to the suggested jobs.
 */
export async function suggestJobs(input: SuggestJobsInput): Promise<SuggestJobsOutput> {
  return suggestJobsFlow(input);
}


const suggestJobsPrompt = ai.definePrompt({
  name: 'suggestJobsPrompt',
  input: {schema: SuggestJobsInputSchema},
  output: {schema: SuggestJobsOutputSchema},
  prompt: `You are an AI assistant helping an admin identify promising job postings from various job boards.

  Analyze the provided job board data and extract potential job postings.
  For each job posting, assess its relevance and quality based on the job description, company, and location.
  Provide the job title, company name, location, and URL for each suggested job.
  Include a brief reasoning for why each job was selected.

  Job Board Data: {{{jobBoardData}}}
  \n
  Present your suggestions in a structured format.
  `,
});

const suggestJobsFlow = ai.defineFlow(
  {
    name: 'suggestJobsFlow',
    inputSchema: SuggestJobsInputSchema,
    outputSchema: SuggestJobsOutputSchema,
  },
  async input => {
    const {output} = await suggestJobsPrompt(input);
    return output!;
  }
);
