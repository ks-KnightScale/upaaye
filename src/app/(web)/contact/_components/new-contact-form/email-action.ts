"use server";

import { sendContactEmail } from "@/lib/mail";
import { z } from "zod";

const contactFormSchema = z.object({
  name: z.string(),
  email: z.string().email(),
  whatRepresent: z.string(), // individual or business
  interestedInService: z.string(),
  consultationTime: z.string(),
  query: z.string(),
});

export const sendContactEmailAction = async (
  values: z.infer<typeof contactFormSchema>
) => {
  const validatedFields = contactFormSchema.safeParse(values);

  if (!validatedFields.success) {
    return {
      success: false,
      message: "Invalid Information.",
    };
  }

  const emailData = validatedFields.data;

  await sendContactEmail(emailData);

  return {
    success: true,
    message: "Query Sent.",
  };
};
