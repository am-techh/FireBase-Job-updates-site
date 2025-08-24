import { contactQueries } from "@/lib/data";
import { QueriesTable } from "@/components/admin/queries-table";

export default function ContactQueriesPage() {
    // In a real app, this would be a database call.
    const allQueries = contactQueries;

    return (
        <div>
            <h1 className="text-3xl font-bold mb-6">Contact Queries</h1>
            <p className="text-muted-foreground mb-6">
                Review messages submitted by users through the contact form.
            </p>
            <QueriesTable queries={allQueries} />
        </div>
    );
}
