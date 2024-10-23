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

export const OldNewTaxCalc = () => {
  const [calcStep, setCalcStep] = useState<
    "basic-details" | "deductions-exemptions"
  >("basic-details");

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
                "https://1finance.co.in/images/calculator/mainlanding/old.svg"
              }
              width={100}
              height={100}
              alt="Card 01"
            />
          </div>
        </div>

        <div className="">
          <div className="text-xl font-semibold text-center">
            Old vs New Income Tax
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <div className="flex flex-row gap-2">
            <div className="shrink-0 mt-[2px]">
              <Sparkle className="w-4 h-4" />
            </div>
            <div className="text-sm">
              The Old vs New Income Tax Calculator compares tax liabilities
              under both the old and new tax regimes, helping individuals choose
              the ideal option for their needs.
            </div>
          </div>

          <div className="flex flex-row gap-2">
            <div className="shrink-0 mt-[2px]">
              <Sparkle className="w-4 h-4" />
            </div>
            <div className="text-sm">
              By entering basic details, you can easily compare the tax amounts
              payable under both the old and new regimes.
            </div>
          </div>
          <div className="flex flex-row gap-2">
            <div className="shrink-0 mt-[2px]">
              <Sparkle className="w-4 h-4" />
            </div>
            <div className="text-sm">
              Using our calculator will help you determine the best tax strategy
              and plan your investments accordingly.
            </div>
          </div>
        </div>
      </motion.div>
      <motion.div
        layout
        className="border border-neutral-800 bg-gradient-to-b from-neutral-950 via-transparent to-neutral-800 rounded-lg p-5 overflow-hidden"
      >
        <AnimatePresence mode="wait">
          {calcStep === "basic-details" && (
            <motion.div
              key="basic-details"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <motion.div
                className="text-xl font-semibold text-center mb-5"
                variants={childVariants}
              >
                Basic Details
              </motion.div>

              <motion.div
                className="flex flex-col gap-3"
                variants={childVariants}
              >
                <div className="flex flex-col mb-5">
                  <div className="text-sm">Financial Year</div>
                  <div>
                    <div className="radio-input">
                      <label className="label">
                        <input
                          type="radio"
                          id="value-1"
                          name="value-radio"
                          value="2024-25"
                        />
                        <p className="text">2024-25</p>
                      </label>
                      <label className="label">
                        <input
                          type="radio"
                          id="value-2"
                          name="value-radio"
                          value="2023-24"
                        />
                        <p className="text">2023-24</p>
                      </label>
                    </div>
                  </div>
                </div>

                <div className="relative w-full">
                  <label className="space-y-1">
                    <div className="text-sm">Your Age</div>
                    <select className="peer h-full w-full border border-neutral-700 bg-transparent px-3 py-3 text-sm font-normal outline outline-0 transition-all placeholder-shown:border placeholder-shown:border-blue-gray-200 placeholder-shown:border-t-blue-gray-200 empty:!bg-gray-900 focus:outline-0 disabled:border-0 disabled:bg-blue-gray-50">
                      <option
                        value="0-59"
                        className="appearance-none bg-transparent text-black"
                      >
                        0-59
                      </option>
                      <option
                        value="60-79"
                        className="appearance-none bg-transparent text-black"
                      >
                        60-79
                      </option>
                      <option
                        value="80_and_above"
                        className="appearance-none bg-transparent text-black"
                      >
                        80 and above
                      </option>
                    </select>
                  </label>
                </div>

                <div className="flex flex-col mb-5">
                  <label className="space-y-1">
                    <div className="text-sm">Salary Income (Yearly)</div>
                    <div className="w-full relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-white/90">
                        ₹
                      </span>
                      <input
                        className="border border-neutral-700 bg-transparent px-7 w-full py-3 outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                        placeholder="Salary Income"
                        type="number"
                      />
                    </div>
                  </label>
                </div>

                <div className="flex flex-col mb-5">
                  <label className="space-y-1">
                    <div className="text-sm">Other Income</div>
                    <div className="w-full relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-white/90">
                        ₹
                      </span>
                      <input
                        className="border border-neutral-700 bg-transparent px-7 w-full py-3 outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                        placeholder="Other Income"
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
                    setCalcStep("deductions-exemptions");
                  }}
                />
              </motion.div>
            </motion.div>
          )}

          {calcStep === "deductions-exemptions" && (
            <motion.div
              key="deductions-exemptions"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <motion.div className="text-xl" variants={childVariants}>
                <motion.div className="text-xl mb-5" variants={childVariants}>
                  Deductions and Exemptions
                </motion.div>

                <div className="relative w-full mb-5">
                  <label className="space-y-1">
                    <div className="text-sm text-left">
                      Select Exemption/Deduction
                    </div>
                    <select className="peer h-full w-full border border-neutral-700 bg-transparent px-3 py-3 text-sm font-normal outline outline-0 transition-all placeholder-shown:border placeholder-shown:border-blue-gray-200 placeholder-shown:border-t-blue-gray-200 empty:!bg-gray-900 focus:outline-0 disabled:border-0 disabled:bg-blue-gray-50">
                      <option
                        value="0-59"
                        className="appearance-none bg-transparent text-black"
                      >
                        Exempted HRA, 10(13A)
                      </option>
                      <option
                        value="60-79"
                        className="appearance-none bg-transparent text-black"
                      >
                        EPF, PPF, ELSS, School fees, Etc, 80C
                      </option>
                      <option
                        value="80_and_above"
                        className="appearance-none bg-transparent text-black"
                      >
                        Health Insurance Premium
                      </option>
                    </select>
                  </label>
                </div>

                <motion.div className="flex items-center justify-end gap-5">
                  <NeuButton
                    type="button"
                    text="Back"
                    classNames={{
                      buttonClassName: "text-black text-[15px]",
                      containerClassName: "h-16",
                    }}
                    onClick={() => {
                      setCalcStep("basic-details");
                    }}
                  />
                  <NeuButton
                    type="button"
                    text="Submit"
                    classNames={{
                      buttonClassName: "text-black text-[15px]",
                      containerClassName: "h-16",
                    }}
                  />
                </motion.div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};
