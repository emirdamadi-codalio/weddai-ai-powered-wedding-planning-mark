import React from "react";
import ChatMessage from "../components/ChatMessage";
import MessageComposer from "../components/MessageComposer";
import { PlusIcon } from "@heroicons/react/24/outline";
import { BreadcrumbItem, Breadcrumbs, Button, Card, CardBody, CardHeader, Chip } from "@heroui/react";

export default function Aibot() {
  return (
    <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <section className="flex flex-col gap-3">
      <Breadcrumbs className="text-[var(--color-text)]">
      <BreadcrumbItem className="text-[var(--color-text)]">Home</BreadcrumbItem>
      <BreadcrumbItem className="text-[var(--color-text)]">AI Bot</BreadcrumbItem>
      </Breadcrumbs>
      <div className="flex items-center justify-between">
      <div className="flex items-center gap-3">
      <h2 className="text-[var(--color-text)] text-2xl font-semibold">Plan with AI</h2>
      <Chip size="sm" className="rounded-xl bg-[var(--color-primary)]/15 text-[var(--color-primary)]">Beta</Chip>
      </div>
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]"><PlusIcon className="w-4 h-4 text-[var(--color-text)] mr-1" />New session</Button>
      </div>
      </section>
  <section className="w-full grid grid-cols-1 lg:grid-cols-4 gap-4">
      <div className="lg:col-span-3 flex flex-col gap-4">
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl min-h-[420px]">
      <CardBody className="p-5 space-y-4 overflow-y-auto">
      {[{ text: 'Hi! I\'m your WeddAI planner. When is your date and budget?', isUser: false, time: '10:00' }, { text: 'June 15, around $15k. We love outdoor venues.', isUser: true, time: '10:01' }].map((m, idx) => (
      <ChatMessage key={idx} message={m} />
      ))}
      </CardBody>
      </Card>
      <MessageComposer onSend={() => {}} />
      </div>
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-5 pb-3">
      <h3 className="text-[var(--color-text)] font-semibold text-lg">Quick suggestions</h3>
      </CardHeader>
      <CardBody className="p-5 pt-0 space-y-2">
      {['Find outdoor venues', 'Plan a 6‑month timeline', 'Create a photo shortlist'].map((s, i) => (
      <button key={i} className="text-left w-full px-3 py-2 rounded-xl bg-[var(--color-background)] border border-[var(--color-border)] text-[var(--color-text)] text-sm hover:border-[var(--color-primary)] transition-colors">{s}</button>
      ))}
      </CardBody>
      </Card>
      </section>

      </div>
    </div>
  );
}
