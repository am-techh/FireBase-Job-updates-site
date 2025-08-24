'use server';

import { z } from 'zod';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';

import { jobs, contactQueries } from './data';
import type { Job, SuggestedJob } from './definitions';
import { suggestJobs } from '@/ai/flows/suggest-jobs';

// --- AUTH ACTIONS ---

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string(),
});

export async function authenticate(values: z.infer<typeof loginSchema>) {
  const parsedCredentials = loginSchema.safeParse(values);

  if (parsedCredentials.success) {
    const { email, password } = parsedCredentials.data;
    // This is a mock authentication. In a real app, you'd verify against a database.
    if (email === 'admin@jobpulse.com' && password === 'password') {
      cookies().set('jobpulse-session', 'true', { httpOnly: true, path: '/', maxAge: 60 * 60 * 24 });
      redirect('/admin');
    }
  }
  return { error: 'Invalid email or password.' };
}

export async function logout() {
  cookies().delete('jobpulse-session');
  redirect('/login');
}

// --- CONTACT FORM ACTION ---

const contactSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  message: z.string().min(10),
});

export async function submitContactQuery(values: z.infer<typeof contactSchema>) {
    const newQuery = {
        id: String(Date.now()),
        ...values,
        createdAt: new Date().toISOString(),
    };
    contactQueries.unshift(newQuery);
    revalidatePath('/admin/queries');
    return { success: true };
}


// --- JOB ACTIONS ---

const jobSchema = z.object({
  title: z.string().min(1),
  companyName: z.string().min(1),
  location: z.string().min(1),
  experience: z.string().min(1),
  description: z.string().min(1),
  applyUrl: z.string().url(),
  companyLogoUrl: z.string().url(),
  featured: z.boolean(),
});

export async function addJob(values: z.infer<typeof jobSchema>) {
    const newJob: Job = {
        id: String(Date.now()),
        ...values,
        createdAt: new Date().toISOString(),
    };
    jobs.unshift(newJob);
    revalidatePath('/admin');
    revalidatePath('/jobs');
    revalidatePath('/');
}

export async function updateJob(id: string, values: z.infer<typeof jobSchema>) {
    const jobIndex = jobs.findIndex(j => j.id === id);
    if (jobIndex > -1) {
        jobs[jobIndex] = { ...jobs[jobIndex], ...values };
        revalidatePath('/admin');
        revalidatePath(`/jobs/${id}`);
        revalidatePath('/jobs');
        revalidatePath('/');
    } else {
        throw new Error("Job not found");
    }
}

export async function deleteJob(id: string) {
    const jobIndex = jobs.findIndex(j => j.id === id);
    if (jobIndex > -1) {
        jobs.splice(jobIndex, 1);
        revalidatePath('/admin');
        revalidatePath('/jobs');
        revalidatePath('/');
    } else {
        throw new Error("Job not found");
    }
}

// --- AI ACTIONS ---

export async function fetchAiSuggestions(jobBoardData: string) {
  const result = await suggestJobs({ jobBoardData });
  return result;
}

export async function addJobFromSuggestion(job: SuggestedJob) {
    const newJobData = {
        title: job.title,
        companyName: job.company,
        location: job.location,
        experience: 'Not specified',
        description: `AI Suggested Job: ${job.reasoning}. Please update this description.`,
        applyUrl: job.url,
        companyLogoUrl: 'https://placehold.co/100x100.png',
        featured: false,
    };
    await addJob(newJobData);
}
