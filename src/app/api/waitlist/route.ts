import { isRateLimited } from "@/lib/rate-limit";

// Each signup becomes an email to WAITLIST_NOTIFY_EMAIL via Resend
// (RESEND_API_KEY is provisioned by the Vercel marketplace integration).

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  try {
    const apiKey = process.env.RESEND_API_KEY;
    const notify = process.env.WAITLIST_NOTIFY_EMAIL;
    if (!apiKey || !notify) {
      return new Response(JSON.stringify({ error: "Not configured." }), {
        status: 503,
        headers: { "Content-Type": "application/json" },
      });
    }

    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
    if (isRateLimited(`waitlist:${ip}`)) {
      return new Response(JSON.stringify({ error: "Too many requests." }), {
        status: 429,
        headers: { "Content-Type": "application/json" },
      });
    }

    const { email, source } = (await req.json()) as {
      email?: string;
      source?: string;
    };
    if (!email || email.length > 254 || !EMAIL_RE.test(email)) {
      return new Response(JSON.stringify({ error: "Invalid email." }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Aria Health <onboarding@resend.dev>",
        to: [notify],
        reply_to: email,
        subject: `Aria waitlist signup: ${email}`,
        text: `New waitlist signup\n\nEmail: ${email}\nSource: ${(source ?? "unknown").slice(0, 100)}`,
      }),
    });
    if (!res.ok) {
      console.error("Resend error:", res.status, await res.text());
      return new Response(JSON.stringify({ error: "Send failed." }), {
        status: 502,
        headers: { "Content-Type": "application/json" },
      });
    }

    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Waitlist API error:", error);
    return new Response(JSON.stringify({ error: "Something went wrong." }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
