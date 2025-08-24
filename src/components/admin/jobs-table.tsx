'use client';

import { useState } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useToast } from '@/hooks/use-toast';
import { addJob, updateJob, deleteJob } from '@/lib/actions';
import type { Job } from '@/lib/definitions';
import { Edit, Trash2, PlusCircle, Loader2 } from 'lucide-react';
import { Switch } from '@/components/ui/switch';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';

const jobSchema = z.object({
  title: z.string().min(1, "Title is required"),
  companyName: z.string().min(1, "Company name is required"),
  location: z.string().min(1, "Location is required"),
  experience: z.string().min(1, "Experience is required"),
  description: z.string().min(1, "Description is required"),
  applyUrl: z.string().url("Must be a valid URL"),
  companyLogoUrl: z.string().url("Must be a valid URL"),
  featured: z.boolean(),
});

function JobForm({ job, onFinished }: { job?: Job, onFinished: () => void }) {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof jobSchema>>({
    resolver: zodResolver(jobSchema),
    defaultValues: job || {
      title: '',
      companyName: '',
      location: '',
      experience: '',
      description: '',
      applyUrl: '',
      companyLogoUrl: 'https://placehold.co/100x100.png',
      featured: false,
    },
  });

  const { isSubmitting } = form.formState;

  async function onSubmit(values: z.infer<typeof jobSchema>) {
    try {
      if (job) {
        await updateJob(job.id, values);
        toast({ title: "Success", description: "Job updated successfully." });
      } else {
        await addJob(values);
        toast({ title: "Success", description: "Job added successfully." });
      }
      onFinished();
    } catch (e) {
      toast({ variant: "destructive", title: "Error", description: "An error occurred." });
    }
  }

  return (
    <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
                 <FormField control={form.control} name="title" render={({ field }) => ( <FormItem> <FormLabel>Title</FormLabel> <FormControl><Input {...field} /></FormControl> <FormMessage /> </FormItem> )} />
                 <FormField control={form.control} name="companyName" render={({ field }) => ( <FormItem> <FormLabel>Company</FormLabel> <FormControl><Input {...field} /></FormControl> <FormMessage /> </FormItem> )} />
            </div>
            <div className="grid grid-cols-2 gap-4">
                <FormField control={form.control} name="location" render={({ field }) => ( <FormItem> <FormLabel>Location</FormLabel> <FormControl><Input {...field} /></FormControl> <FormMessage /> </FormItem> )} />
                <FormField control={form.control} name="experience" render={({ field }) => ( <FormItem> <FormLabel>Experience</FormLabel> <FormControl><Input {...field} /></FormControl> <FormMessage /> </FormItem> )} />
            </div>
            <FormField control={form.control} name="description" render={({ field }) => ( <FormItem> <FormLabel>Description</FormLabel> <FormControl><Textarea {...field} /></FormControl> <FormMessage /> </FormItem> )} />
            <FormField control={form.control} name="applyUrl" render={({ field }) => ( <FormItem> <FormLabel>Apply URL</FormLabel> <FormControl><Input {...field} /></FormControl> <FormMessage /> </FormItem> )} />
            <FormField control={form.control} name="companyLogoUrl" render={({ field }) => ( <FormItem> <FormLabel>Logo URL</FormLabel> <FormControl><Input {...field} /></FormControl> <FormMessage /> </FormItem> )} />
            <FormField control={form.control} name="featured" render={({ field }) => ( <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3 shadow-sm"> <div className="space-y-0.5"> <FormLabel>Featured Job</FormLabel> <FormDescription>Featured jobs appear on the homepage.</FormDescription> </div> <FormControl><Switch checked={field.value} onCheckedChange={field.onChange} /></FormControl> </FormItem> )} />
            
            <DialogFooter>
                <DialogClose asChild><Button type="button" variant="secondary">Cancel</Button></DialogClose>
                <Button type="submit" disabled={isSubmitting}>
                    {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Save
                </Button>
            </DialogFooter>
        </form>
    </Form>
  );
}

export function JobsTable({ jobs }: { jobs: Job[] }) {
    const [isFormOpen, setIsFormOpen] = useState(false);
    const { toast } = useToast();

    async function handleDelete(id: string) {
        try {
            await deleteJob(id);
            toast({ title: "Success", description: "Job deleted successfully." });
        } catch (e) {
            toast({ variant: "destructive", title: "Error", description: "Failed to delete job." });
        }
    }

  return (
    <div>
        <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold">Manage Jobs</h2>
            <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
                <DialogTrigger asChild>
                    <Button><PlusCircle className="mr-2 h-4 w-4" /> Add Job</Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[625px]">
                    <DialogHeader>
                        <DialogTitle>Add New Job</DialogTitle>
                    </DialogHeader>
                    <JobForm onFinished={() => setIsFormOpen(false)} />
                </DialogContent>
            </Dialog>
        </div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Title</TableHead>
            <TableHead>Company</TableHead>
            <TableHead>Location</TableHead>
            <TableHead>Featured</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {jobs.map((job) => (
            <TableRow key={job.id}>
              <TableCell className="font-medium">{job.title}</TableCell>
              <TableCell>{job.companyName}</TableCell>
              <TableCell>{job.location}</TableCell>
              <TableCell>{job.featured ? 'Yes' : 'No'}</TableCell>
              <TableCell className="text-right">
                <Dialog>
                    <DialogTrigger asChild>
                        <Button variant="ghost" size="icon"><Edit className="h-4 w-4" /></Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[625px]">
                        <DialogHeader><DialogTitle>Edit Job</DialogTitle></DialogHeader>
                        <JobForm job={job} onFinished={() => {
                            // a bit of a hack to close dialog
                            document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
                        }} />
                    </DialogContent>
                </Dialog>
                
                <AlertDialog>
                    <AlertDialogTrigger asChild>
                        <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive">
                            <Trash2 className="h-4 w-4" />
                        </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                        <AlertDialogHeader>
                        <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                        <AlertDialogDescription>
                            This action cannot be undone. This will permanently delete the job posting.
                        </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={() => handleDelete(job.id)}>Delete</AlertDialogAction>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialog>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
