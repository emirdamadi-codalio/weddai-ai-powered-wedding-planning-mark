import React from "react";
import { Button, Card, CardBody, CardHeader, Chip, Input, Modal, ModalBody, ModalContent, ModalFooter, ModalHeader, Select, SelectItem, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow } from "@heroui/react";

export default function Vendorprofile() {
  return (
    <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <section className="w-full grid grid-cols-1 lg:grid-cols-3 gap-4">
  <Card className="lg:col-span-1 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
  <CardHeader className="p-5 pb-3">
  <h3 className="text-[var(--color-text)] font-semibold text-lg">Business profile</h3>
  </CardHeader>
  <CardBody className="p-5 pt-0 space-y-3">
  <Input label="Business name" classNames={{ inputWrapper: 'bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl', label: 'text-[var(--color-text)]', input: 'text-[var(--color-text)]' }} />
  <Input label="Location" classNames={{ inputWrapper: 'bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl', label: 'text-[var(--color-text)]', input: 'text-[var(--color-text)]' }} />
  <Select label="Category" classNames={{ trigger: 'bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl h-12', popoverContent: 'bg-[var(--color-surface)] text-[var(--color-text)]', label: 'text-[var(--color-text)]' }}>
  <SelectItem key="venue">Venue</SelectItem>
  <SelectItem key="photographer">Photographer</SelectItem>
  <SelectItem key="caterer">Caterer</SelectItem>
  <SelectItem key="planner">Planner</SelectItem>
  </Select>
  <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Save</Button>
  </CardBody>
  </Card>

  <Card className="lg:col-span-2 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
  <CardHeader className="p-5 pb-3 flex items-center justify-between">
  <h3 className="text-[var(--color-text)] font-semibold text-lg">Portfolio</h3>
  <Button size="sm" className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Add item</Button>
  </CardHeader>
  <CardBody className="p-5 pt-0">
  <Table aria-label="Portfolio items" className="rounded-2xl">
  <TableHeader>
  <TableColumn className="text-[var(--color-text)]">TITLE</TableColumn>
  <TableColumn className="text-[var(--color-text)]">DATE</TableColumn>
  <TableColumn className="text-[var(--color-text)]">ACTIONS</TableColumn>
  </TableHeader>
  <TableBody>
  {[{ id:1, title: 'Seaside wedding', date: '2025-09-10' }].map((i) => (
  <TableRow key={i.id}>
  <TableCell className="text-[var(--color-text)]">{i.title}</TableCell>
  <TableCell className="text-[var(--color-text)]">{i.date}</TableCell>
  <TableCell>
  <div className="flex items-center gap-2">
  <Button size="sm" variant="flat" className="rounded-xl bg-[var(--color-primary)]/15 text-[var(--color-primary)]">Edit</Button>
  <Button size="sm" variant="flat" className="rounded-xl bg-[var(--color-accent)]/10 text-[var(--color-accent)]">Delete</Button>
  </div>
  </TableCell>
  </TableRow>
  ))}
  </TableBody>
  </Table>
  </CardBody>
  </Card>

  <Card className="lg:col-span-2 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
  <CardHeader className="p-5 pb-3">
  <h3 className="text-[var(--color-text)] font-semibold text-lg">Contracts & payments</h3>
  </CardHeader>
  <CardBody className="p-5 pt-0">
  <Table aria-label="Contracts" className="rounded-2xl">
  <TableHeader>
  <TableColumn className="text-[var(--color-text)]">CLIENT</TableColumn>
  <TableColumn className="text-[var(--color-text)]">AMOUNT</TableColumn>
  <TableColumn className="text-[var(--color-text)]">STATUS</TableColumn>
  </TableHeader>
  <TableBody>
  {[{ id:1, client: 'Alex & Jamie', amount: '$2,500', status: 'Pending' }].map((c) => (
  <TableRow key={c.id}>
  <TableCell className="text-[var(--color-text)]">{c.client}</TableCell>
  <TableCell className="text-[var(--color-text)]">{c.amount}</TableCell>
  <TableCell className="text-[var(--color-text)]">{c.status}</TableCell>
  </TableRow>
  ))}
  </TableBody>
  </Table>
  </CardBody>
  </Card>

  <Card className="lg:col-span-1 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
  <CardHeader className="p-5 pb-3 flex items-center justify-between">
  <h3 className="text-[var(--color-text)] font-semibold text-lg">Upcoming appointments</h3>
  <Button size="sm" className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Confirm</Button>
  </CardHeader>
  <CardBody className="p-5 pt-0 space-y-3">
  {[{ name: 'Taylor Kim', date: 'Thu, 3 PM' }].map((a, idx) => (
  <div key={idx} className="flex items-center justify-between p-3 rounded-xl bg-[var(--color-background)] border border-[var(--color-border)]">
  <span className="text-[var(--color-text)] text-sm">{a.name}</span>
  <span className="text-[var(--color-text)] text-xs opacity-80">{a.date}</span>
  </div>
  ))}
  </CardBody>
  </Card>
  </section>
      </div>
    </div>
  );
}
