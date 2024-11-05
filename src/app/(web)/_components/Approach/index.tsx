"use client";
import { motion } from "framer-motion";

import { LampContainer } from "@/core/components/Lamp";
import { TextAnimate } from "@/core/components/Text-Animate";
import { Box } from "@/core/components/rotate-box";

export default function Approach() {
  return (
    <section className="relative py-[43px] lg:py-[72px]">
      <div className="flex flex-col gap-5 ">
        <LampContainer>
          <motion.h1
            initial={{ opacity: 0.5, y: 10 }}
            whileInView={{ opacity: 1, y: -130 }}
            transition={{
              delay: 0.3,
              duration: 0.8,
              ease: "easeInOut",
            }}
            className="mt-8 bg-gradient-to-br from-white to-slate-300 bg-clip-text text-center text-4xl tracking-normal text-transparent md:text-7xl max-[640px]:text-[40px] max-[640px]:leading-[44px] text-[56px] leading-[1.1] font-[680]"
          >
            Our Approach
          </motion.h1>

          <motion.div
            className="text-center"
            initial={{ opacity: 0.5, y: 10 }}
            whileInView={{ opacity: 1, y: -40 }}
            transition={{
              delay: 0.3,
              duration: 0.8,
              ease: "easeInOut",
            }}
          >
            No hidden fees. No confusing terms. Just straightforward financial
            guidance.
          </motion.div>

          <div className="mt-1 flex items-center justify-center gap-6 text-xl lg:text-4xl font-semibold text-white flex-row md:gap-4 translate-y-20 mb-3">
            <span className="font-semibold">We Listen</span>
            {/* <span className="font-semibold">We</span>{" "}
            <span className="font-semibold">Listen</span>{" "} */}
            {/* <Box front="Listen" bottom="Analyze" back="Act" top="Repeat" /> */}
          </div>
          <div className="mt-1 flex items-center justify-center gap-6 text-xl lg:text-4xl font-semibold text-white flex-row md:gap-4 translate-y-20 mb-3">
            <span className="font-semibold">We Analyze</span>
            {/* <span className="font-semibold">We</span>{" "}
            <span className="font-semibold">Analyze</span>{" "} */}
            {/* <Box front="Listen" bottom="Analyze" back="Act" top="Repeat" /> */}
          </div>
          <div className="mt-1 flex items-center justify-center gap-6 text-xl lg:text-4xl font-semibold text-white flex-row md:gap-4 translate-y-20">
            <span className="font-semibold">We Act</span>
            {/* <span className="font-semibold">We</span>{" "}
            <span className="font-semibold">Act</span>{" "} */}
            {/* <Box front="Listen" bottom="Analyze" back="Act" top="Repeat" /> */}
          </div>
        </LampContainer>
        {/* <div className="text-2xl lg:text-7xl font-semibold max-w-[60ch] capitalize">
          Our Approach
        </div> */}
      </div>
    </section>
  );
}
