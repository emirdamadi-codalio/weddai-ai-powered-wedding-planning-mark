import React from "react";
import { BreadcrumbItem, Breadcrumbs, Button, Card, CardBody, CardHeader, Chip } from "@heroui/react";

export default function Admin() {
  return (
    <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <section className="flex flex-col gap-3">
  <Breadcrumbs className="text-[var(--color-text)]">
  <BreadcrumbItem className="text-[var(--color-text)]">Home</BreadcrumbItem>
  <BreadcrumbItem className="text-[var(--color-text)]">Admin</BreadcrumbItem>
  </Breadcrumbs>
  <h2 className="text-[var(--color-text)] text-2xl font-semibold">Admin overview</h2>
  </section>
  <section className="w-full grid grid-cols-1 lg:grid-cols-3 gap-4">
  <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
  <CardHeader className="p-5 pb-3">
  <h3 className="text-[var(--color-text)] font-semibold text-lg">Platform stats</h3>
  </CardHeader>
  <CardBody className="p-5 pt-0 space-y-2">
  <div className="flex items-center justify-between text-sm"><span className="text-[var(--color-text)]">Users</span><span className="text-[var(--color-text)]">12,450</span></div>
  <div className="flex items-center justify-between text-sm"><span className="text-[var(--color-text)]">Vendors</span><span className="text-[var(--color-text)]">2,140</span></div>
  <div className="flex items-center justify-between text-sm"><span className="text-[var(--color-text)]">Active subs</span><span className="text-[var(--color-text)]">3,210</span></div>
  </CardBody>
  </Card>
  <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
  <CardHeader className="p-5 pb-3 flex items-center justify-between">
  <h3 className="text-[var(--color-text)] font-semibold text-lg">Moderation queue</h3>
  <Button size="sm" className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Approve all</Button>
  </CardHeader>
  <CardBody className="p-5 pt-0 space-y-3">
  {[{ id:1, text:'New review flagged' }, { id:2, text:'Vendor update pending' }].map((m) => (
  <div key={m.id} className="flex items-center justify-between p-3 rounded-xl bg-[var(--color-background)] border border-[var(--color-border)]">
  <span className="text-[var(--color-text)] text-sm">{m.text}</span>
  <div className="flex items-center gap-2">
  <Button size="sm" variant="flat" className="rounded-xl bg-[var(--color-primary)]/15 text-[var(--color-primary)]">Approve</Button>
  <Button size="sm" variant="flat" className="rounded-xl bg-[var(--color-accent)]/10 text-[var(--color-accent)]">Reject</Button>
  </div>
  </div>
  ))}
  </CardBody>
  </Card>
  <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
  <CardHeader className="p-5 pb-3">
  <h3 className="text-[var(--color-text)] font-semibold text-lg">System activity</h3>
  </CardHeader>
  <CardBody className="p-5 pt-0 space-y-2">
  {["Subscriptions renewed", "Vendor payout processed", "New users joined"].map((t, idx) => (
  <div key={idx} className="text-[var(--color-text)] text-sm">• {t}</div>
  ))}
  </CardBody>
  </Card>
  </section>

      </div>
    </div>
  );
}
