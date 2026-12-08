"use client";

import { useEffect, useRef, useState } from "react";

export function CopyEmail({ email }: { email: string }) {
  const [status, setStatus] = useState("");
  const timeout = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timeout.current), []);

  async function copy() {
    clearTimeout(timeout.current);
    try {
      await navigator.clipboard.writeText(email);
      setStatus("Email copied");
    } catch {
      setStatus("Select the email address to copy it.");
    }
    timeout.current = setTimeout(() => setStatus(""), 3000);
  }

  return (
    <div className="copy-email">
      <button className="text-link" type="button" onClick={copy}>Copy address</button>
      <span role="status" className="copy-status">{status}</span>
    </div>
  );
}
