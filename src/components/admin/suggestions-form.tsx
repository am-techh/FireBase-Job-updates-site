'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { fetchAiSuggestions } from '@/lib/actions';
import type { SuggestJobsOutput } from '@/lib/definitions';
import { Loader2, Wand2 } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const formSchema = z.object({
  jobBoardData: z.string().min(50, { message: 'Please paste a significant amount of data from a job board.' }),
});

type SuggestionsFormProps = {
  onSuggestionsFetched: (suggestions: SuggestJobsOutput) => void;
};

export function SuggestionsForm({ onSuggestionsFetched }: SuggestionsFormProps) {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      jobBoardData: '',
    },
  });

  const { isSubmitting } = form.formState;

  async function onSubmit(values: z.infer<typeof formSchema>) {
    try {
      const result = await fetchAiSuggestions(values.jobBoardData);
      if (result.suggestedJobs && result.suggestedJobs.length > 0) {
        onSuggestionsFetched(result);
        toast({
          title: 'Suggestions Found!',
          description: `The AI found ${result.suggestedJobs.length} potential jobs for review.`,
        });
      } else {
        toast({
            title: 'No Suggestions Found',
            description: 'The AI could not find any suitable jobs in the data provided.',
        });
        onSuggestionsFetched({ suggestedJobs: [] });
      }
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'An Error Occurred',
        description: 'There was a problem communicating with the AI. Please try again.',
      });
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>AI Job Fetching</CardTitle>
        <CardDescription>
          Paste raw data from a job board (e.g., HTML source) into the text area below. The AI will analyze it and suggest relevant job postings.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="jobBoardData"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Job Board Data</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Paste job board source code or data here..."
                      className="min-h-[200px] font-mono text-xs"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={isSubmitting} className="w-full">
              {isSubmitting ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Wand2 className="mr-2 h-4 w-4" />
              )}
              Analyze and Suggest Jobs
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
