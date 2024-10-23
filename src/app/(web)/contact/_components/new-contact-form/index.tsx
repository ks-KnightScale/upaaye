"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryState } from "nuqs";
import { useForm, FormProvider } from "react-hook-form";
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
  businessName: z.string().optional(),
  interestedInService: z.string(),
  consultationTime: z.string(),
  query: z.string(),
});

export type FormValues = z.infer<typeof contactFormSchema>;

export const NewContactForm = () => {
  const [step, setStep] = useQueryState("step", { defaultValue: "name" });

  console.log("Step", step);

  const setStepFn = (newStep: string) => {
    setStep(newStep);
  };

  const form = useForm<FormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      whatRepresent: "",
      businessName: "",
      interestedInService: "",
      consultationTime: "",
      query: "",
    },
  });

  const onSubmit = (values: FormValues) => {
    console.log(values);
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
                  className="relative scale-100 overflow-hidden rounded-lg bg-gradient-to-br from-uppaye to-uppaye px-4 py-2 font-medium text-white transition-transform hover:scale-105 active:scale-95"
                  onClick={() => {
                    setStepFn("email");
                  }}
                >
                  Next
                </button>
              </div>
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
                  className="relative scale-100 overflow-hidden rounded-lg bg-gradient-to-br from-uppaye to-uppaye px-4 py-2 font-medium text-white transition-transform hover:scale-105 active:scale-95"
                  onClick={() => {
                    setStepFn("name");
                  }}
                >
                  Back
                </button>

                <button
                  className="relative scale-100 overflow-hidden rounded-lg bg-gradient-to-br from-uppaye to-uppaye px-4 py-2 font-medium text-white transition-transform hover:scale-105 active:scale-95"
                  onClick={() => {
                    setStepFn("represent");
                  }}
                >
                  Next
                </button>
              </div>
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
              <div>Individual or Business</div>

              <div className="flex items-center justify-between">
                <button
                  className="relative scale-100 overflow-hidden rounded-lg bg-gradient-to-br from-uppaye to-uppaye px-4 py-2 font-medium text-white transition-transform hover:scale-105 active:scale-95"
                  onClick={() => {
                    setStepFn("email");
                  }}
                >
                  Back
                </button>

                <button
                  className="relative scale-100 overflow-hidden rounded-lg bg-gradient-to-br from-uppaye to-uppaye px-4 py-2 font-medium text-white transition-transform hover:scale-105 active:scale-95"
                  onClick={() => {
                    setStepFn("services");
                  }}
                >
                  Next
                </button>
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
                <Select>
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
                      { value: "Service 1", label: "Service 1" },
                      { value: "Service 2", label: "Service 2" },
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
                  className="relative scale-100 overflow-hidden rounded-lg bg-gradient-to-br from-uppaye to-uppaye px-4 py-2 font-medium text-white transition-transform hover:scale-105 active:scale-95"
                  onClick={() => {
                    setStepFn("represent");
                  }}
                >
                  Back
                </button>

                <button
                  className="relative scale-100 overflow-hidden rounded-lg bg-gradient-to-br from-uppaye to-uppaye px-4 py-2 font-medium text-white transition-transform hover:scale-105 active:scale-95"
                  onClick={() => {
                    setStepFn("time");
                  }}
                >
                  Next
                </button>
              </div>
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
                <Select>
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
                  className="relative scale-100 overflow-hidden rounded-lg bg-gradient-to-br from-uppaye to-uppaye px-4 py-2 font-medium text-white transition-transform hover:scale-105 active:scale-95"
                  onClick={() => {
                    setStepFn("services");
                  }}
                >
                  Back
                </button>

                <button
                  className="relative scale-100 overflow-hidden rounded-lg bg-gradient-to-br from-uppaye to-uppaye px-4 py-2 font-medium text-white transition-transform hover:scale-105 active:scale-95"
                  onClick={() => {
                    setStepFn("query");
                  }}
                >
                  Next
                </button>
              </div>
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
                  className="relative scale-100 overflow-hidden rounded-lg bg-gradient-to-br from-uppaye to-uppaye px-4 py-2 font-medium text-white transition-transform hover:scale-105 active:scale-95"
                  onClick={() => {
                    setStepFn("time");
                  }}
                >
                  Back
                </button>

                <button className="relative scale-100 overflow-hidden rounded-lg bg-gradient-to-br from-uppaye to-uppaye px-4 py-2 font-medium text-white transition-transform hover:scale-105 active:scale-95">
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
