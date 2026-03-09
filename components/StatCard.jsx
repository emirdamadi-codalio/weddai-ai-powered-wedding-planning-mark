
        import React from "react";
import { Card, CardHeader, CardBody, Chip, Progress } from "@heroui/react";
import { FireIcon } from "@heroicons/react/24/outline";
        export default function StatCard({ title, value, progress, chipLabel }) {
        return (
            <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl p-4">
    <CardHeader className="flex items-center justify-between p-0 pb-3">
    <div className="flex items-center gap-2">
    <FireIcon className="w-5 h-5 text-[var(--color-accent)]" />
    <span className="text-[var(--color-text)] text-sm font-medium">{title}</span>
    </div>
    {chipLabel && <Chip size="sm" className="rounded-xl bg-[var(--color-primary)]/15 text-[var(--color-primary)]">{chipLabel}</Chip>}
    </CardHeader>
    <CardBody className="p-0 space-y-3">
    <p className="text-[var(--color-text)] text-2xl font-semibold">{value}</p>
    {typeof progress === 'number' && (
    <Progress aria-label="Progress" value={progress} classNames={{
    indicator: "bg-[var(--color-primary)]",
    track: "bg-[var(--color-border)]"
    }} />
    )}
    </CardBody>
    </Card>
        );
        }
