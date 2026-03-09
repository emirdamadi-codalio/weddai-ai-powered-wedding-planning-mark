
        import React from "react";
import { Avatar, Chip } from "@heroui/react";

const fallback = "https://picsum.photos/seed/user/100/100";
        export default function ChatMessage({ message }) {
        return (
            <div className={`flex items-start gap-3 ${message?.isUser ? 'justify-end' : 'justify-start'}`}>
    {!message?.isUser && <Avatar src={message?.avatar || fallback} className="w-8 h-8" />}
    <div className={`max-w-[70%] rounded-2xl px-3 py-2 border ${message?.isUser ? 'bg-[var(--color-primary)]/20 border-[var(--color-primary)]' : 'bg-[var(--color-surface)] border-[var(--color-border)]'}`}>
    <p className={`text-sm ${message?.isUser ? 'text-[var(--color-primary)]' : 'text-[var(--color-text)]'}`}>{message?.text || ''}</p>
    <div className="mt-1 flex items-center gap-2">
    {message?.tags?.map((t, idx) => (
    <Chip key={idx} size="sm" className="rounded-xl bg-[var(--color-secondary)]/15 text-[var(--color-secondary)]">{t}</Chip>
    ))}
    <span className="text-[var(--color-text)] text-[11px] ml-auto opacity-70">{message?.time || ''}</span>
    </div>
    </div>
    {message?.isUser && <Avatar name="You" className="w-8 h-8 text-[var(--color-text)]" />}
    </div>
        );
        }
