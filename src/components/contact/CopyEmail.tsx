"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/Icon";

export default function CopyEmail({ email, label, done }: { email: string; label: string; done: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      className="btn btn-ghost h-11 text-sm"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(email);
          setCopied(true);
          setTimeout(() => setCopied(false), 1800);
        } catch {
          window.location.href = `mailto:${email}`;
        }
      }}
      aria-live="polite"
    >
      <Icon name={copied ? "check" : "copy"} size={16} className={copied ? "text-ok" : ""} />
      {copied ? done : label}
    </button>
  );
}
