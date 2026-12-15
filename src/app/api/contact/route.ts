import { validateContact, type ContactInput, type ContactResponse } from "@/components/contact/contract";

const FROM = "Contact Form <contact@jonathansanchez.dev>";
const TO = ["jonathans199@gmail.com"];
const SUBJECT = "New Contact Form Submission from JonathanSanchez.dev";
const MAX_BODY = 20_000;

function reply(body: ContactResponse, status: number) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

function escapeHtml(str: string): string {
  return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
}

function text(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

// Accepts JSON (the form) or regular form posts
async function readBody(request: Request): Promise<Record<string, unknown> | null> {
  const type = request.headers.get("content-type") ?? "";
  try {
    if (type.includes("application/json")) {
      const data: unknown = await request.json();
      return data && typeof data === "object" && !Array.isArray(data) ? (data as Record<string, unknown>) : null;
    }
    if (type.includes("multipart/form-data") || type.includes("application/x-www-form-urlencoded")) {
      return Object.fromEntries(await request.formData());
    }
  } catch (error) {
    console.error("Contact form: could not parse request body:", error);
  }
  return null;
}

async function verifyTurnstile(token: string, ip: string | null): Promise<boolean> {
  const secret = process.env.CF_TURNSTILE_SECRET_KEY;
  if (!secret) throw new Error("CF_TURNSTILE_SECRET_KEY is not set");
  const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ secret, response: token, ...(ip ? { remoteip: ip } : {}) }),
    signal: AbortSignal.timeout(10_000),
  });
  const data = (await res.json()) as { success?: boolean; "error-codes"?: string[] };
  if (!data.success) console.error("Turnstile rejected a token:", data["error-codes"]);
  return data.success === true;
}

export async function POST(request: Request) {
  if (Number(request.headers.get("content-length") ?? 0) > MAX_BODY) {
    return reply({ error: "That message is too large to send." }, 413);
  }

  const body = await readBody(request);
  if (!body) return reply({ error: "Send the form as JSON or form data." }, 400);

  // Honeypot: bots fill hidden fields, people don't, so pretend it worked
  if (text(body.website)) return reply({ message: "Email sent successfully" }, 200);

  const input: ContactInput = { name: text(body.name), email: text(body.email), message: text(body.message) };
  const invalid = validateContact(input);
  if (invalid) return reply(invalid, 400);

  const token = text(body["cf-turnstile-response"]);
  if (!token) return reply({ error: "Please complete the spam check." }, 400);

  try {
    const ip = request.headers.get("cf-connecting-ip") ?? request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? null;
    if (!(await verifyTurnstile(token, ip))) {
      return reply({ error: "The spam check failed. Please try it again." }, 400);
    }
  } catch (error) {
    console.error("Turnstile verification error:", error);
    return reply({ error: "The spam check is not working right now. Please try again later." }, 500);
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("Contact form: RESEND_API_KEY is not set");
    return reply({ error: "Email is not set up right now. Please try again later." }, 500);
  }

  const safe = { name: escapeHtml(input.name), email: escapeHtml(input.email), message: escapeHtml(input.message) };

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
      body: JSON.stringify({
        from: FROM,
        to: TO,
        reply_to: input.email,
        subject: SUBJECT,
        html: `<h2>New Contact Form Submission</h2><p><strong>Name:</strong> ${safe.name}</p><p><strong>Email:</strong> ${safe.email}</p><p><strong>Message:</strong></p><p>${safe.message.replace(/\n/g, "<br>")}</p>`,
        text: `Name: ${input.name}\nEmail: ${input.email}\n\n${input.message}`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      console.error("Resend API error:", res.status, await res.text());
      return reply({ error: "Your message could not be sent. Please try again later." }, 502);
    }
  } catch (error) {
    console.error("Error sending email:", error);
    return reply({ error: "Your message could not be sent. Please try again later." }, 502);
  }

  return reply({ message: "Email sent successfully" }, 200);
}
