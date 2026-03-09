import React from "react";
import ChatMessage from "../components/ChatMessage";
import MessageComposer from "../components/MessageComposer";
import { MagnifyingGlassIcon, PlusIcon } from "@heroicons/react/24/outline";
import { Avatar, BreadcrumbItem, Breadcrumbs, Button, Card, CardBody, CardHeader, Chip, Input } from "@heroui/react";

export default function Messages() {
  return (
    <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <section className="flex flex-col gap-3">
      <Breadcrumbs className="text-[var(--color-text)]">
      <BreadcrumbItem className="text-[var(--color-text)]">Home</BreadcrumbItem>
      <BreadcrumbItem className="text-[var(--color-text)]">Messages</BreadcrumbItem>
      </Breadcrumbs>
      <div className="flex items-center justify-between">
      <h2 className="text-[var(--color-text)] text-2xl font-semibold">Conversations</h2>
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]"><PlusIcon className="w-4 h-4 text-[var(--color-text)] mr-1" />New message</Button>
      </div>
      </section>
  <section className="w-full grid grid-cols-1 lg:grid-cols-3 gap-4">
      <Card className="lg:col-span-1 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-5 pb-3">
      <Input aria-label="Search conversations" placeholder="Search..." classNames={{ inputWrapper: 'bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl', input: 'text-[var(--color-text)] placeholder:text-subtle' }} startContent={<MagnifyingGlassIcon className="w-4 h-4 text-[var(--color-text)]" />} />
      </CardHeader>
      <CardBody className="p-5 pt-0 space-y-3">
      {[{ name: 'Luna Photography', last: 'See you Friday!' }, { name: 'Harbor View Venue', last: 'Tour confirmed.' }].map((c, idx) => (
      <div key={idx} className="flex items-center gap-3 p-3 rounded-xl bg-[var(--color-background)] border border-[var(--color-border)] hover:border-[var(--color-primary)] transition-colors">
      <Avatar name={c.name} className="w-8 h-8 text-[var(--color-text)]" />
      <div className="min-w-0">
      <p className="text-[var(--color-text)] text-sm font-medium truncate">{c.name}</p>
      <p className="text-[var(--color-text)] text-xs opacity-80 truncate">{c.last}</p>
      </div>
      </div>
      ))}
      </CardBody>
      </Card>
      <div className="lg:col-span-2 flex flex-col gap-4">
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl min-h-[360px]">
      <CardBody className="p-5 space-y-4 overflow-y-auto">
      {[{ text: 'Hello! Are you available on June 15?', isUser: true, time: '09:00' }, { text: 'Yes! Would you like to tour this week?', isUser: false, time: '09:05' }].map((m, idx) => (
      <ChatMessage key={idx} message={m} />
      ))}
      </CardBody>
      </Card>
      <MessageComposer onSend={() => {}} />
      </div>
      </section>
      </div>
    </div>
  );
}
