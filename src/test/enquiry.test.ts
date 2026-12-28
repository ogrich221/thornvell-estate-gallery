import { beforeEach, expect, it, vi } from "vitest";
import { CONTACT } from "@/lib/data";

const { insert, sendTemplateEmail, notifyOwner } = vi.hoisted(() => ({
  insert: vi.fn(),
  sendTemplateEmail: vi.fn(),
  notifyOwner: vi.fn(),
}));
vi.mock("@/integrations/supabase/client.server", () => ({ supabaseAdmin: { from: () => ({ insert }) } }));
vi.mock("@/lib/email-templates/send-email", () => ({ sendTemplateEmail }));
vi.mock("@lovable.dev/email-js", () => ({ notifyOwner }));

import { saveEnquiry } from "@/lib/enquiry.server";

const enquiry = {
  name: "Ada Visitor", email: "ada@example.com", phone: "+1 555 010 0000", service: "Property Sales",
  message: "Please call me about a home.", trap: "", page: "/contact", language: "en",
};

beforeEach(() => {
  vi.clearAllMocks();
  insert.mockResolvedValue({ error: null });
  sendTemplateEmail.mockResolvedValue({ sent: true });
  notifyOwner.mockResolvedValue({ sent: true });
});

it("sends enquiries to the support and contact team address", async () => {
  expect(CONTACT.email).toBe("contactourteam@thornvellassests.click");
  expect(await saveEnquiry(enquiry)).toEqual({ ok: true });
  expect(sendTemplateEmail).toHaveBeenCalledWith("team-enquiry", CONTACT.email, expect.objectContaining({ replyTo: enquiry.email }));
});

it("keeps the enquiry when the email fails", async () => {
  vi.spyOn(console, "error").mockImplementation(() => {});
  sendTemplateEmail.mockRejectedValue(new Error("down"));
  expect(await saveEnquiry(enquiry)).toEqual({ ok: true });
  expect(insert).toHaveBeenCalledOnce();
});

it("tells the visitor when the enquiry was not saved, and emails nobody", async () => {
  vi.spyOn(console, "error").mockImplementation(() => {});
  insert.mockResolvedValue({ error: { message: "down" } });
  expect(await saveEnquiry(enquiry)).toEqual({ ok: false });
  expect(sendTemplateEmail).not.toHaveBeenCalled();
});
