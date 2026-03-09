import React from "react";
import DataTable from "../components/DataTable";
import { ArrowDownTrayIcon, PlusIcon } from "@heroicons/react/24/outline";
import { BreadcrumbItem, Breadcrumbs, Button, Card, CardBody, CardHeader, Chip, Progress } from "@heroui/react";

export default function Budget() {
  return (
    <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <section className="flex flex-col gap-3">
      <Breadcrumbs className="text-[var(--color-text)]">
      <BreadcrumbItem className="text-[var(--color-text)]">Dashboard</BreadcrumbItem>
      <BreadcrumbItem className="text-[var(--color-text)]">Budget</BreadcrumbItem>
      </Breadcrumbs>
      <div className="flex items-center justify-between">
      <h2 className="text-[var(--color-text)] text-2xl font-semibold">Budget</h2>
      <div className="flex items-center gap-2">
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]"><PlusIcon className="w-4 h-4 text-[var(--color-text)] mr-1" />Add item</Button>
      <Button variant="flat" className="rounded-xl bg-[var(--color-secondary)]/15 text-[var(--color-secondary)]"><ArrowDownTrayIcon className="w-4 h-4 text-[var(--color-secondary)] mr-1" />Export</Button>
      </div>
      </div>
      </section>
  <section className="w-full grid grid-cols-1 lg:grid-cols-3 gap-4">
      <Card className="lg:col-span-1 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-5 pb-3">
      <h3 className="text-[var(--color-text)] font-semibold text-lg">Summary</h3>
      </CardHeader>
      <CardBody className="p-5 pt-0 space-y-3">
      <div className="flex items-center justify-between">
      <span className="text-[var(--color-text)] text-sm">Allocated</span>
      <span className="text-[var(--color-text)] text-sm font-medium">$15,000</span>
      </div>
      <div className="flex items-center justify-between">
      <span className="text-[var(--color-text)] text-sm">Spent</span>
      <span className="text-[var(--color-text)] text-sm font-medium">$7,800</span>
      </div>
      <Progress value={52} classNames={{ indicator: 'bg-[var(--color-primary)]', track: 'bg-[var(--color-border)]' }} />
      </CardBody>
      </Card>

      <div className="lg:col-span-2">
      <DataTable
      ariaLabel="Budget items"
      columns={[{ key: 'category', label: 'Category' }, { key: 'allocated', label: 'Allocated' }, { key: 'spent', label: 'Spent' }]}
      data={[{ id: 1, category: 'Venue', allocated: '$6,000', spent: '$4,500' }, { id: 2, category: 'Photography', allocated: '$2,500', spent: '$1,800' }, { id: 3, category: 'Catering', allocated: '$4,000', spent: '$1,200' }]}
      searchPlaceholder="Search categories..."
      />
      </div>
      </section>
      </div>
    </div>
  );
}
