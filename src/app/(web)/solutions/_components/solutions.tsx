"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PersonalSolutions } from "./personal-solutions/solutions";
import { BusinessSolutions } from "./business-solutions/solutions";
import Link from "next/link";
import { Personal } from "./personal";
import { Business } from "./business";

export const Solutions = () => {
  const [which, setWhich] = useState<"personal" | "business">("personal");

  return (
    <div className="mt-10">
      <div className="flex flex-col gap-5">
        <div className="flex flex-row items-center gap-3 self-center">
          {["personal", "business"].map((btn) => {
            return (
              <button
                key={btn}
                className="relative py-2 px-4 rounded-3xl z-[1] capitalize"
                onClick={() => setWhich(btn as "personal" | "business")}
              >
                <AnimatePresence>
                  {which === btn && (
                    <motion.div
                      layoutId="bg"
                      className="absolute inset-0 z-[-1] bg-zinc-700 rounded-3xl"
                    />
                  )}
                </AnimatePresence>
                {btn}
              </button>
            );
          })}
        </div>

        {/* <div className="text-center text-xl">
          {which === "personal"
            ? "Personal Finance Solutions"
            : "Business Finance Solutions"}
        </div> */}
      </div>

      {which === "personal" ? <Personal /> : <Business />}

      <div className="mt-10">
        <div className="flex flex-col items-center justify-center gap-5">
          <div className="text-4xl font-semibold text-center">
            Need help choosing the right solution?
          </div>

          <Link
            href="/contact"
            className="relative scale-100 overflow-hidden rounded-lg bg-gradient-to-br from-uppaye to-uppaye px-4 py-2 font-medium text-white transition-transform hover:scale-105 active:scale-95"
          >
            Contact Us for Guidance Action
          </Link>
        </div>
      </div>
    </div>
  );
};
