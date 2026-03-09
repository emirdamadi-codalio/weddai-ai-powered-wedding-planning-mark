import React from "react";
import VendorCard from "../components/VendorCard";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { BreadcrumbItem, Breadcrumbs, Button, Checkbox, Chip, Input, Pagination, Select, SelectItem } from "@heroui/react";

export default function Photographers() {
  return (
    <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <section className="flex flex-col gap-4">
      <Breadcrumbs className="text-[var(--color-text)]">
      <BreadcrumbItem className="text-[var(--color-text)]">Marketplace</BreadcrumbItem>
      <BreadcrumbItem className="text-[var(--color-text)]">Photographers</BreadcrumbItem>
      </Breadcrumbs>
      <div className="flex flex-wrap items-center gap-2">
      <Input aria-label="Search photographers" placeholder="Search photographers..." classNames={{ inputWrapper: 'bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl', input: 'text-[var(--color-text)] placeholder:text-subtle' }} startContent={<MagnifyingGlassIcon className="w-4 h-4 text-[var(--color-text)]" />} />
      <Select label="Style" classNames={{ trigger: 'bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl h-12', popoverContent: 'bg-[var(--color-surface)] text-[var(--color-text)]' }}>
      <SelectItem key="classic">Classic</SelectItem>
      <SelectItem key="documentary">Documentary</SelectItem>
      </Select>
      <Checkbox classNames={{ label: 'text-[var(--color-text)]' }}><span className="text-[var(--color-text)]">Has portfolio</span></Checkbox>
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Apply</Button>
      </div>
      </section>
  <section className="w-full space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {[{ name: 'Luna Photography', rating: 4.8, category: 'Photographer' }, { name: 'Sunset Studio', rating: 4.7, category: 'Photographer' }, { name: 'Frame & Co.', rating: 4.9, category: 'Photographer' }].map((v, idx) => (
      <VendorCard key={idx} vendor={v} />
      ))}
      </div>
      <div className="flex justify-end">
      <Pagination total={6} initialPage={1} className="text-[var(--color-text)]" />
      </div>
      </section>
      </div>
    </div>
  );
}
