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
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion"
import type { ContactQuery } from '@/lib/definitions';
import { format } from 'date-fns';

export function QueriesTable({ queries }: { queries: ContactQuery[] }) {
  if (!queries || queries.length === 0) {
    return (
        <div className="text-center py-16 border rounded-lg">
            <h2 className="text-2xl font-semibold">No Contact Queries</h2>
            <p className="mt-2 text-muted-foreground">There are currently no messages from users.</p>
        </div>
    )
  }

  return (
    <div className="border rounded-lg">
    <Accordion type="single" collapsible className="w-full">
        {queries.map((query) => (
            <AccordionItem value={query.id} key={query.id}>
                <AccordionTrigger className="px-4 hover:no-underline">
                    <div className="flex justify-between w-full items-center">
                        <div className="text-left">
                            <p className="font-semibold">{query.name}</p>
                            <p className="text-sm text-muted-foreground">{query.email}</p>
                        </div>
                        <p className="text-sm text-muted-foreground pr-4">
                            {format(new Date(query.createdAt), "PPP")}
                        </p>
                    </div>
                </AccordionTrigger>
                <AccordionContent className="px-4 pb-4">
                    <div className="p-4 bg-muted/50 rounded-md">
                        {query.message}
                    </div>
                </AccordionContent>
            </AccordionItem>
        ))}
    </Accordion>
    </div>
  );
}
