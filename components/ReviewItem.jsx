
        import React from "react";
import { Card, CardBody, Chip, Avatar } from "@heroui/react";
import { StarIcon } from "@heroicons/react/24/outline";

const fallback = "https://picsum.photos/seed/reviewer/100/100";
        export default function ReviewItem({ review }) {
        return (
            <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
    <CardBody className="p-4 flex flex-col gap-3">
    <div className="flex items-center gap-3">
    <Avatar src={review?.avatar || fallback} className="w-8 h-8" />
    <div>
    <p className="text-[var(--color-text)] text-sm font-medium">{review?.author || 'Anonymous'}</p>
    <div className="flex items-center gap-1">
    {Array.from({ length: 5 }).map((_, i) => (
    <StarIcon key={i} className={`w-4 h-4 ${i < (review?.rating || 5) ? 'text-[var(--color-accent)]' : 'text-subtle'}`} />
    ))}
    </div>
    </div>
    </div>
    <p className="text-[var(--color-text)] text-sm">{review?.content || 'Great experience!'}</p>
    {review?.tag && (
    <Chip size="sm" className="rounded-xl bg-[var(--color-primary)]/15 text-[var(--color-primary)] self-start">{review.tag}</Chip>
    )}
    </CardBody>
    </Card>
        );
        }
