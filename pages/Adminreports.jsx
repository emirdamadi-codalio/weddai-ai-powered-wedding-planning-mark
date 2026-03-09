import React from "react";
import DataTable from "../components/DataTable";
import { BreadcrumbItem, Breadcrumbs, Button, Card, CardBody, CardHeader, Chip, Select, SelectItem } from "@heroui/react";

export default function Adminreports() {
  return (
    <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <section className="flex flex-col gap-3">
  <Breadcrumbs className="text-[var(--color-text)]">
  <BreadcrumbItem className="text-[var(--color-text)]">Admin</BreadcrumbItem>
  <BreadcrumbItem className="text-[var(--color-text)]">Reports</BreadcrumbItem>
  </Breadcrumbs>
  <div className="flex items-center justify-between">
  <h2 className="text-[var(--color-text)] text-2xl font-semibold">Analytics</h2>
  <div className="flex items-center gap-2">
  <Select label="Period" classNames={{ trigger: 'bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl h-12', popoverContent: 'bg-[var(--color-surface)] text-[var(--color-text)]' }}>
  <SelectItem key="7d">Last 7 days</SelectItem>
  <SelectItem key="30d">Last 30 days</SelectItem>
  <SelectItem key="12m">Last 12 months</SelectItem>
  </Select>
  <Button className="rounded-xl bg-[var(--color-secondary)] text-[var(--color-text)]">Export</Button>
  </div>
  </div>
  </section>
  <section className="w-full space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {[{ title:'MRR', value:'$42,300' }, { title:'New users', value:'1,240' }, { title:'Churn', value:'2.1%' }].map((k, i) => (
      <Card key={i} className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl p-4">
      <CardHeader className="p-0 pb-2">
      <h4 className="text-[var(--color-text)] text-sm font-medium">{k.title}</h4>
      </CardHeader>
      <CardBody className="p-0">
      <p className="text-[var(--color-text)] text-2xl font-semibold">{k.value}</p>
      </CardBody>
      </Card>
      ))}
      </div>
      <DataTable
      ariaLabel="Revenue"
      columns={[{ key: 'month', label: 'Month' }, { key: 'revenue', label: 'Revenue' }, { key: 'growth', label: 'Growth' }]}
      data={[{ id:1, month:'Jan', revenue:'$10,000', growth:'+5%' }, { id:2, month:'Feb', revenue:'$12,000', growth:'+20%' }]}
      searchPlaceholder="Search months..."
      />
      </section>
      </div>
    </div>
  );
}
