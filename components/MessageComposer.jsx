
        import React, { useState } from "react";
import { Input, Button } from "@heroui/react";
import { PaperAirplaneIcon } from "@heroicons/react/24/outline";
        export default function MessageComposer({ onSend, placeholder = 'Type a message...' }) {
  const [text, setText] = useState("");
        return (
            <div className="flex items-center gap-2 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl p-2">
    <Input
    aria-label="Message"
    value={text}
    onValueChange={setText}
    placeholder={placeholder}
    classNames={{ inputWrapper: 'bg-[var(--color-background)] rounded-xl', input: 'text-[var(--color-text)] placeholder:text-subtle' }}
    />
    <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]" onPress={() => { if(text.trim()) { onSend?.(text); setText(''); } }}>
    <PaperAirplaneIcon className="w-4 h-4 text-[var(--color-text)] mr-1" /> Send
    </Button>
    </div>
        );
        }
