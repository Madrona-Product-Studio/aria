"use client";

import { useState } from "react";
import { track } from "@vercel/analytics";

// Formspree-compatible JSON endpoint. Renders nothing until the env var is
// set, so we never ship a form that silently drops emails.
const endpoint = process.env.NEXT_PUBLIC_WAITLIST_ENDPOINT;

export function WaitlistForm({ from }: { from: string }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">(
    "idle"
  );

  if (!endpoint) return null;

  if (status === "done") {
    return (
      <p className="mt-4 text-sm text-gray-600">
        Thanks, you&apos;re on the list.
      </p>
    );
  }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || status === "sending") return;
    setStatus("sending");
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ email, source: `aria-${from}` }),
      });
      if (!res.ok) throw new Error(`waitlist endpoint ${res.status}`);
      track("waitlist-signup", { from });
      setStatus("done");
    } catch {
      setStatus("error");
    }
  };

  return (
    <form onSubmit={submit} className="mt-4 max-w-sm">
      <p className="mb-2 text-sm text-gray-600">
        Or leave your email to hear when it grows up:
      </p>
      <div className="flex gap-2">
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="you@example.com"
        className="min-w-0 flex-1 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:border-transparent focus:outline-none focus:ring-2 focus:ring-indigo-500"
      />
      <button
        type="submit"
        disabled={status === "sending"}
        className="rounded-lg border border-indigo-200 bg-white px-4 py-2 text-sm font-medium text-indigo-600 transition hover:bg-indigo-50 disabled:opacity-50"
      >
        Keep me posted
      </button>
        {status === "error" && (
          <p className="self-center text-xs text-red-600">
            That didn&apos;t send. Try again?
          </p>
        )}
      </div>
    </form>
  );
}
