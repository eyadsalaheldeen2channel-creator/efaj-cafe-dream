import { sendOwnerNotification } from "./notify.functions";

export async function notifyOwner(subject: string, message: string) {
  try {
    await sendOwnerNotification({ data: { subject, message } });
    return true;
  } catch (e) {
    console.error("notifyOwner failed", e);
    return false;
  }
}
