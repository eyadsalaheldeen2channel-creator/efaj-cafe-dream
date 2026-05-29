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
    // Email infra will be wired here once domain is configured.
    // For now we log on server so the user can see notifications in logs.
    console.log("[OWNER NOTIFICATION]", OWNER_EMAIL, data.subject, "\n", data.message);
    return { ok: true, owner: OWNER_EMAIL, subject: data.subject };
  });
