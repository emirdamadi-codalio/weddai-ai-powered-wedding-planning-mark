import React from "react";
import BudgetSummaryCard from "../components/BudgetSummaryCard";
import StatCard from "../components/StatCard";
import VendorCard from "../components/VendorCard";
import { PlusIcon, UserIcon } from "@heroicons/react/24/outline";
import { Avatar, BreadcrumbItem, Breadcrumbs, Button, Card, CardBody, CardHeader, Chip } from "@heroui/react";

export default function Dashboard() {
  return (
    <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <section className="flex flex-col gap-3">
      <Breadcrumbs className="text-[var(--color-text)]">
      <BreadcrumbItem className="text-[var(--color-text)]">Home</BreadcrumbItem>
      <BreadcrumbItem className="text-[var(--color-text)]">Dashboard</BreadcrumbItem>
      </Breadcrumbs>
      <div className="flex items-center justify-between">
      <div className="flex items-center gap-3">
      <h2 className="text-[var(--color-text)] text-2xl font-semibold">Your planning</h2>
      <Chip size="sm" className="rounded-xl bg-[var(--color-primary)]/15 text-[var(--color-primary)]">June 15, 2026</Chip>
      </div>
      <div className="flex items-center gap-2">
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]"><PlusIcon className="w-4 h-4 text-[var(--color-text)] mr-1" />Add task</Button>
      <Button variant="flat" className="rounded-xl bg-[var(--color-secondary)]/15 text-[var(--color-secondary)]"><UserIcon className="w-4 h-4 text-[var(--color-secondary)] mr-1" />Invite guest</Button>
      </div>
      </div>
      </section>
  <section className="w-full grid grid-cols-1 md:grid-cols-3 gap-4">
      <StatCard title="Tasks completed" value="24 / 60" progress={40} chipLabel="On track" />
      <StatCard title="Guests confirmed" value="120 / 150" progress={80} chipLabel="Rising" />
      <StatCard title="Vendors booked" value="3 / 6" progress={50} chipLabel="Halfway" />
      <div className="md:col-span-2">
      <BudgetSummaryCard allocated={15000} spent={7800} onViewDetails={() => {}} />
      </div>
      <StatCard title="Days to go" value="180" />
      </section>
  <section className="w-full grid grid-cols-1 lg:grid-cols-2 gap-4">
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-5 pb-3 flex items-center justify-between">
      <h3 className="text-[var(--color-text)] font-semibold text-lg">Upcoming appointments</h3>
      <Button size="sm" className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Schedule</Button>
      </CardHeader>
      <CardBody className="p-5 pt-0 space-y-4">
      {[{ name: 'Harbor View Venue', date: 'Tue, 10 AM' }, { name: 'Luna Photography', date: 'Fri, 2 PM' }].map((a, idx) => (
      <div key={idx} className="flex items-center justify-between">
      <div className="flex items-center gap-3">
      <Avatar name={a.name} className="w-8 h-8 text-[var(--color-text)]" />
      <div className="flex flex-col">
      <span className="text-[var(--color-text)] text-sm font-medium">{a.name}</span>
      <span className="text-[var(--color-text)] text-xs opacity-80">{a.date}</span>
      </div>
      </div>
      <div className="flex items-center gap-2">
      <Button size="sm" variant="flat" className="rounded-xl bg-[var(--color-secondary)]/15 text-[var(--color-secondary)]">Join</Button>
      </div>
      </div>
      ))}
      </CardBody>
      </Card>

      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-5 pb-3 flex items-center justify-between">
      <h3 className="text-[var(--color-text)] font-semibold text-lg">Saved vendors</h3>
      <Button size="sm" variant="flat" className="rounded-xl bg-[var(--color-primary)]/15 text-[var(--color-primary)]">Browse</Button>
      </CardHeader>
      <CardBody className="p-5 pt-0 grid grid-cols-1 md:grid-cols-2 gap-4">
      {[{ name: 'Harbor View Venue', rating: 4.9, category: 'Venue' }, { name: 'Luna Photography', rating: 4.8, category: 'Photographer' }].map((v, idx) => (
      <VendorCard key={idx} vendor={v} />
      ))}
      </CardBody>
      </Card>
      </section>
      </div>
    </div>
  );
}
