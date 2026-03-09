import React from "react";
import VendorCard from "../components/VendorCard";
import { BreadcrumbItem, Breadcrumbs, Button } from "@heroui/react";

export default function Savedvendors() {
  return (
    <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <section className="flex flex-col gap-3">
  <Breadcrumbs className="text-[var(--color-text)]">
  <BreadcrumbItem className="text-[var(--color-text)]">Dashboard</BreadcrumbItem>
  <BreadcrumbItem className="text-[var(--color-text)]">Saved vendors</BreadcrumbItem>
  </Breadcrumbs>
  <div className="flex items-center justify-between">
  <h2 className="text-[var(--color-text)] text-2xl font-semibold">Shortlist</h2>
  <Button variant="flat" className="rounded-xl bg-[var(--color-primary)]/15 text-[var(--color-primary)]">Browse marketplace</Button>
  </div>
  </section>
  <section className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
  {[{ name: 'Harbor View Venue', rating: 4.9, category: 'Venue' }, { name: 'Luna Photography', rating: 4.8, category: 'Photographer' }, { name: 'Taste & Co.', rating: 4.7, category: 'Caterer' }].map((v, idx) => (
  <VendorCard key={idx} vendor={v} />
  ))}
  </section>
      </div>
    </div>
  );
}
