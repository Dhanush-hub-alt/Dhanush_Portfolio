import { PROFILE } from "@/config/portfolio";
import type { ContactFormValues } from "@/lib/validation/contact";

export function isEmailProviderConfigured(): boolean {
  return Boolean(
    process.env.EMAIL_API_KEY?.trim() &&
      process.env.CONTACT_TO_EMAIL?.trim() &&
      process.env.CONTACT_FROM_EMAIL?.trim()
  );
}

export function buildMailtoFallbackUrl(values?: Partial<ContactFormValues>): string {
  const subject = encodeURIComponent(values?.subject?.trim() || "Portfolio Inquiry");
  const bodyParts = [
    values?.fullName ? `From: ${values.fullName}` : "",
    values?.email ? `Reply Email: ${values.email}` : "",
    "",
    values?.message ? values.message : "",
  ].filter((part, idx, arr) => part !== "" || (idx > 0 && arr[idx - 1] !== ""));

  const body = encodeURIComponent(bodyParts.join("\n"));
  return `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
}

export interface SendContactEmailResult {
  ok: boolean;
  configured: boolean;
  error?: string;
}

export async function sendContactEmail(
  values: ContactFormValues
): Promise<SendContactEmailResult> {
  if (!isEmailProviderConfigured()) {
    return {
      ok: false,
      configured: false,
      error: "Transactional email provider is not configured on this deployment.",
    };
  }

  const apiKey = process.env.EMAIL_API_KEY!.trim();
  const toEmail = process.env.CONTACT_TO_EMAIL!.trim();
  const fromEmail = process.env.CONTACT_FROM_EMAIL!.trim();

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 9000);

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: values.email,
        subject: `[Portfolio Contact] ${values.subject}`,
        text: [
          `Name: ${values.fullName}`,
          `Email: ${values.email}`,
          `Subject: ${values.subject}`,
          "",
          values.message,
        ].join("\n"),
      }),
      signal: controller.signal,
    });

    if (!response.ok) {
      return {
        ok: false,
        configured: true,
        error: "Email delivery service rejected the request. Please use direct email.",
      };
    }

    return { ok: true, configured: true };
  } catch {
    return {
      ok: false,
      configured: true,
      error: "Email delivery request failed or timed out. Please use direct email.",
    };
  } finally {
    clearTimeout(timeout);
  }
}
