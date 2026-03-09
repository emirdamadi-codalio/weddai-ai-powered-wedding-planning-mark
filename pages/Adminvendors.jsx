import React from "react";
import DataTable from "../components/DataTable";

export default function Adminvendors() {
  return (
    <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <section className="w-full grid grid-cols-1 lg:grid-cols-2 gap-4">
  <DataTable
  ariaLabel="Vendors"
  columns={[{ key: 'name', label: 'Vendor' }, { key: 'category', label: 'Category' }, { key: 'status', label: 'Status' }]}
  data={[{ id:1, name:'Luna Photography', category:'Photographer', status:'Active' }, { id:2, name:'Harbor View Venue', category:'Venue', status:'Pending' }]}
  searchPlaceholder="Search vendors..."
  />
  <DataTable
  ariaLabel="Reviews moderation"
  columns={[{ key: 'author', label: 'Author' }, { key: 'vendor', label: 'Vendor' }, { key: 'status', label: 'Status' }]}
  data={[{ id:1, author:'Taylor', vendor:'Luna Photography', status:'Flagged' }, { id:2, author:'Chris', vendor:'Taste & Co.', status:'Pending' }]}
  searchPlaceholder="Search reviews..."
  />
  </section>
      </div>
    </div>
  );
}
