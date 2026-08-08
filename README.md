# Aria Health

A proof-of-concept AI health companion that guides people through menopause, not with generic information but with structured, empathetic, stage-aware support.

Part of [Madrona Product Studio](https://www.madronaproduct.com).

## What it is

A conversational AI constrained to evidence-based health content with real clinical guardrails, stage-aware context, and an empathetic voice. Journey mapping tracks where you are in the menopause transition and delivers phase-specific guidance, not everything at once.

## Stack

- Next.js 16 (App Router), TypeScript, Tailwind CSS
- Claude API with structured system prompt encoding clinical guardrails
- Deployed on Vercel

## Status: proof of concept, parked 2026-08-07

Aria is a polished, functional proof of concept, live at [aria-health-mp.vercel.app](https://aria-health-mp.vercel.app), but it is **not under active development**. After an investor-lens review we concluded it lacks a defensible moat, and the missing ingredient is not one we can build in the repo. The live site carries a "proof of concept" notice banner, and the `/api/chat` endpoint is fenced to same-origin requests so the cost-bearing LLM can't be run up by bots (see `src/lib/same-origin.ts`).

**Why it's parked, the moat gap:**

- **The information layer is a commodity.** General health-tuned assistants (OpenAI, Anthropic) now serve the "explain menopause to me kindly" job for free. Delivering good information conversationally is no longer differentiated.
- **The "gentle guide" tone is copyable in one prompt.** Warmth and stage-awareness feel distinctive but aren't defensible; any general model can be asked to do the same.
- **The data moat is real but is a different, heavier company** (accounts, a longitudinal symptom and treatment record, answers grounded in your own history), and the players best positioned to build it (Midi, Maven, Evernow, Elektra) already have clinicians, prescribing, and insurance and employer contracts.
- **We have no authentic place to speak from.** A credible guide needs standing: a real clinician, a known creator, lived experience, or a trusted community. Aria has none, which makes it a nicer UI on a commodity model rather than a voice people trust.

**Revive trigger:** revisit Aria only if we land a **credible menopause authority** (a clinician or a well-known creator or community) willing to put their name and method behind it. That converts it from "generic AI, gentle tone" (no moat) into "*their* method, available any time you need it," a trust and distribution wedge worth building. It becomes a content and partnership play, not a software play. Absent that person, it stays parked.

The site remains up as a demo. The items below were scoped before the park decision and are intentionally left undone; they would only matter if the revive trigger fires.

<details>
<summary>Deferred launch items (only relevant if revived)</summary>

- Waitlist: Resend integration (Vercel Marketplace) provides `RESEND_API_KEY`; set `NEXT_PUBLIC_WAITLIST_ENDPOINT=/api/waitlist` and `WAITLIST_NOTIFY_EMAIL` in Vercel so the form appears and signups land in your inbox
- Custom domain (currently on the vercel.app subdomain)
- Hard backstop for API abuse: a WAF rate-limit rule on `/api/chat` in the Vercel dashboard (the app ships a best-effort in-memory limiter)

</details>
