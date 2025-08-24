import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import type { Job } from '@/lib/definitions';
import { MapPin, Building2, Briefcase } from 'lucide-react';

export function JobCard({ job }: { job: Job }) {
  return (
    <Card className="flex flex-col h-full hover:shadow-lg transition-shadow duration-300">
      <CardHeader className="flex flex-row items-start gap-4">
        <Image
          src={job.companyLogoUrl}
          alt={`${job.companyName} logo`}
          width={64}
          height={64}
          className="rounded-lg border bg-muted"
        />
        <div className="flex-grow">
          <CardTitle className="text-xl">{job.title}</CardTitle>
          <CardDescription className="text-base">{job.companyName}</CardDescription>
        </div>
      </CardHeader>
      <CardContent className="flex-grow space-y-2">
        <div className="flex items-center text-muted-foreground">
            <MapPin className="mr-2 h-4 w-4" />
            <span>{job.location}</span>
        </div>
        <div className="flex items-center text-muted-foreground">
            <Briefcase className="mr-2 h-4 w-4" />
            <span>{job.experience} experience</span>
        </div>
      </CardContent>
      <CardFooter className="flex justify-between items-center">
        {job.featured && <Badge>Featured</Badge>}
        <Button asChild className="ml-auto">
          <Link href={`/jobs/${job.id}`}>View Details</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
