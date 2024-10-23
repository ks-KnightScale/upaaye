import { Metadata } from "next";
import { Suspense } from "react";
import ShiftingContactForm from "./_components/contact-form";
import { NewContactForm } from "./_components/new-contact-form";

export const metadata: Metadata = {
  title: "Contact us",
};

const ContactPage = () => {
  return (
    <div className="min-h-screen">
      <div className="isolate py-[124px] sm:py-[160px] px-0 relative">
        <div className="pl-[var(--page-padding-left)] pr-[var(--page-padding-right)] max-w-[calc(var(--page-max-width)+var(--page-padding-left)+var(--page-padding-right))] w-full mx-auto mb-24">
          <div className="flex flex-col">
            <div className="flex flex-col items-center justify-center gap-5 mb-5">
              <div className="text-4xl font-semibold text-center">
                Let's Start Your Journey
              </div>
            </div>

            {/* <ShiftingContactForm /> */}
            <Suspense>
              <NewContactForm />
            </Suspense>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
