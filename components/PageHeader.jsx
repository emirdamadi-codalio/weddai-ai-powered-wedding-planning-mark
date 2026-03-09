
        import React from "react";
import { Breadcrumbs, BreadcrumbItem, Button, Chip } from "@heroui/react";
import { ChevronRightIcon } from "@heroicons/react/24/outline";
        export default function PageHeader({ title, breadcrumbs = [], actions = [], badge }) {
        return (
            <header className="w-full flex flex-col gap-3">
    <Breadcrumbs separator={<ChevronRightIcon className="w-4 h-4 text-[var(--color-text)]" />} className="text-[var(--color-text)]">
    {breadcrumbs?.map((bc, idx) => (
    <BreadcrumbItem key={idx} className="text-[var(--color-text)]">{bc}</BreadcrumbItem>
    ))}
    </Breadcrumbs>
    <div className="flex items-center justify-between">
    <div className="flex items-center gap-3">
    <h1 className="text-[var(--color-text)] text-xl font-semibold">{title}</h1>
    {badge && <Chip size="sm" className="rounded-xl bg-[var(--color-primary)]/15 text-[var(--color-primary)]">{badge}</Chip>}
    </div>
    <div className="flex items-center gap-2">
    {actions?.map((act, idx) => (
    <Button key={idx} onPress={act.onPress} className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">{act.label}</Button>
    ))}
    </div>
    </div>
    </header>
        );
        }
