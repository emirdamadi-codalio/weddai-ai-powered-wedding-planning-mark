
        import React from "react";
import { Card, CardHeader, CardBody, Progress, Button } from "@heroui/react";
import { BanknotesIcon } from "@heroicons/react/24/outline";
        export default function BudgetSummaryCard({ allocated = 12000, spent = 7800, progress = Math.min(100, Math.round(((spent||0)/(allocated||1))*100)), onViewDetails }) {
        return (
            <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl p-4">
    <CardHeader className="flex items-center justify-between p-0 pb-3">
    <div className="flex items-center gap-2">
    <BanknotesIcon className="w-5 h-5 text-[var(--color-secondary)]" />
    <span className="text-[var(--color-text)] text-sm font-medium">Budget summary</span>
    </div>
    <Button size="sm" variant="flat" className="rounded-xl bg-[var(--color-primary)]/15 text-[var(--color-primary)]" onPress={onViewDetails}>View</Button>
    </CardHeader>
    <CardBody className="p-0 space-y-3">
    <div className="flex items-center justify-between">
    <span className="text-[var(--color-text)] text-sm">Allocated</span>
    <span className="text-[var(--color-text)] text-sm font-medium">${allocated?.toLocaleString?.() || allocated}</span>
    </div>
    <div className="flex items-center justify-between">
    <span className="text-[var(--color-text)] text-sm">Spent</span>
    <span className="text-[var(--color-text)] text-sm font-medium">${spent?.toLocaleString?.() || spent}</span>
    </div>
    <Progress aria-label="Budget used" value={progress} classNames={{ indicator: 'bg-[var(--color-accent)]', track: 'bg-[var(--color-border)]' }} />
    <div className="flex items-center justify-between">
    <span className="text-[var(--color-text)] text-sm">Remaining</span>
    <span className="text-[var(--color-text)] text-sm font-medium">${Math.max(0, (allocated||0)-(spent||0)).toLocaleString?.() || ((allocated||0)-(spent||0))}</span>
    </div>
    </CardBody>
    </Card>
        );
        }
