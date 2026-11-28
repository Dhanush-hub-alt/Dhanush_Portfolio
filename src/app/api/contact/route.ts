import { NextResponse } from "next/server";
import {
  buildMailtoFallbackUrl,
  isEmailProviderConfigured,
  sendContactEmail,
} from "@/lib/contact/email";
import {
  checkRateLimit,
  getClientIdentifier,
  stripControlCharacters,
} from "@/lib/security/rate-limit";
import { contactSchema } from "@/lib/validation/contact";

export async function GET() {
  return NextResponse.json({
    configured: isEmailProviderConfigured(),
    fallbackMailto: buildMailtoFallbackUrl(),
  });
}

export async function POST(request: Request) {
  const clientId = getClientIdentifier(request.headers);
  const rate = checkRateLimit(`contact:${clientId}`, 5, 10 * 60_000);

  if (!rate.allowed) {
    return NextResponse.json(
      {
        ok: false,
        error: `Rate limit reached. Please try again in ${rate.retryAfterSeconds} seconds.`,
      },
      {
        status: 429,
        headers: { "Retry-After": String(rate.retryAfterSeconds) },
      }
    );
  }

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request payload." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: parsed.error.issues[0]?.message ?? "Please review the highlighted fields.",
        fieldErrors: parsed.error.issues.map((issue) => ({
          field: issue.path.join("."),
          message: issue.message,
        })),
      },
      { status: 400 }
    );
  }

  // Honeypot anti-spam trap: silently ignore automated bot submissions
  if (parsed.data.website && parsed.data.website.trim().length > 0) {
    return NextResponse.json(
      {
        ok: false,
        spamBlocked: true,
        error: "Submission rejected by anti-spam check.",
      },
      { status: 400 }
    );
  }

  const cleanValues = {
    fullName: stripControlCharacters(parsed.data.fullName),
    email: stripControlCharacters(parsed.data.email),
    subject: stripControlCharacters(parsed.data.subject),
    message: stripControlCharacters(parsed.data.message),
    website: "",
  };

  if (!isEmailProviderConfigured()) {
    return NextResponse.json(
      {
        ok: false,
        configured: false,
        error:
          "Server email delivery is not configured on this deployment. Please use the prefilled direct email action below.",
        fallbackMailto: buildMailtoFallbackUrl(cleanValues),
      },
      { status: 503 }
    );
  }

  const result = await sendContactEmail(cleanValues);
  if (!result.ok) {
    return NextResponse.json(
      {
        ok: false,
        configured: result.configured,
        error: result.error ?? "Unable to send email right now.",
        fallbackMailto: buildMailtoFallbackUrl(cleanValues),
      },
      { status: 502 }
    );
  }

  return NextResponse.json({
    ok: true,
    configured: true,
    message: "Your message was delivered successfully. Thank you for reaching out.",
  });
}
