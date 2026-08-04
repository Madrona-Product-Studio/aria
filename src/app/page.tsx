import Link from "next/link";
import { MadronaCta } from "@/components/madrona-cta";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      {/* Hero */}
      <section className="flex flex-col items-center px-4 py-20 text-center sm:py-28">
        <p className="text-sm font-medium text-indigo-600 uppercase tracking-wide">
          Aria Health
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-gray-900 sm:text-5xl max-w-lg">
          So this might be menopause&hellip;
        </h1>
        <p className="mt-4 max-w-md text-lg text-gray-600">
          Take a breath. Whether you&apos;re noticing the first changes or deep
          in the thick of it, Aria is your personal guide through this
          transition, helping you understand what&apos;s happening, what to
          expect, and what to do next.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-3">
          <Link
            href="/chat"
            className="rounded-lg bg-indigo-600 px-6 py-3 text-sm font-medium text-white hover:bg-indigo-700 transition"
          >
            Talk to Aria
          </Link>
          <Link
            href="/journey"
            className="rounded-lg border border-gray-300 px-6 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50 transition"
          >
            Explore the journey
          </Link>
        </div>
      </section>

      {/* Why Aria */}
      <section className="border-t border-gray-100 bg-gray-50/60 px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-medium text-indigo-600 uppercase tracking-wide">
              Why Aria
            </p>
            <p className="mt-3 text-2xl font-semibold tracking-tight text-gray-900 sm:text-3xl">
              Menopause advice is everywhere. Guidance that knows where you
              are is not.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            <div className="rounded-xl border border-gray-200 bg-white p-5">
              <p className="font-medium text-gray-900">Stage-aware</p>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">
                Just noticing changes or years into treatment, Aria adapts its
                guidance to where you are in the journey, not everything at
                once.
              </p>
            </div>
            <div className="rounded-xl border border-gray-200 bg-white p-5">
              <p className="font-medium text-gray-900">
                Real clinical guardrails
              </p>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">
                Evidence-based educational support that never diagnoses or
                prescribes, and flags symptoms that need urgent care.
              </p>
            </div>
            <div className="rounded-xl border border-gray-200 bg-white p-5">
              <p className="font-medium text-gray-900">Doctor-visit ready</p>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">
                Aria turns what you&apos;re feeling into the questions worth
                asking, so you walk into appointments prepared.
              </p>
            </div>
          </div>

          <figure className="mx-auto mt-12 max-w-3xl">
            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
              <picture>
                <source
                  media="(max-width: 767px)"
                  srcSet="/screenshots/chat-mobile.png"
                />
                <img
                  src="/screenshots/chat-desktop.png"
                  alt="Aria helping prepare for a doctor visit in a real conversation"
                  className="block w-full"
                />
              </picture>
            </div>
            <figcaption className="mt-3 text-center text-xs text-gray-400">
              A real Aria conversation: preparing for a doctor visit.
            </figcaption>
          </figure>

          <div className="mt-10 text-center">
            <Link
              href="/chat"
              className="inline-block rounded-lg bg-indigo-600 px-6 py-3 text-sm font-medium text-white hover:bg-indigo-700 transition"
            >
              Talk to Aria
            </Link>
            <p className="mt-3 text-xs text-gray-400">
              No account needed. Educational support, not medical advice.
            </p>
          </div>
        </div>
      </section>

      {/* Studio */}
      <section className="px-4 py-14 sm:py-16">
        <div className="mx-auto max-w-3xl">
          <MadronaCta from="aria-landing" />
        </div>
      </section>
    </div>
  );
}
