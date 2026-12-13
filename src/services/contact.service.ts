
import { randomUUID } from "crypto";
import type { ContactInquiryInput } from "@/types/contact.schema";

export interface ContactInquiryResult {
  inquiryId: string;
}

export async function createContactInquiry(
  input: ContactInquiryInput,
): Promise<ContactInquiryResult> {
  const inquiryId = randomUUID();

  // Temporary stub: database storage and email delivery
  // will be implemented in a future issue.
  // Never log personal information or the message body.
  console.info("[Contact Inquiry]", {
    inquiryType: input.inquiryType,
    timestamp: new Date().toISOString(),
  });

  return { inquiryId };
}

