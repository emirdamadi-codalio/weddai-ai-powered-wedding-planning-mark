
        import React from "react";
import { Card, CardHeader, CardBody, CardFooter, Avatar, Button, Chip, Image } from "@heroui/react";
import { StarIcon, MapIcon, HeartIcon, ChatBubbleLeftIcon } from "@heroicons/react/24/outline";

const placeholder = "https://picsum.photos/seed/vendor-avatar/100/100";
const placeholderCover = "https://picsum.photos/seed/vendor-cover/600/300";
        export default function VendorCard({ vendor, onView, onSave, onMessage }) {
        return (
            <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl hover:shadow-[var(--color-primary)]/30 transition-transform duration-200 hover:-translate-y-0.5">
    <CardHeader className="flex items-center gap-3 p-4">
    <Avatar src={vendor?.image || placeholder} className="w-10 h-10" />
    <div className="flex flex-col">
    <h4 className="text-[var(--color-text)] font-semibold text-base leading-tight">{vendor?.name || "Vendor Name"}</h4>
    <div className="flex items-center gap-2">
    <Chip size="sm" className="rounded-xl bg-[var(--color-primary)]/15 text-[var(--color-primary)]">{vendor?.category || "Category"}</Chip>
    <div className="flex items-center gap-1">
    <StarIcon className="w-4 h-4 text-[var(--color-accent)]" />
    <span className="text-[var(--color-text)] text-xs">{vendor?.rating ?? 4.8}</span>
    </div>
    </div>
    </div>
    </CardHeader>
    <CardBody className="px-4 pb-4 pt-0">
    <Image removeWrapper src={vendor?.cover || placeholderCover} alt={vendor?.name || "Vendor"} className="w-full h-40 object-cover rounded-xl" />
    <p className="text-[var(--color-text)] text-sm mt-3 line-clamp-2">{vendor?.description || "A short description about the vendor services and style."}</p>
    <div className="mt-3 flex items-center gap-2 text-xs">
    <MapIcon className="w-4 h-4 text-[var(--color-text)]" />
    <span className="text-[var(--color-text)]">{vendor?.location || "Remote / On-site"}</span>
    </div>
    </CardBody>
    <CardFooter className="px-4 pb-4 pt-0 flex items-center justify-between">
    <div className="flex items-center gap-2">
    <Button size="sm" className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]" onPress={() => onView?.(vendor)}>View</Button>
    <Button size="sm" variant="flat" className="rounded-xl bg-[var(--color-secondary)]/20 text-[var(--color-secondary)]" onPress={() => onMessage?.(vendor)}>
    <ChatBubbleLeftIcon className="w-4 h-4 text-[var(--color-secondary)] mr-1" />Message
    </Button>
    </div>
    <Button isIconOnly size="sm" variant="flat" className="rounded-xl bg-[var(--color-accent)]/10" onPress={() => onSave?.(vendor)}>
    <HeartIcon className="w-4 h-4 text-[var(--color-accent)]" />
    </Button>
    </CardFooter>
    </Card>
        );
        }
