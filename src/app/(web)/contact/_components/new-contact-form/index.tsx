"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryState } from "nuqs";
import { useForm, FormProvider } from "react-hook-form";
import { useState, useTransition } from "react";
import { toast } from "sonner";
import { z } from "zod";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/core/components/ui/Select";

const contactFormSchema = z.object({
  name: z.string(),
  email: z.string().email(),
  whatRepresent: z.string(), // individual or business
  interestedInService: z.string(),
  consultationTime: z.string(),
  query: z.string(),
});

export type FormValues = z.infer<typeof contactFormSchema>;

export const NewContactForm = () => {
  const [step, setStep] = useQueryState("step", { defaultValue: "name" });
  const [error, setError] = useState("");

  const setStepFn = (newStep: string) => {
    setStep(newStep);
  };

  const form = useForm<FormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      whatRepresent: "individual",
      interestedInService: "",
      consultationTime: "",
      query: "",
    },
  });

  const [isPending, startTransition] = useTransition();

  const onSubmit = (values: FormValues) => {
    startTransition(() => {
      const body = [
        `Name: ${values.name}`,
        `Email: ${values.email}`,
        `Individual / Business: ${values.whatRepresent}`,
        `Interested in: ${values.interestedInService}`,
        `Preferred consultation time: ${values.consultationTime}`,
        "",
        values.query,
      ].join("\n");

      window.location.href = `mailto:upaayeconsultingmaster@gmail.com?subject=${encodeURIComponent(
        `Contact: ${values.name}`
      )}&body=${encodeURIComponent(body)}`;

      toast.success("Opening your email app to send the query.");
      form.reset();
      setStepFn("name");
    });
  };

  return (
    <FormProvider {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="p-8 border transition-all duration-[750ms] glass-nav max-w-3xl mx-auto w-full border-white/10 bg-gradient-to-br from-white/20 to-white/5 backdrop-blur-xl rounded-2xl mt-20"
      >
        <AnimatePresence mode="wait">
          {step === "name" && (
            <motion.div
              key="name"
              className="space-y-3"
              initial={{
                y: 20,
                opacity: 0,
              }}
              animate={{
                y: 0,
                opacity: 1,
                transition: {
                  duration: 0.2,
                },
              }}
              exit={{
                y: 20,
                opacity: 0,
                transition: {
                  duration: 0.2,
                },
              }}
            >
              <label htmlFor="name" className="mb-3">
                Name
              </label>
              <input
                type="text"
                placeholder="Your name..."
                className={cn(
                  `transition-colors duration-[750ms] placeholder-white/70 p-2 rounded-md w-full focus:outline-0 bg-transparent border border-white/10`
                )}
                {...form.register("name")}
              />

              <div className="flex items-center justify-end">
                <button
                  type="button"
                  className="relative scale-100 overflow-hidden rounded-lg bg-gradient-to-br from-uppaye to-uppaye px-4 py-2 font-medium text-white transition-transform hover:scale-105 active:scale-95"
                  onClick={() => {
                    if (form.watch("name") === "") {
                      setError("Name is required");
                      return;
                    }
                    setStepFn("email");
                    setError("");
                  }}
                >
                  Next
                </button>
              </div>
              {step === "name" && error && (
                <p className="text-red-500 text-sm mt-2">{error}</p>
              )}
            </motion.div>
          )}
          {step === "email" && (
            <motion.div
              key="email"
              className="space-y-3"
              initial={{
                y: 20,
                opacity: 0,
              }}
              animate={{
                y: 0,
                opacity: 1,
                transition: {
                  duration: 0.2,
                },
              }}
              exit={{
                y: 20,
                opacity: 0,
                transition: {
                  duration: 0.2,
                },
              }}
            >
              <label htmlFor="email" className="mb-3">
                Email
              </label>
              <input
                id="email"
                type="email"
                placeholder="Your email..."
                className={cn(
                  `transition-colors duration-[750ms] placeholder-white/70 p-2 rounded-md w-full focus:outline-0 bg-transparent border border-white/10`
                )}
                {...form.register("email")}
              />

              <div className="flex items-center justify-between">
                <button
                  type="button"
                  className="relative scale-100 overflow-hidden rounded-lg bg-gradient-to-br from-uppaye to-uppaye px-4 py-2 font-medium text-white transition-transform hover:scale-105 active:scale-95"
                  onClick={() => {
                    setStepFn("name");
                  }}
                >
                  Back
                </button>

                <button
                  type="button"
                  className="relative scale-100 overflow-hidden rounded-lg bg-gradient-to-br from-uppaye to-uppaye px-4 py-2 font-medium text-white transition-transform hover:scale-105 active:scale-95"
                  onClick={() => {
                    if (form.watch("email") === "") {
                      setError("Email is required");
                      return;
                    }
                    setStepFn("represent");
                    setError("");
                  }}
                >
                  Next
                </button>
              </div>
              {step === "email" && error && (
                <p className="text-red-500 text-sm mt-2">{error}</p>
              )}
            </motion.div>
          )}
          {step === "represent" && (
            <motion.div
              key="represent"
              className="space-y-3"
              initial={{
                y: 20,
                opacity: 0,
              }}
              animate={{
                y: 0,
                opacity: 1,
                transition: {
                  duration: 0.2,
                },
              }}
              exit={{
                y: 20,
                opacity: 0,
                transition: {
                  duration: 0.2,
                },
              }}
            >
              <label htmlFor="represent" className="mb-3">
                Are You an Individual or a Business
              </label>
              <div>
                <div className="radio-input">
                  <label className="label">
                    <input
                      type="radio"
                      id="value-1"
                      value="individual"
                      {...form.register("whatRepresent")}
                    />
                    <p className="text">Individual</p>
                  </label>
                  <label className="label">
                    <input
                      type="radio"
                      id="value-2"
                      value="business"
                      {...form.register("whatRepresent")}
                    />
                    <p className="text">Business</p>
                  </label>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <button
                  type="button"
                  className="relative scale-100 overflow-hidden rounded-lg bg-gradient-to-br from-uppaye to-uppaye px-4 py-2 font-medium text-white transition-transform hover:scale-105 active:scale-95"
                  onClick={() => {
                    setStepFn("email");
                  }}
                >
                  Back
                </button>

                <button
                  type="button"
                  className="relative scale-100 overflow-hidden rounded-lg bg-gradient-to-br from-uppaye to-uppaye px-4 py-2 font-medium text-white transition-transform hover:scale-105 active:scale-95"
                  onClick={() => {
                    if (form.watch("whatRepresent") === "") {
                      setError("Please select an option");
                      return;
                    }
                    setStepFn("services");
                    setError("");
                  }}
                >
                  Next
                </button>
                {step === "represent" && error && (
                  <p className="text-red-500 text-sm mt-2">{error}</p>
                )}
              </div>
            </motion.div>
          )}
          {step === "services" && (
            <motion.div
              key="services"
              className="space-y-3"
              initial={{
                y: 20,
                opacity: 0,
              }}
              animate={{
                y: 0,
                opacity: 1,
                transition: {
                  duration: 0.2,
                },
              }}
              exit={{
                y: 20,
                opacity: 0,
                transition: {
                  duration: 0.2,
                },
              }}
            >
              <label htmlFor="services" className="mb-3">
                Service You're Interested In:
              </label>
              <div>
                <Select
                  value={form.watch("interestedInService")}
                  onValueChange={(value) => {
                    form.setValue("interestedInService", value);
                  }}
                >
                  <SelectTrigger
                    id="size"
                    className={cn(
                      "mt-2 border transition-colors duration-[750ms] text-white border-white/10",
                      "bg-transparent hover:bg-transparent"
                    )}
                  >
                    <SelectValue placeholder="Select" className="text-white" />
                  </SelectTrigger>
                  <SelectContent>
                    {[
                      {
                        value: "Wealth Management",
                        label: "Wealth Management",
                      },
                      {
                        value: "Retirement Planning",
                        label: "Retirement Planning",
                      },
                      {
                        value: "Tax Planning and Preparation",
                        label: "Tax Planning and Preparation",
                      },
                      {
                        value: "Estate Planning",
                        label: "Estate Planning",
                      },
                      {
                        value: "Know Your Policy",
                        label: "Know Your Policy",
                      },
                      {
                        value: "Insurance Planning",
                        label: "Insurance Planning",
                      },
                      {
                        value: "Claims Solutions",
                        label: "Claims Solutions",
                      },
                      {
                        value: "Corporate Financial Advisory",
                        label: "Corporate Financial Advisory",
                      },
                      {
                        value: "Business Planning and Strategy",
                        label: "Business Planning and Strategy",
                      },
                      {
                        value: "Tax Compliance and Strategy",
                        label: "Tax Compliance and Strategy",
                      },
                      {
                        value: "Employee Benefits Planning",
                        label: "Employee Benefits Planning",
                      },
                      {
                        value: "Startup Financial Services",
                        label: "Startup Financial Services",
                      },
                    ].map((item) => (
                      <SelectItem key={item.value} value={item.value}>
                        {item.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center justify-between">
                <button
                  type="button"
                  className="relative scale-100 overflow-hidden rounded-lg bg-gradient-to-br from-uppaye to-uppaye px-4 py-2 font-medium text-white transition-transform hover:scale-105 active:scale-95"
                  onClick={() => {
                    setStepFn("represent");
                  }}
                >
                  Back
                </button>

                <button
                  type="button"
                  className="relative scale-100 overflow-hidden rounded-lg bg-gradient-to-br from-uppaye to-uppaye px-4 py-2 font-medium text-white transition-transform hover:scale-105 active:scale-95"
                  onClick={() => {
                    if (form.watch("interestedInService") === "") {
                      setError("Please select a service");
                      return;
                    }
                    setStepFn("time");
                    setError("");
                  }}
                >
                  Next
                </button>
              </div>
              {step === "services" && error && (
                <p className="text-red-500 text-sm mt-2">{error}</p>
              )}
            </motion.div>
          )}
          {step === "time" && (
            <motion.div
              key="time"
              className="space-y-3"
              initial={{
                y: 20,
                opacity: 0,
              }}
              animate={{
                y: 0,
                opacity: 1,
                transition: {
                  duration: 0.2,
                },
              }}
              exit={{
                y: 20,
                opacity: 0,
                transition: {
                  duration: 0.2,
                },
              }}
            >
              <label htmlFor="time" className="mb-3">
                Preferred Consultation Time
              </label>
              <div>
                <Select
                  value={form.watch("consultationTime")}
                  onValueChange={(value) => {
                    form.setValue("consultationTime", value);
                  }}
                >
                  <SelectTrigger
                    id="size"
                    className={cn(
                      "mt-2 border transition-colors duration-[750ms] text-white border-white/10",
                      "bg-transparent hover:bg-transparent"
                    )}
                  >
                    <SelectValue placeholder="Select" className="text-white" />
                  </SelectTrigger>
                  <SelectContent>
                    {[
                      { value: "Morning", label: "Morning" },
                      { value: "Afternoon", label: "Afternoon" },
                      { value: "Evening", label: "Evening" },
                      { value: "Flexible", label: "Flexible" },
                    ].map((item) => (
                      <SelectItem key={item.value} value={item.value}>
                        {item.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center justify-between">
                <button
                  type="button"
                  className="relative scale-100 overflow-hidden rounded-lg bg-gradient-to-br from-uppaye to-uppaye px-4 py-2 font-medium text-white transition-transform hover:scale-105 active:scale-95"
                  onClick={() => {
                    setStepFn("services");
                  }}
                >
                  Back
                </button>

                <button
                  type="button"
                  className="relative scale-100 overflow-hidden rounded-lg bg-gradient-to-br from-uppaye to-uppaye px-4 py-2 font-medium text-white transition-transform hover:scale-105 active:scale-95"
                  onClick={() => {
                    if (form.watch("consultationTime") === "") {
                      setError("Please select a time");
                      return;
                    }
                    setStepFn("query");
                    setError("");
                  }}
                >
                  Next
                </button>
              </div>
              {step === "time" && error && (
                <p className="text-red-500 text-sm mt-2">{error}</p>
              )}
            </motion.div>
          )}

          {step === "query" && (
            <motion.div
              key="name"
              className="space-y-3"
              initial={{
                y: 20,
                opacity: 0,
              }}
              animate={{
                y: 0,
                opacity: 1,
                transition: {
                  duration: 0.2,
                },
              }}
              exit={{
                y: 20,
                opacity: 0,
                transition: {
                  duration: 0.2,
                },
              }}
            >
              <label htmlFor="query" className="mb-3">
                Tell us more about your needs and how we can help you
              </label>
              <textarea
                placeholder="Whatever your heart desires :)"
                className={`transition-colors duration-[750ms] min-h-[150px] resize-none placeholder-white/70 p-2 rounded-md w-full focus:outline-0 bg-transparent border border-white/10`}
                {...form.register("query")}
              />

              <div className="flex items-center justify-between">
                <button
                  type="button"
                  className="relative scale-100 overflow-hidden rounded-lg bg-gradient-to-br from-uppaye to-uppaye px-4 py-2 font-medium text-white transition-transform hover:scale-105 active:scale-95"
                  onClick={() => {
                    setStepFn("time");
                  }}
                >
                  Back
                </button>

                <button
                  className="relative scale-100 overflow-hidden rounded-lg bg-gradient-to-br from-uppaye to-uppaye px-4 py-2 font-medium text-white transition-transform hover:scale-105 active:scale-95 flex items-center gap-1 disabled:opacity-50"
                  type="submit"
                  disabled={isPending}
                >
                  {isPending && (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                    >
                      <path
                        fill="currentColor"
                        d="M12,1A11,11,0,1,0,23,12,11,11,0,0,0,12,1Zm0,19a8,8,0,1,1,8-8A8,8,0,0,1,12,20Z"
                        opacity=".25"
                      />
                      <path
                        fill="currentColor"
                        d="M10.14,1.16a11,11,0,0,0-9,8.92A1.59,1.59,0,0,0,2.46,12,1.52,1.52,0,0,0,4.11,10.7a8,8,0,0,1,6.66-6.61A1.42,1.42,0,0,0,12,2.69h0A1.57,1.57,0,0,0,10.14,1.16Z"
                      >
                        <animateTransform
                          attributeName="transform"
                          dur="0.75s"
                          repeatCount="indefinite"
                          type="rotate"
                          values="0 12 12;360 12 12"
                        />
                      </path>
                    </svg>
                  )}
                  Submit
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </form>
    </FormProvider>
  );
};
