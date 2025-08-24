import { jobs } from "@/lib/data";
import { JobsTable } from "@/components/admin/jobs-table";

export default function AdminDashboardPage() {
    // In a real app, this would be a database call.
    const allJobs = jobs;

    return (
        <div>
            <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>
            <JobsTable jobs={allJobs} />
        </div>
    );
}
