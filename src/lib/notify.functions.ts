import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const OWNER_EMAIL = "eyadsalaheldeen2channel@gmail.com";

export const sendOwnerNotification = createServerFn({ method: "POST" })
  .inputValidator((input) =>
    z.object({
      subject: z.string().min(1).max(200),
      message: z.string().min(1).max(5000),
    }).parse(input)
  )
  .handler(async ({ data }) => {
    try {
      const { sendTransactionalEmail } = await import("@/lib/email/send.server");
      await sendTransactionalEmail({
        templateName: "owner-notification",
        recipientEmail: OWNER_EMAIL,
        idempotencyKey: `owner-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        templateData: { subject: data.subject, message: data.message },
      });
      return { ok: true };
    } catch (e) {
      console.error("Email send failed (likely email infra not yet configured):", e);
      return { ok: false, error: "email_not_configured" };
    }
  });
