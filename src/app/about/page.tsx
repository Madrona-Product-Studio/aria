import type { Metadata } from "next";
import Link from "next/link";
import { MadronaCta } from "@/components/madrona-cta";

export const metadata: Metadata = {
  title: "About · Aria Health",
  description:
    "Why we built Aria: an AI companion for the moments when health gets complicated, starting with menopause.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-12 sm:py-16">
      <p className="text-sm font-medium uppercase tracking-wide text-indigo-600">
        About Aria
      </p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
        Built for the moment health takes center stage
      </h1>

      <div className="mt-8 space-y-6 text-gray-600 leading-relaxed">
        <p>
          There are moments in everyone&apos;s life when health suddenly
          demands attention: a new diagnosis, a big transition, a body that
          stops behaving the way it used to. These moments are scary,
          confusing, and full of uncertainty, especially at first. The
          information you need exists, but it&apos;s scattered, generic, and
          rarely arrives in the order you need it.
        </p>
        <p>
          Aria is our answer for one of the most under-served of those
          moments: the menopause transition. Half the population goes through
          it, most with little preparation and too little support. Aria sits
          by your side through it, helping you understand what&apos;s
          happening, what to expect, and what to do next.
        </p>
      </div>

      <h2 className="mt-12 text-xl font-semibold text-gray-900">
        How Aria works
      </h2>
      <ul className="mt-4 space-y-4 text-gray-600 leading-relaxed">
        <li>
          <span className="font-medium text-gray-900">Presence, not
          prescription.</span>{" "}
          Aria is the knowledgeable friend who helps you prepare for the
          doctor visit, not the doctor. It never diagnoses and never
          prescribes.
        </li>
        <li>
          <span className="font-medium text-gray-900">Stage-aware
          guidance.</span>{" "}
          Just noticing changes? Six months into HRT? Aria adapts what it
          offers to where you are in the journey instead of handing you
          everything at once.
        </li>
        <li>
          <span className="font-medium text-gray-900">Real clinical
          guardrails.</span>{" "}
          Aria is constrained to evidence-based educational content, and it
          recognizes symptoms that need urgent professional attention and says
          so plainly.
        </li>
      </ul>

      <h2 className="mt-12 text-xl font-semibold text-gray-900">
        What Aria isn&apos;t
      </h2>
      <p className="mt-4 text-gray-600 leading-relaxed">
        Aria is a companion to your care, not a replacement for it. It
        doesn&apos;t diagnose, prescribe, or substitute for a clinician who
        knows you. Our goal is that you walk into your next appointment with
        better questions and walk out with more clarity, and that your doctor
        is glad you came prepared.
      </p>

      <h2 className="mt-12 text-xl font-semibold text-gray-900">
        Where it&apos;s headed
      </h2>
      <p className="mt-4 text-gray-600 leading-relaxed">
        Today Aria is a working prototype focused on menopause. Conversations
        aren&apos;t saved and there are no accounts yet; each chat starts
        fresh. The architecture underneath is built to generalize: the same
        journey-aware, guardrailed companion can serve any health inflection
        point, from a new diagnosis to treatment to recovery. Menopause is
        where we&apos;re proving it.
      </p>

      <div className="mt-8">
        <Link
          href="/chat"
          className="inline-block rounded-lg bg-indigo-600 px-6 py-3 text-sm font-medium text-white transition hover:bg-indigo-700"
        >
          Talk to Aria
        </Link>
      </div>

      <div className="mt-14">
        <MadronaCta from="aria-about" />
      </div>
    </div>
  );
}
