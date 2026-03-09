import React from "react";
import { Avatar, BreadcrumbItem, Breadcrumbs, Button, Card, CardBody, CardHeader, Chip } from "@heroui/react";

export default function Profile() {
  return (
    <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <section className="flex flex-col gap-3">
  <Breadcrumbs className="text-[var(--color-text)]">
  <BreadcrumbItem className="text-[var(--color-text)]">Home</BreadcrumbItem>
  <BreadcrumbItem className="text-[var(--color-text)]">Profile</BreadcrumbItem>
  </Breadcrumbs>
  <div className="flex items-center justify-between">
  <div className="flex items-center gap-3">
  <Avatar name="You" className="w-10 h-10 text-[var(--color-text)]" />
  <div>
  <h2 className="text-[var(--color-text)] text-2xl font-semibold">Your profile</h2>
  <p className="text-[var(--color-text)] text-sm opacity-80">Manage account details and preferences</p>
  </div>
  </div>
  <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Edit profile</Button>
  </div>
  </section>
  <section className="w-full grid grid-cols-1 md:grid-cols-2 gap-4">
  <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
  <CardHeader className="p-5 pb-3">
  <h3 className="text-[var(--color-text)] font-semibold text-lg">Profile overview</h3>
  </CardHeader>
  <CardBody className="p-5 pt-0 space-y-2">
  <div className="flex items-center justify-between text-sm">
  <span className="text-[var(--color-text)]">Role</span>
  <Chip size="sm" className="rounded-xl bg-[var(--color-secondary)]/15 text-[var(--color-secondary)]">Couple</Chip>
  </div>
  <div className="flex items-center justify-between text-sm">
  <span className="text-[var(--color-text)]">Email</span>
  <span className="text-[var(--color-text)]">you@example.com</span>
  </div>
  <div className="pt-2">
  <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Go to couple profile</Button>
  </div>
  </CardBody>
  </Card>

  <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
  <CardHeader className="p-5 pb-3">
  <h3 className="text-[var(--color-text)] font-semibold text-lg">Subscription</h3>
  </CardHeader>
  <CardBody className="p-5 pt-0 space-y-2">
  <div className="flex items-center justify-between text-sm">
  <span className="text-[var(--color-text)]">Plan</span>
  <Chip size="sm" className="rounded-xl bg-[var(--color-primary)]/15 text-[var(--color-primary)]">Free</Chip>
  </div>
  <div className="flex items-center justify-between text-sm">
  <span className="text-[var(--color-text)]">Status</span>
  <span className="text-[var(--color-text)]">Active</span>
  </div>
  <div className="pt-2">
  <Button className="rounded-xl bg-[var(--color-secondary)] text-[var(--color-text)]">Manage plan</Button>
  </div>
  </CardBody>
  </Card>
  </section>
      </div>
    </div>
  );
}
