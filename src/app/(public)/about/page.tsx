import { Briefcase, Users, Target } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="container py-12 md:py-24">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold tracking-tight text-primary">About JobPulse</h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
          We are dedicated to revolutionizing the job search experience by leveraging technology to connect talent with opportunity seamlessly.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 text-center">
        <div className="p-8 bg-card rounded-lg shadow-sm">
          <div className="flex justify-center mb-4">
            <div className="bg-primary/10 text-primary p-4 rounded-full">
              <Target className="h-8 w-8" />
            </div>
          </div>
          <h2 className="text-2xl font-semibold mb-2">Our Mission</h2>
          <p className="text-muted-foreground">
            To empower professionals by providing a comprehensive, user-friendly platform that simplifies the job search and application process.
          </p>
        </div>

        <div className="p-8 bg-card rounded-lg shadow-sm">
          <div className="flex justify-center mb-4">
            <div className="bg-primary/10 text-primary p-4 rounded-full">
                <Briefcase className="h-8 w-8" />
            </div>
          </div>
          <h2 className="text-2xl font-semibold mb-2">Our Vision</h2>
          <p className="text-muted-foreground">
            To become the leading destination for job seekers and employers, known for our innovative AI-powered tools and commitment to quality listings.
          </p>
        </div>

        <div className="p-8 bg-card rounded-lg shadow-sm">
          <div className="flex justify-center mb-4">
            <div className="bg-primary/10 text-primary p-4 rounded-full">
              <Users className="h-8 w-8" />
            </div>
          </div>
          <h2 className="text-2xl font-semibold mb-2">Our Team</h2>
          <p className="text-muted-foreground">
            We are a passionate team of developers, designers, and recruiters working together to build the future of employment technology.
          </p>
        </div>
      </div>
    </div>
  );
}
