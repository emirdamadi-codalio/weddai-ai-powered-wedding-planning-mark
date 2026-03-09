
        import React, { useMemo, useState } from "react";
import { Input, Select, SelectItem, Checkbox, Button, Chip } from "@heroui/react";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
        export default function FilterSidebar({ onSearch, onFilterChange, onReset }) {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [priceRange, setPriceRange] = useState("");
  const [onlyAvailable, setOnlyAvailable] = useState(false);

  const categories = useMemo(() => [
  { key: "venues", label: "Venues" },
  { key: "photographers", label: "Photographers" },
  { key: "caterers", label: "Caterers" },
  { key: "planners", label: "Planners" }
  ], []);

  const prices = useMemo(() => [
  { key: "$", label: "$ Budget" },
  { key: "$$", label: "$$ Mid" },
  { key: "$$$", label: "$$$ Premium" }
  ], []);
        return (
            <aside className="w-full md:w-72 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl p-4 flex flex-col gap-4">
    <h3 className="text-[var(--color-text)] font-semibold text-base">Filters</h3>
    <Input
    aria-label="Search"
    value={search}
    onValueChange={(v) => { setSearch(v); onSearch?.(v); }}
    placeholder="Search vendors..."
    classNames={{
    inputWrapper: "input-focus-primary bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl",
    input: "text-[var(--color-text)] placeholder:text-subtle",
    label: "text-[var(--color-text)]"
    }}
    startContent={<MagnifyingGlassIcon className="w-4 h-4 text-[var(--color-text)]" />}
    />
    <Select
    label="Category"
    selectedKeys={selectedCategory ? [selectedCategory] : []}
    onSelectionChange={(keys) => { const sel1 = Array.from(keys)[0] || ""; setSelectedCategory(sel1); onFilterChange?.({ category: sel1, price: priceRange, onlyAvailable }); }}
    classNames={{
    trigger: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl h-12",
    popoverContent: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl",
    label: "text-[var(--color-text)]"
    }}
    >
    {categories.map((c) => (
    <SelectItem key={c.key}>{c.label}</SelectItem>
    ))}
    </Select>
    <Select
    label="Price range"
    selectedKeys={priceRange ? [priceRange] : []}
    onSelectionChange={(keys) => { const sel2 = Array.from(keys)[0] || ""; setPriceRange(sel2); onFilterChange?.({ category: selectedCategory, price: sel2, onlyAvailable }); }}
    classNames={{
    trigger: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl h-12",
    popoverContent: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl",
    label: "text-[var(--color-text)]"
    }}
    >
    {prices.map((p) => (
    <SelectItem key={p.key}>{p.label}</SelectItem>
    ))}
    </Select>
    <Checkbox
    isSelected={onlyAvailable}
    onValueChange={(v) => { setOnlyAvailable(v); onFilterChange?.({ category: selectedCategory, price: priceRange, onlyAvailable: v }); }}
    classNames={{ label: "text-[var(--color-text)]" }}
    >
    <span className="text-[var(--color-text)]">Only available</span>
    </Checkbox>
    <div className="flex flex-wrap gap-2">
    <Chip size="sm" className="rounded-xl bg-[var(--color-primary)]/15 text-[var(--color-primary)]">Top rated</Chip>
    <Chip size="sm" className="rounded-xl bg-[var(--color-secondary)]/15 text-[var(--color-secondary)]">Verified</Chip>
    </div>
    <div className="mt-2 flex gap-2">
    <Button className="flex-1 rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]" onPress={() => onFilterChange?.({ category: selectedCategory, price: priceRange, onlyAvailable })}>Apply</Button>
    <Button variant="flat" className="rounded-xl bg-[var(--color-accent)]/10 text-[var(--color-accent)]" onPress={() => { setSearch(""); setSelectedCategory(""); setPriceRange(""); setOnlyAvailable(false); onReset?.(); }}>Reset</Button>
    </div>
    </aside>
        );
        }
