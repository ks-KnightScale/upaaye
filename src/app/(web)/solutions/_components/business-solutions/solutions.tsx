"use client";

import { cn } from "@/lib/utils";
import {
  useScroll,
  motion,
  useSpring,
  useTransform,
  useMotionValueEvent,
} from "framer-motion";
import { useRef, useState } from "react";
import { SolutionRow } from "./solution-row";

const Line = ({ className = "" }) => (
  <div
    className={cn(
      "h-px w-full via-zinc-400 from-[1%] from-zinc-200 to-zinc-600 absolute -z-0 dark:via-zinc-700 dark:from-zinc-900 dark:to-zinc-500",
      className
    )}
  />
);

const ContentContainer = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="relative w-full px-4 sm:px-6 md:px-8">
      <Line className="bg-gradient-to-l left-0 top-2 sm:top-4 md:top-6" />
      <Line className="bg-gradient-to-r bottom-2 sm:bottom-4 md:bottom-6 left-0" />

      <Line className="w-px bg-gradient-to-t right-2 sm:right-4 md:right-6 h-full inset-y-0" />
      <Line className="w-px bg-gradient-to-t left-2 sm:left-4 md:left-6 h-full inset-y-0" />
      <div className="relative z-20 mx-auto py-20 px-10">{children}</div>
    </div>
  );
};

const solutionsData = [
  {
    id: 1,
    contentPosition: "ltr",
    contentImage:
      "https://img.freepik.com/free-photo/financial-investment-bull-market_587448-5071.jpg?semt=ais_hybrid",
    content: () => {
      return (
        <ContentContainer>
          <div className="flex flex-col gap-2">
            <div className="text-xl font-medium">
              Corporate Financial Advisory
            </div>
            <ul className="list-disc text-[15px] pl-2">
              <ul className="list-disc text-[15px] pl-2">
                {[
                  "Financial Management",
                  "Mergers and Acquisitions",
                  "Risk Management",
                ].map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </ul>
          </div>
        </ContentContainer>
      );
    },
  },
  {
    id: 2,
    contentPosition: "rtl",
    contentImage:
      "https://img.freepik.com/free-photo/financial-investment-bull-market_587448-5071.jpg?semt=ais_hybrid",
    content: () => {
      return (
        <ContentContainer>
          <div className="flex flex-col gap-2">
            <div className="text-xl font-medium">
              Business Planning and Strategy
            </div>
            <ul className="list-disc text-[15px] pl-2">
              <ul className="list-disc text-[15px] pl-2">
                {[
                  "Business Plan Development",
                  "Financial Forecasting",
                  "Strategic Formulation",
                ].map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </ul>
          </div>
        </ContentContainer>
      );
    },
  },
  {
    id: 3,
    contentPosition: "ltr",
    contentImage:
      "https://img.freepik.com/free-photo/financial-investment-bull-market_587448-5071.jpg?semt=ais_hybrid",
    content: () => {
      return (
        <ContentContainer>
          <div className="flex flex-col gap-2">
            <div className="text-xl font-medium">
              Tax Compliance and Strategy
            </div>
            <ul className="list-disc text-[15px] pl-2">
              <ul className="list-disc text-[15px] pl-2">
                {[
                  "Corporate Tax Planning",
                  "Tax Compliance",
                  "Tax Audits and Disputes",
                ].map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </ul>
          </div>
        </ContentContainer>
      );
    },
  },
  {
    id: 4,
    contentPosition: "rtl",
    contentImage:
      "https://img.freepik.com/free-photo/financial-investment-bull-market_587448-5071.jpg?semt=ais_hybrid",
    content: () => {
      return (
        <ContentContainer>
          <div className="flex flex-col gap-2">
            <div className="text-xl font-medium">
              Employee Benefits Planning
            </div>
            <ul className="list-disc text-[15px] pl-2">
              <ul className="list-disc text-[15px] pl-2">
                {[
                  "Health and Wellness Programs",
                  "Retirement Plans",
                  "Insurance Benefits",
                ].map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </ul>
          </div>
        </ContentContainer>
      );
    },
  },
  {
    id: 5,
    contentPosition: "ltr",
    contentImage:
      "https://img.freepik.com/free-photo/financial-investment-bull-market_587448-5071.jpg?semt=ais_hybrid",
    content: () => {
      return (
        <ContentContainer>
          <div className="flex flex-col gap-2">
            <div className="text-xl font-medium">
              Startup Financial Services
            </div>
            <ul className="list-disc text-[15px] pl-2">
              <ul className="list-disc text-[15px] pl-2">
                {[
                  "Seed Funding Advice",
                  "Financial Management Practices",
                  "Growth Strategy Development",
                ].map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </ul>
          </div>
        </ContentContainer>
      );
    },
  },
];

export const BusinessSolutions = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll();

  const [activeBreakPointIndex, setActiveBreakPointIndex] = useState(0);

  const cardLength = solutionsData.length;

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const cardsBreakpoints = [...Array(cardLength + 1)].map(
      (_, index) => index / cardLength
    );

    const closestBreakpointIndex = cardsBreakpoints.reduce(
      (acc, breakpoint, index) => {
        const distance = Math.abs(latest - breakpoint);
        if (distance < Math.abs(latest - cardsBreakpoints[acc])) {
          return index;
        }
        return acc;
      },
      0
    );

    setActiveBreakPointIndex(closestBreakpointIndex);
  });

  const springProgress = useSpring(scrollYProgress);

  const height = useTransform(springProgress, [0, 1], ["0%", "100%"]);

  return (
    <div className="mt-16 relative flex flex-col gap-2" ref={containerRef}>
      {solutionsData.map((solution, solIndex) => {
        return (
          <SolutionRow
            key={solIndex}
            data={solution}
            activePoint={activeBreakPointIndex}
          />
        );
      })}

      <div className="hidden lg:block absolute w-2 h-full left-1/2 -translate-x-1/2 bg-transparent rounded-full">
        <motion.div
          className="bg-uppaye w-full [box-shadow:0px_0px_90px_2px_var(--uppaye)] rounded-full"
          style={{
            height,
          }}
        />
      </div>
    </div>
  );
};
