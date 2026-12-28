import { notifyOwner } from "@lovable.dev/email-js";
import { supabaseAdmin } from "@/integrations/supabase/client.server";
import { CONTACT } from "@/lib/data";
import { sendTemplateEmail } from "@/lib/email-templates/send-email";
import type { Enquiry } from "@/lib/enquiry";

/** Saves the enquiry, then tells the team. The visitor's answer depends on the save alone. */
export async function saveEnquiry({ trap, location, ...enquiry }: Enquiry): Promise<{ ok: boolean }> {
  const id = crypto.randomUUID();
  const { error } = await supabaseAdmin
    .from("contact_submissions")
    .insert({ id, ...enquiry, location: location || null });
  if (error) {
    console.error("[enquiry] not saved:", error.message);
    return { ok: false };
  }
  if (trap) return { ok: true }; // a bot: stored, not emailed

  const { name, email, phone, service, message, page } = enquiry;
  await Promise.all([
    // Until the project has its own email domain, this email must not quote what the visitor typed.
    sendTemplateEmail("team-enquiry", CONTACT.email, {
      templateData: { email, service },
      idempotencyKey: `team-enquiry-${id}`,
      replyTo: email,
    }).catch((e: unknown) => console.error("[enquiry] team email not sent:", e)),
    notifyOwner(
      {
        subject: "New website enquiry",
        text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nService: ${service}\nPreferred location: ${location || "-"}\nPage: ${page}\n\n${message}`,
        replyTo: email,
      },
      { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `owner-enquiry-${id}` },
    ),
  ]);
  return { ok: true };
}
