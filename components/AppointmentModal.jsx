
        import React, { useEffect, useState } from "react";
import { Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, Input, Select, SelectItem, Button } from "@heroui/react";
        export default function AppointmentModal({ open, onClose, onSubmit }) {
  const [isOpen, setIsOpen] = useState(open || false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState("");
  const [datetime, setDatetime] = useState("");

  useEffect(() => { setIsOpen(open || false); }, [open]);
        return (
            <Modal
    isOpen={isOpen}
    onClose={() => { setIsOpen(false); onClose?.(); }}
    classNames={{ base: "bg-[var(--color-background)] text-[var(--color-text)] rounded-2xl", backdrop: "bg-[var(--color-background)]/50" }}
    >
    <ModalContent>
    <ModalHeader className="text-[var(--color-text)]">Schedule appointment</ModalHeader>
    <ModalBody className="space-y-3">
    <Input label="Your name" value={name} onValueChange={setName} classNames={{ inputWrapper: 'bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl', label: 'text-[var(--color-text)]', input: 'text-[var(--color-text)] placeholder:text-subtle' }} />
    <Input type="email" label="Email" value={email} onValueChange={setEmail} classNames={{ inputWrapper: 'bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl', label: 'text-[var(--color-text)]', input: 'text-[var(--color-text)] placeholder:text-subtle' }} />
    <Select label="Service" selectedKeys={service ? [service] : []} onSelectionChange={(keys) => setService(Array.from(keys)[0] || "")} classNames={{ trigger: 'bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl h-12', popoverContent: 'bg-[var(--color-surface)] text-[var(--color-text)]', label: 'text-[var(--color-text)]' }}>
    <SelectItem key="consultation">Consultation</SelectItem>
    <SelectItem key="booking">Booking request</SelectItem>
    </Select>
    <Input type="datetime-local" label="Preferred time" value={datetime} onValueChange={setDatetime} classNames={{ inputWrapper: 'bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl', label: 'text-[var(--color-text)]', input: 'text-[var(--color-text)] placeholder:text-subtle' }} />
    </ModalBody>
    <ModalFooter>
    <Button variant="flat" className="rounded-xl bg-[var(--color-accent)]/10 text-[var(--color-accent)]" onPress={() => { setIsOpen(false); onClose?.(); }}>Cancel</Button>
    <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]" onPress={() => { onSubmit?.({ name, email, service, datetime }); setIsOpen(false); }}>Submit</Button>
    </ModalFooter>
    </ModalContent>
    </Modal>
        );
        }
