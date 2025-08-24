import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { jobs } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Briefcase, Building2, ExternalLink, MapPin } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function JobDetailsPage({ params }: { params: { id: string } }) {
  const job = jobs.find((j) => j.id === params.id);

  if (!job) {
    notFound();
  }

  return (
    <div className="container py-12 md:py-16">
      <div className="mb-8">
        <Button variant="ghost" asChild>
          <Link href="/jobs">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Jobs
          </Link>
        </Button>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
            <Card>
                <CardHeader>
                    <div className="flex items-start gap-4">
                        <Image
                            src={job.companyLogoUrl}
                            alt={`${job.companyName} logo`}
                            width={80}
                            height={80}
                            className="rounded-xl border bg-muted"
                        />
                        <div>
                            <h1 className="text-3xl font-bold">{job.title}</h1>
                            <p className="text-xl text-muted-foreground">{job.companyName}</p>
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="mb-6 space-x-2">
                        <Badge variant="secondary" className="text-sm">
                            <MapPin className="mr-1.5 h-4 w-4" /> {job.location}
                        </Badge>
                        <Badge variant="secondary" className="text-sm">
                            <Briefcase className="mr-1.5 h-4 w-4" /> {job.experience}
                        </Badge>
                    </div>

                    <h2 className="text-2xl font-semibold mb-4 border-t pt-6">Job Description</h2>
                    <div className="prose dark:prose-invert max-w-none text-foreground">
                        <p>{job.description}</p>
                    </div>
                </CardContent>
            </Card>
        </div>
        <div className="md:col-span-1">
          <Card className="sticky top-24">
            <CardHeader>
              <CardTitle>Apply Now</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                Ready to take the next step? Apply on the company's website.
              </p>
              <Button asChild className="w-full bg-accent hover:bg-accent/90">
                <a href={job.applyUrl} target="_blank" rel="noopener noreferrer">
                  Apply on Company Site <ExternalLink className="ml-2 h-4 w-4" />
                </a>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
