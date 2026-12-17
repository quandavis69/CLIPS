// Only measure requests accepted by a delivery channel. Never send form fields.
export async function recordQuote(response: Response, form: "contact" | "maintenance") {
  if (!response.ok) return;
  try {
    const result = await response.json();
    if (result?.ok !== true || (result.sms !== true && result.email !== true)) return;
    const analytics = window as Window & { gtag?: (...args: unknown[]) => void };
    analytics.gtag?.("event", "generate_lead", {
      form_name: form,
      send_to: "G-63Q65P448G",
    });
  } catch {
    // Analytics must never interrupt the quote or trigger the email fallback.
  }
}
