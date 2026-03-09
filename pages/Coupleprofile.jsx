import React from "react";
import { Button, Card, CardBody, CardHeader, Chip, Input, Select, SelectItem, Switch } from "@heroui/react";

export default function Coupleprofile() {
  return (
    <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <section className="w-full grid grid-cols-1 lg:grid-cols-2 gap-4">
  <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
  <CardHeader className="p-5 pb-3">
  <h3 className="text-[var(--color-text)] font-semibold text-lg">Couple profile</h3>
  </CardHeader>
  <CardBody className="p-5 pt-0 grid grid-cols-1 md:grid-cols-2 gap-3">
  <Input label="Partner 1" classNames={{ inputWrapper: 'bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl', label: 'text-[var(--color-text)]', input: 'text-[var(--color-text)]' }} />
  <Input label="Partner 2" classNames={{ inputWrapper: 'bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl', label: 'text-[var(--color-text)]', input: 'text-[var(--color-text)]' }} />
  <Input type="date" label="Wedding date" classNames={{ inputWrapper: 'bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl', label: 'text-[var(--color-text)]', input: 'text-[var(--color-text)]' }} />
  <Select label="Style" classNames={{ trigger: 'bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl h-12', popoverContent: 'bg-[var(--color-surface)] text-[var(--color-text)]', label: 'text-[var(--color-text)]' }}>
  <SelectItem key="classic">Classic</SelectItem>
  <SelectItem key="modern">Modern</SelectItem>
  <SelectItem key="boho">Boho</SelectItem>
  </Select>
  <div className="md:col-span-2 pt-1">
  <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Save changes</Button>
  </div>
  </CardBody>
  </Card>

  <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
  <CardHeader className="p-5 pb-3">
  <h3 className="text-[var(--color-text)] font-semibold text-lg">Notifications</h3>
  </CardHeader>
  <CardBody className="p-5 pt-0 space-y-3">
  {[{ label: 'Reminders', key: 'reminders' }, { label: 'Vendor messages', key: 'messages' }, { label: 'Task updates', key: 'tasks' }].map((n) => (
  <div key={n.key} className="flex items-center justify-between p-3 rounded-xl bg-[var(--color-background)] border border-[var(--color-border)]">
  <span className="text-[var(--color-text)] text-sm">{n.label}</span>
  <Switch />
  </div>
  ))}
  <div className="pt-1">
  <Button className="rounded-xl bg-[var(--color-secondary)] text-[var(--color-text)]">Save preferences</Button>
  </div>
  </CardBody>
  </Card>
  </section>
      </div>
    </div>
  );
}
