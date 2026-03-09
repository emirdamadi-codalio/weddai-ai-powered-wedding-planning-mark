
        import React, { useMemo, useState } from "react";
import { Table, TableHeader, TableColumn, TableBody, TableRow, TableCell, Pagination, Button, Input, Select, SelectItem } from "@heroui/react";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
        export default function DataTable({ ariaLabel = 'Data table', columns = [], data = [], renderCell, sortKey, onAdd, searchPlaceholder = 'Search...' }) {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [sort, setSort] = useState({ key: sortKey || (columns?.[0]?.key || ""), dir: "asc" });

  const filtered = useMemo(() => {
  const q = search.trim().toLowerCase();
  if (!q) return data || [];
  return (data || []).filter((row) => Object.values(row).some((v) => String(v).toLowerCase().includes(q)));
  }, [search, data]);

  const sorted = useMemo(() => {
  const arr = [...filtered];
  if (!sort.key) return arr;
  arr.sort((a,b) => {
  const av = a[sort.key];
  const bv = b[sort.key];
  if (av === bv) return 0;
  if (sort.dir === "asc") return av > bv ? 1 : -1;
  return av < bv ? 1 : -1;
  });
  return arr;
  }, [filtered, sort]);

  const pagedData = useMemo(() => {
  const start = (page - 1) * rowsPerPage;
  return sorted.slice(start, start + rowsPerPage);
  }, [sorted, page, rowsPerPage]);

  function handleSort(key) {
  setSort((s) => s.key === key ? { key, dir: s.dir === "asc" ? "desc" : "asc" } : { key, dir: "asc" });
  }
        return (
            <section className="w-full flex flex-col gap-3">
    <div className="flex flex-wrap items-center justify-between gap-2">
    <Input
    aria-label="Search"
    value={search}
    onValueChange={setSearch}
    placeholder={searchPlaceholder}
    classNames={{
    inputWrapper: "input-focus-primary bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl",
    input: "text-[var(--color-text)] placeholder:text-subtle"
    }}
    startContent={<MagnifyingGlassIcon className="w-4 h-4 text-[var(--color-text)]" />}
    />
    <div className="flex items-center gap-2">
    <Select
    label="Rows"
    selectedKeys={[String(rowsPerPage)]}
    onSelectionChange={(keys) => { const k = Array.from(keys)[0]; if (k) setRowsPerPage(Number(k)); }}
    classNames={{ trigger: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl h-12", popoverContent: "bg-[var(--color-surface)] text-[var(--color-text)]" }}
    >
    {[5,10,20,50].map(n => <SelectItem key={String(n)}>{n}</SelectItem>)}
    </Select>
    {onAdd && <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]" onPress={onAdd}>Add</Button>}
    </div>
    </div>

    <Table aria-label={ariaLabel} className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
    <TableHeader>
    {columns.map(col => (
    <TableColumn key={col.key} className="text-[var(--color-text)]" onClick={() => handleSort(col.key)}>
    <span className="text-[var(--color-text)] text-xs font-semibold">{col.label}</span>
    </TableColumn>
    ))}
    </TableHeader>
    <TableBody emptyContent={<span className="text-[var(--color-text)] text-sm">No data</span>}>
    {pagedData.map((row, idx) => (
    <TableRow key={row.id || idx}>
    {columns.map(col => (
    <TableCell key={col.key} className="text-[var(--color-text)] text-sm">{renderCell ? renderCell(row, col) : row[col.key]}</TableCell>
    ))}
    </TableRow>
    ))}
    </TableBody>
    </Table>

    <div className="flex items-center justify-end">
    <Pagination
    total={Math.max(1, Math.ceil(filtered.length / rowsPerPage))}
    page={page}
    onChange={setPage}
    className="text-[var(--color-text)]"
    />
    </div>
    </section>
        );
        }
