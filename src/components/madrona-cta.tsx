"use client";

import Link from "next/link";
import { track } from "@vercel/analytics";
import { WaitlistForm } from "./waitlist-form";

// Two-audience studio block: people who want to use Aria, and people who want
// something like it built for their own domain.
export function MadronaCta({ from }: { from: string }) {
  return (
    <section className="rounded-2xl border border-indigo-100 bg-indigo-50/50 p-6 sm:p-8">
      <div className="grid gap-8 sm:grid-cols-2">
        <div>
          <h3 className="text-base font-semibold text-gray-900">
            Want Aria in your corner?
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-gray-600">
            Aria is a working prototype you can try right now. No account, no
            setup, just a conversation.
          </p>
          <Link
            href="/chat"
            className="mt-4 inline-block rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-700"
          >
            Talk to Aria
          </Link>
          <WaitlistForm from={from} />
        </div>
        <div>
          <h3 className="text-base font-semibold text-gray-900">
            Or one built for what you run?
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-gray-600">
            Madrona Product Studio builds guides like Aria for other health
            inflection points and other domains. If your audience faces an
            overwhelming moment, we should talk.
          </p>
          <a
            href={`https://madronaproduct.com?utm_source=${from}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track("madrona-cta", { from })}
            className="mt-4 inline-block text-sm font-medium text-indigo-600 transition hover:text-indigo-700"
          >
            Talk to the studio &rarr;
          </a>
        </div>
      </div>
    </section>
  );
}
