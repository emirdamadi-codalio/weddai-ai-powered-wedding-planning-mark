
        import React from "react";
import { Card, CardBody, Checkbox, Button, Chip } from "@heroui/react";
import { PencilIcon, TrashIcon, CheckIcon } from "@heroicons/react/24/outline";
        export default function TaskItem({ task, onToggle, onEdit, onDelete }) {
        return (
            <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
    <CardBody className="p-3 flex items-center gap-3">
    <Checkbox isSelected={task?.done} onValueChange={(v) => onToggle?.(task, v)} classNames={{ label: 'text-[var(--color-text)]' }}>
    <span className={`text-sm ${task?.done ? 'line-through text-subtle' : 'text-[var(--color-text)]'}`}>{task?.title}</span>
    </Checkbox>
    {task?.tag && <Chip size="sm" className="ml-auto rounded-xl bg-[var(--color-primary)]/15 text-[var(--color-primary)]">{task.tag}</Chip>}
    <div className="ml-auto flex items-center gap-1">
    <Button isIconOnly size="sm" variant="flat" className="rounded-xl bg-[var(--color-primary)]/10" onPress={() => onEdit?.(task)}>
    <PencilIcon className="w-4 h-4 text-[var(--color-primary)]" />
    </Button>
    <Button isIconOnly size="sm" variant="flat" className="rounded-xl bg-[var(--color-accent)]/10" onPress={() => onDelete?.(task)}>
    <TrashIcon className="w-4 h-4 text-[var(--color-accent)]" />
    </Button>
    </div>
    </CardBody>
    </Card>
        );
        }
