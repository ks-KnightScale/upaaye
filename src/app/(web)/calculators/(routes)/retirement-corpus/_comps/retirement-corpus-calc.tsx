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
export const RetirementCorpusCalc = () => {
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
                "https://1finance.co.in/images/calculator/mainlanding/corpus.svg"
              }
              width={100}
              height={100}
              alt="Card 01"
            />
          </div>
        </div>

        <div className="">
          <div className="text-xl font-semibold text-center">
            What does Retirement Corpus mean?
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <div className="flex flex-row gap-2">
            <div className="shrink-0 mt-[2px]">
              <Sparkle className="w-4 h-4" />
            </div>
            <div className="text-sm">
              Retirement corpus refers to the total amount of money or savings
              that an individual has accumulated by the time they retire to
              support their lifestyle and expenses after retirement. This corpus
              is crucial for ensuring that the individual has a financially
              secure and comfortable life after they stop earning a regular
              income.
            </div>
          </div>

          <div className="flex flex-row gap-2">
            <div className="shrink-0 mt-[2px]">
              <Sparkle className="w-4 h-4" />
            </div>
            <div className="text-sm">
              The size of the retirement corpus would depend on various factors,
              including the individual's lifestyle choices, healthcare needs,
              inflation rates, and expected after retirement expenses, among
              others. It's advisable to plan and start building the retirement
              corpus well in advance to meet the financial goals set for the
              retirement years.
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
                className="flex flex-col gap-3"
                variants={childVariants}
              >
                <div className="flex flex-col mb-5">
                  <label className="space-y-1">
                    <div className="text-sm">Years to Retirement</div>
                    <div className="w-full relative">
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-white/90">
                        Years
                      </span>
                      <input
                        className="border border-neutral-700 bg-transparent px-7 w-full py-3 outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                        placeholder="Years to Retirement"
                        type="number"
                      />
                    </div>
                  </label>
                </div>

                <div className="flex flex-col mb-5">
                  <label className="space-y-1">
                    <div className="text-sm">Current Annual Expenses</div>
                    <div className="w-full relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-white/90">
                        ₹
                      </span>
                      <input
                        className="border border-neutral-700 bg-transparent px-7 w-full py-3 outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                        placeholder="Current Annual Expenses"
                        type="number"
                      />
                    </div>
                  </label>
                </div>

                <div className="flex flex-col mb-5">
                  <label className="space-y-1">
                    <div className="text-sm">
                      Expected Inflation till Retirement
                    </div>
                    <div className="w-full relative">
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-white/90">
                        %
                      </span>
                      <input
                        className="border border-neutral-700 bg-transparent px-7 w-full py-3 outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                        placeholder="Expected Inflation"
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
                className="flex flex-col gap-3"
                variants={childVariants}
              >
                <div className="flex flex-col mb-5">
                  <label className="space-y-1">
                    <div className="text-sm">
                      Life Expectancy after Retirement
                    </div>
                    <div className="w-full relative">
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-white/90">
                        Years
                      </span>
                      <input
                        className="border border-neutral-700 bg-transparent px-7 w-full py-3 outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                        placeholder="Life Expectancy after Retirement"
                        type="number"
                      />
                    </div>
                  </label>
                </div>

                <div className="flex flex-col mb-5">
                  <label className="space-y-1">
                    <div className="text-sm">
                      Expected Inflation after Retirement
                    </div>
                    <div className="w-full relative">
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-white/90">
                        %
                      </span>
                      <input
                        className="border border-neutral-700 bg-transparent px-7 w-full py-3 outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                        placeholder="Expected Inflation after Retirement"
                        type="number"
                      />
                    </div>
                  </label>
                </div>

                <div className="flex flex-col mb-5">
                  <label className="space-y-1">
                    <div className="text-sm">
                      Expected Returns after Retirement
                    </div>
                    <div className="w-full relative">
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-white/90">
                        %
                      </span>
                      <input
                        className="border border-neutral-700 bg-transparent px-7 w-full py-3 outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                        placeholder="Expected Returns after Retirement"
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
