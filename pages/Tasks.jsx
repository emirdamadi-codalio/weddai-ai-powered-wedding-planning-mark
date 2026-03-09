import React from "react";
import TaskItem from "../components/TaskItem";
import { PlusIcon } from "@heroicons/react/24/outline";
import { BreadcrumbItem, Breadcrumbs, Button, Chip, Input, Select, SelectItem } from "@heroui/react";

export default function Tasks() {
  return (
    <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <section className="flex flex-col gap-3">
      <Breadcrumbs className="text-[var(--color-text)]">
      <BreadcrumbItem className="text-[var(--color-text)]">Dashboard</BreadcrumbItem>
      <BreadcrumbItem className="text-[var(--color-text)]">Tasks</BreadcrumbItem>
      </Breadcrumbs>
      <div className="flex items-center justify-between">
      <h2 className="text-[var(--color-text)] text-2xl font-semibold">Checklist</h2>
      <div className="flex items-center gap-2">
      <Select label="Filter" classNames={{ trigger: 'bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl h-12', popoverContent: 'bg-[var(--color-surface)] text-[var(--color-text)]' }}>
      <SelectItem key="all">All</SelectItem>
      <SelectItem key="open">Open</SelectItem>
      <SelectItem key="done">Done</SelectItem>
      </Select>
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]"><PlusIcon className="w-4 h-4 text-[var(--color-text)] mr-1" />Add task</Button>
      </div>
      </div>
      </section>
  <section className="w-full space-y-4">
      <div className="flex items-center gap-2">
      <Input aria-label="Quick add" placeholder="Add a new task..." classNames={{ inputWrapper: 'bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl', input: 'text-[var(--color-text)] placeholder:text-subtle' }} />
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Add</Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
      {[{ title: 'Book venue tour', done: false, tag: 'Venue' }, { title: 'Shortlist photographers', done: true, tag: 'Photo' }, { title: 'Draft guest list', done: false, tag: 'Guests' }].map((t, idx) => (
      <TaskItem key={idx} task={t} />
      ))}
      </div>
      </section>
      </div>
    </div>
  );
}
