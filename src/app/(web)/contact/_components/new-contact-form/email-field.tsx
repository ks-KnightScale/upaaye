import { useFormContext } from "react-hook-form";
import { motion } from "framer-motion";

import { FormValues } from ".";
import { cn } from "@/lib/utils";

interface Props {
  setStepFn: (newStep: string) => void;
}

export const EmailField = ({ setStepFn }: Props) => {
  const form = useFormContext<FormValues>();

  return (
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
  );
};
