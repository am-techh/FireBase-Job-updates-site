'use client';

import { useState } from 'react';
import { SuggestionsForm } from '@/components/admin/suggestions-form';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { addJobFromSuggestion } from '@/lib/actions';
import type { SuggestJobsOutput, SuggestedJob } from '@/lib/definitions';
import { Check, X, ThumbsUp, ThumbsDown, Loader2 } from 'lucide-react';

function SuggestionsTable({ suggestions, onApprove }: { suggestions: SuggestedJob[], onApprove: (job: SuggestedJob) => void }) {
    const [approving, setApproving] = useState<string | null>(null);
    const { toast } = useToast();

    async function handleApprove(job: SuggestedJob) {
        setApproving(job.title);
        try {
            await addJobFromSuggestion(job);
            toast({ title: "Success!", description: `Job "${job.title}" has been added.` });
            onApprove(job);
        } catch (e) {
            toast({ variant: 'destructive', title: "Error", description: "Failed to add job." });
        } finally {
            setApproving(null);
        }
    }

  return (
    <div className="mt-8">
      <h2 className="text-2xl font-bold mb-4">Review Suggestions</h2>
      <div className="border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Job Title</TableHead>
              <TableHead>Company</TableHead>
              <TableHead>AI Reasoning</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {suggestions.map((job, index) => (
              <TableRow key={index}>
                <TableCell className="font-medium">{job.title}</TableCell>
                <TableCell>{job.company}</TableCell>
                <TableCell className="text-muted-foreground text-sm">{job.reasoning}</TableCell>
                <TableCell className="text-right">
                  <Button
                    size="sm"
                    onClick={() => handleApprove(job)}
                    disabled={!!approving}
                  >
                    {approving === job.title ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <ThumbsUp className="mr-2 h-4 w-4" />}
                    Approve
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}


export default function SuggestionsPage() {
  const [suggestions, setSuggestions] = useState<SuggestJobsOutput | null>(null);

  const handleSuggestions = (data: SuggestJobsOutput) => {
    setSuggestions(data);
  };

  const handleApprove = (approvedJob: SuggestedJob) => {
    if (suggestions) {
        setSuggestions({
            ...suggestions,
            suggestedJobs: suggestions.suggestedJobs.filter(job => job.title !== approvedJob.title && job.company !== approvedJob.company)
        });
    }
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">AI Job Suggestions</h1>
      <SuggestionsForm onSuggestionsFetched={handleSuggestions} />
      {suggestions && suggestions.suggestedJobs.length > 0 && (
        <SuggestionsTable suggestions={suggestions.suggestedJobs} onApprove={handleApprove} />
      )}
      {suggestions && suggestions.suggestedJobs.length === 0 && (
        <div className="text-center py-16 bg-card mt-8 rounded-lg">
            <h2 className="text-2xl font-semibold">No suggestions to review</h2>
            <p className="mt-2 text-muted-foreground">The AI did not find any jobs or all have been reviewed.</p>
        </div>
      )}
    </div>
  );
}
