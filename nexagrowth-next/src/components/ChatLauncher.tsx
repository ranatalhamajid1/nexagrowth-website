"use client";
import React, { useCallback, useState } from "react";
import dynamic from "next/dynamic";
import { MessageCircle, X } from "lucide-react";

const ChatPanel = dynamic(() => import("./FloatingContactWidget"), { ssr: false });

/** Small launcher button. The chat panel is only downloaded when someone opens it. */
export default function ChatLauncher() {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  return (
    <div className="fixed right-5 bottom-5 z-[80] flex flex-col items-end gap-3">
      {open && <ChatPanel onClose={close} />}
      <button
        type="button"
        className="chat-btn"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label={open ? "Close chat" : "Ask NexaGrowth a question"}
      >
        {open ? <X size={22} aria-hidden="true" /> : <MessageCircle size={22} aria-hidden="true" />}
      </button>
    </div>
  );
}
