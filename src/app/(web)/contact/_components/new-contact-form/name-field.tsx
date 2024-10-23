import { useFormContext } from "react-hook-form";
import { motion } from "framer-motion";

import { FormValues } from ".";
import { cn } from "@/lib/utils";

interface Props {
  setStepFn: (newStep: string) => void;
}

export const NameField = ({ setStepFn }: Props) => {
  const form = useFormContext<FormValues>();

  return (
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
  );
};
