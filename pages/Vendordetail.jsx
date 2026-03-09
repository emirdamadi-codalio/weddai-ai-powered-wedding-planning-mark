import { useParams } from "react-router-dom";
import React from "react";
import PortfolioGrid from "../components/PortfolioGrid";
import { HeartIcon, ShareIcon, StarIcon } from "@heroicons/react/24/outline";
import { Avatar, Badge, Button, Card, CardBody, CardHeader, Chip, Input, Select, SelectItem } from "@heroui/react";

export default function Vendordetail() {
  return (
    <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <section className="w-full">
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardBody className="p-5 flex flex-col md:flex-row items-start md:items-center gap-4">
      <Avatar src="https://picsum.photos/seed/vendor/120/120" className="w-16 h-16" />
      <div className="flex-1">
      <h2 className="text-[var(--color-text)] text-2xl font-semibold">Harbor View Venue</h2>
      <div className="mt-1 flex items-center gap-3">
      <Chip size="sm" className="rounded-xl bg-[var(--color-primary)]/15 text-[var(--color-primary)]">Venue</Chip>
      <div className="flex items-center gap-1">
      <StarIcon className="w-4 h-4 text-[var(--color-accent)]" />
      <span className="text-[var(--color-text)] text-sm">4.9 (120)</span>
      </div>
      </div>
      </div>
      <div className="flex items-center gap-2">
      <Button isIconOnly variant="flat" className="rounded-xl bg-[var(--color-accent)]/10"><HeartIcon className="w-5 h-5 text-[var(--color-accent)]" /></Button>
      <Button variant="flat" className="rounded-xl bg-[var(--color-primary)]/15 text-[var(--color-primary)]"><ShareIcon className="w-5 h-5 text-[var(--color-primary)] mr-1" />Share</Button>
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Message</Button>
      </div>
      </CardBody>
      </Card>
      </section>
  <section className="w-full grid grid-cols-1 lg:grid-cols-3 gap-4">
      <div className="lg:col-span-2 space-y-4">
      <PortfolioGrid items={[{ url: 'https://pixabay.com/get/g13c07d3a8c0faada5f2de9627bcc24b01be4b384a06ba6df3a414bf7a3b48acb7be48021d075847829955d597f176739271f59643f7d18f4ad29333557858276_640.jpg' }, { url: 'https://pixabay.com/get/g739ba82b70d7328c4d99ac849930d19364f967e6131b319ab677203fc1b4cc3d5454332228d25551da04c971cc29147f2b9d39f92e149d481a9b06793646e231_640.jpg' }, { url: 'https://pixabay.com/get/gfd34c069f6e9818977782127dbe247ef3dc863c5b17f8f32ac7607cb0c3cded6c1ab04584d28ffad49bf41c3c0a2dba79c2c79467c10ffae57f7b02487451594_640.jpg' }]} />
      </div>
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-5 pb-3">
      <h3 className="text-[var(--color-text)] font-semibold text-lg">Request a quote</h3>
      </CardHeader>
      <CardBody className="p-5 pt-0 space-y-3">
      <Input label="Your name" classNames={{ inputWrapper: 'bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl', label: 'text-[var(--color-text)]', input: 'text-[var(--color-text)]' }} />
      <Input type="email" label="Email" classNames={{ inputWrapper: 'bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl', label: 'text-[var(--color-text)]', input: 'text-[var(--color-text)]' }} />
      <Select label="Service" classNames={{ trigger: 'bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl h-12', popoverContent: 'bg-[var(--color-surface)] text-[var(--color-text)]', label: 'text-[var(--color-text)]' }}>
      <SelectItem key="tour">Venue tour</SelectItem>
      <SelectItem key="quote">Get a quote</SelectItem>
      </Select>
      <Input type="date" label="Event date" classNames={{ inputWrapper: 'bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl', label: 'text-[var(--color-text)]', input: 'text-[var(--color-text)]' }} />
      <Button className="w-full rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Send request</Button>
      </CardBody>
      </Card>
      </section>
      </div>
    </div>
  );
}
