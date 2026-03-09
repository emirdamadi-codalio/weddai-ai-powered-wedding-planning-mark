
        import React from "react";
import { Card, CardBody, Button, Image } from "@heroui/react";
        export default function PortfolioGrid({ items = [], onViewAll }) {
        return (
            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
    {(items || []).map((img, idx) => (
    <Card key={idx} className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl overflow-hidden group">
    <CardBody className="p-0">
    <Image removeWrapper src={img?.url || img} alt={`Portfolio ${idx+1}`} className="w-full h-48 object-cover group-hover:scale-[1.02] transition-transform" />
    </CardBody>
    </Card>
    ))}
    {onViewAll && (
    <div className="col-span-full flex justify-center mt-2">
    <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]" onPress={onViewAll}>View all</Button>
    </div>
    )}
    </section>
        );
        }
