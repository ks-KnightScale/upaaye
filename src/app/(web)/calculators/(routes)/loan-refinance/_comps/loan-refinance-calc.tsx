"use client";
import { Sparkle } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import NeuButton from "@/core/components/neu-button";

const containerVariants: Variants = {
  hidden: {
    y: 20,
    opacity: 0,
  },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.3,
      staggerChildren: 0.3,
      when: "beforeChildren",
    },
  },
  exit: {
    y: 20,
    opacity: 0,
    transition: {
      duration: 0.3,
      when: "afterChildren",
    },
  },
};

const childVariants: Variants = {
  hidden: {
    x: -20,
    opacity: 0,
  },
  visible: {
    x: 0,
    opacity: 1,
    transition: {
      duration: 0.3,
    },
  },
};

export const LoanRefinanceCalc = () => {
  const [calcStep, setCalcStep] = useState<"1" | "2">("1");

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-8">
      <motion.div
        layout
        className="p-5 bg-gradient-to-b from-uppaye via-transparent to-neutral-800 rounded-lg flex flex-col gap-6 border border-neutral-700"
      >
        <div className="items-center flex justify-center">
          <div className="relative inline-flex">
            <div
              className="w-[40%] h-[40%] absolute inset-0 m-auto -translate-y-[10%] blur-3xl -z-10 rounded-full bg-indigo-600"
              aria-hidden="true"
            ></div>
            <Image
              className="inline-flex"
              src={
                "https://1finance.co.in/images/calculator/mainlanding/loan.svg"
              }
              width={100}
              height={100}
              alt="Card 01"
            />
          </div>
        </div>
        <div className="">
          <div className="text-xl font-semibold text-center">
            What is Loan Refinancing?
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <div className="flex flex-row gap-2">
            <div className="shrink-0 mt-[2px]">
              <Sparkle className="w-4 h-4" />
            </div>
            <div className="text-sm">
              Loan refinancing involves replacing an existing loan with a new
              one that offers better terms. The process aims to optimise your
              loan by altering key loan conditions.
            </div>
          </div>

          <div className="flex flex-row gap-2">
            <div className="shrink-0 mt-[2px]">
              <Sparkle className="w-4 h-4" />
            </div>
            <div className="text-sm">
              The new loan pays off the existing one(s) and comes with its own
              set of terms, ideally more advantageous.
            </div>
          </div>

          <div className="flex flex-row gap-2">
            <div className="shrink-0 mt-[2px]">
              <Sparkle className="w-4 h-4" />
            </div>
            <div className="text-sm">
              Besides interest rate reduction, refinancing can offer benefits
              like improved loan management, financial flexibility, and
              long-term savings.
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div
        layout
        className="border border-neutral-800 bg-gradient-to-b from-neutral-950 via-transparent to-neutral-800 rounded-lg p-5 overflow-hidden"
      >
        <AnimatePresence mode="wait">
          {calcStep === "1" && (
            <motion.div
              key="1"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <motion.div
                className="text-xl font-semibold text-center mb-5"
                variants={childVariants}
              >
                Current Loan Details
              </motion.div>

              <motion.div
                className="flex flex-col gap-3"
                variants={childVariants}
              >
                <div className="flex flex-col mb-5">
                  <label className="space-y-1">
                    <div className="text-sm">Current Loan Amount</div>
                    <div className="w-full relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-white/90">
                        ₹
                      </span>
                      <input
                        className="border border-neutral-700 bg-transparent px-7 w-full py-3 outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                        placeholder="Current Loan Amount"
                        type="number"
                      />
                    </div>
                  </label>
                </div>

                <div className="flex flex-col mb-5">
                  <label className="space-y-1">
                    <div className="text-sm">Current Interest Rate</div>
                    <div className="w-full relative">
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-white/90">
                        %
                      </span>
                      <input
                        className="border border-neutral-700 bg-transparent px-7 w-full py-3 outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                        placeholder="Current Interest Rate"
                        type="number"
                      />
                    </div>
                  </label>
                </div>

                <div className="flex flex-col mb-5">
                  <label className="space-y-1">
                    <div className="text-sm">
                      Remaining Loan Tenure (Months)
                    </div>
                    <div className="w-full relative">
                      <input
                        className="border border-neutral-700 bg-transparent px-7 w-full py-3 outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                        placeholder="Remaning Loan Tenure"
                        type="number"
                      />
                    </div>
                  </label>
                </div>
              </motion.div>

              <motion.div className="flex items-center justify-end gap-5">
                <NeuButton
                  type="button"
                  text="Next"
                  classNames={{
                    buttonClassName: "text-black text-[15px]",
                    containerClassName: "h-16",
                  }}
                  onClick={() => {
                    setCalcStep("2");
                  }}
                />
              </motion.div>
            </motion.div>
          )}

          {calcStep === "2" && (
            <motion.div
              key="2"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <motion.div
                className="text-xl font-semibold text-center mb-5"
                variants={childVariants}
              >
                New Loan Details
              </motion.div>
              <motion.div
                className="flex flex-col gap-3"
                variants={childVariants}
              >
                <div className="flex flex-col mb-5">
                  <label className="space-y-1">
                    <div className="text-sm">New Loan Amount</div>
                    <div className="w-full relative">
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-white/90">
                        ₹
                      </span>
                      <input
                        className="border border-neutral-700 bg-transparent px-7 w-full py-3 outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                        placeholder="New Loan Amount"
                        type="number"
                      />
                    </div>
                  </label>
                </div>

                <div className="flex flex-col mb-5">
                  <label className="space-y-1">
                    <div className="text-sm">New Interest Rate</div>
                    <div className="w-full relative">
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-white/90">
                        %
                      </span>
                      <input
                        className="border border-neutral-700 bg-transparent px-7 w-full py-3 outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                        placeholder="New Interest Rate"
                        type="number"
                      />
                    </div>
                  </label>
                </div>

                <div className="flex flex-col mb-5">
                  <label className="space-y-1">
                    <div className="text-sm">New Loan Tenure (Months)</div>
                    <div className="w-full relative">
                      <input
                        className="border border-neutral-700 bg-transparent px-7 w-full py-3 outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                        placeholder="New Loan Tenure"
                        type="number"
                      />
                    </div>
                  </label>
                </div>
              </motion.div>

              <motion.div className="flex items-center justify-end gap-5">
                <NeuButton
                  type="button"
                  text="Back"
                  classNames={{
                    buttonClassName: "text-black text-[15px]",
                    containerClassName: "h-16",
                  }}
                  onClick={() => {
                    setCalcStep("1");
                  }}
                />
                <NeuButton
                  type="button"
                  text="Calculate"
                  classNames={{
                    buttonClassName: "text-black text-[15px]",
                    containerClassName: "h-16",
                  }}
                />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};
