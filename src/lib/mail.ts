import ContactEmail from "@/emails/contact-email";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

// const domain = process.env.NEXT_PUBLIC_APP_URL;

export const sendContactEmail = async (data: {
  name: string;
  whatRepresent: string;
  email: string;
  query: string;
  interestedInService: string;
  consultationTime: string;
}) => {
  await resend.emails.send({
    from: "contact@upaayeconsulting.com",
    to: "upaayeconsultingmaster@gmail.com",
    // to: "vibhorshandilya4@gmail.com",
    subject: "Contact",
    react: ContactEmail({ ...data }),
  });
};
