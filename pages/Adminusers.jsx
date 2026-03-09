import React from "react";
import DataTable from "../components/DataTable";

export default function Adminusers() {
  return (
    <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <section className="w-full grid grid-cols-1 lg:grid-cols-2 gap-4">
  <DataTable
  ariaLabel="Users"
  columns={[{ key: 'name', label: 'Name' }, { key: 'email', label: 'Email' }, { key: 'role', label: 'Role' }]}
  data={[{ id:1, name:'Alex Smith', email:'alex@example.com', role:'Admin' }, { id:2, name:'Jamie Lee', email:'jamie@example.com', role:'User' }]}
  searchPlaceholder="Search users..."
  />
  <DataTable
  ariaLabel="Roles"
  columns={[{ key: 'role', label: 'Role' }, { key: 'count', label: 'Users' }]}
  data={[{ id:1, role:'Admin', count: 12 }, { id:2, role:'Vendor', count: 540 }, { id:3, role:'User', count: 11900 }]}
  searchPlaceholder="Search roles..."
  />
  </section>
      </div>
    </div>
  );
}
