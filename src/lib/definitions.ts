export type Job = {
  id: string;
  title: string;
  companyName: string;
  companyLogoUrl: string;
  location: string;
  description: string;
  experience: string;
  applyUrl: string;
  featured: boolean;
  createdAt: string;
};

export type ContactQuery = {
  id: string;
  name: string;
  email: string;
  message: string;
  createdAt: string;
};

export type SuggestedJob = {
  title: string;
  company: string;
  location: string;
  url: string;
  reasoning: string;
};

export type SuggestJobsOutput = {
  suggestedJobs: SuggestedJob[];
};
