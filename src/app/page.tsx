import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { jobs } from '@/lib/data';
import { JobCard } from '@/components/job-card';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';

export default function HomePage() {
  const featuredJobs = jobs.filter(job => job.featured).slice(0, 4);

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <section className="relative w-full py-20 md:py-32 lg:py-40 bg-card">
          <div className="container mx-auto text-center px-4 md:px-6">
            <div className="max-w-3xl mx-auto space-y-4">
              <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl text-primary">
                Find Your Dream Job Today
              </h1>
              <p className="text-lg text-muted-foreground md:text-xl">
                JobPulse connects talented professionals with innovative companies. Your next career move is just a click away.
              </p>
            </div>
            <div className="mt-8">
              <Button asChild size="lg">
                <Link href="/jobs">Browse All Jobs</Link>
              </Button>
            </div>
          </div>
        </section>

        <section className="py-12 md:py-24 lg:py-32">
          <div className="container mx-auto px-4 md:px-6">
            <h2 className="text-3xl font-bold tracking-tighter text-center mb-12">Featured Jobs</h2>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-2">
              {featuredJobs.map((job) => (
                <JobCard key={job.id} job={job} />
              ))}
            </div>
            <div className="mt-12 text-center">
              <Button asChild variant="outline">
                <Link href="/jobs">View More</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
