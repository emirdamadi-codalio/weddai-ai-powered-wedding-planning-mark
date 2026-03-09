import React from "react";
import DataTable from "../components/DataTable";
import { ArrowUpTrayIcon, PlusIcon } from "@heroicons/react/24/outline";
import { BreadcrumbItem, Breadcrumbs, Button, Chip } from "@heroui/react";

export default function Guestlist() {
  return (
    <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <section className="flex flex-col gap-3">
      <Breadcrumbs className="text-[var(--color-text)]">
      <BreadcrumbItem className="text-[var(--color-text)]">Dashboard</BreadcrumbItem>
      <BreadcrumbItem className="text-[var(--color-text)]">Guests</BreadcrumbItem>
      </Breadcrumbs>
      <div className="flex items-center justify-between">
      <h2 className="text-[var(--color-text)] text-2xl font-semibold">Guest list</h2>
      <div className="flex items-center gap-2">
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]"><PlusIcon className="w-4 h-4 text-[var(--color-text)] mr-1" />Add guest</Button>
      <Button variant="flat" className="rounded-xl bg-[var(--color-secondary)]/15 text-[var(--color-secondary)]"><ArrowUpTrayIcon className="w-4 h-4 text-[var(--color-secondary)] mr-1" />Import CSV</Button>
      </div>
      </div>
      </section>
  <section className="w-full">
  <DataTable
  ariaLabel="Guests"
  columns={[{ key: 'name', label: 'Name' }, { key: 'email', label: 'Email' }, { key: 'rsvp', label: 'RSVP' }]}
  data={[{ id: 1, name: 'Alex Smith', email: 'alex@example.com', rsvp: 'Yes' }, { id: 2, name: 'Jamie Lee', email: 'jamie@example.com', rsvp: 'No' }, { id: 3, name: 'Taylor Kim', email: 'taylor@example.com', rsvp: 'Pending' }]}
  searchPlaceholder="Search guests..."
  />
  </section>
      </div>
    </div>
  );
}
