"use client";

import { useState } from "react";

export function CopyEmail({ email }: { email: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setState("copied");
    } catch {
      setState("failed");
    }
  }

  return (
    <button type="button" className="button quiet" onClick={copy}>
      <span aria-live="polite">
        {state === "idle" ? "Copy email address" : state === "copied" ? "Email address copied" : "Select the address to copy it"}
      </span>
    </button>
  );
}
