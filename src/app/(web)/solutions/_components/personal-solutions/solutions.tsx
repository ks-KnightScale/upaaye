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
            <div className="text-xl font-medium">Wealth Management</div>
            <ul className="list-disc text-[15px] pl-2">
              <ul className="list-disc text-[15px] pl-2">
                {[
                  "Investment Management",
                  "Savings Plans",
                  "Portfolio Management",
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
            <div className="text-xl font-medium">Retirement Planning</div>
            <ul className="list-disc text-[15px] pl-2">
              {[
                "Retirement Savings Plans",
                "Pension Planning",
                "Post-Retirement Income Planning",
              ].map((item) => (
                <li key={item}>{item}</li>
              ))}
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
              Tax Planning and Preparation
            </div>
            <ul className="list-disc text-[15px] pl-2">
              {[
                "Income Tax Planning",
                "Tax Filing Assistance",
                "Tax Advisory Services",
              ].map((item) => (
                <li key={item}>{item}</li>
              ))}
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
            <div className="text-xl font-medium">Estate Planning</div>
            <ul className="list-disc text-[15px] pl-2">
              {[
                "Wills and Trusts",
                "Asset Protection",
                "Succession Planning",
              ].map((item) => (
                <li key={item}>{item}</li>
              ))}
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
            <div className="text-xl font-medium">Know Your Policy</div>
            <ul className="list-disc text-[15px] pl-2">
              {[
                "Existing Insurance Policies Review",
                "Policy Coverages and Exclusions Analysis",
                "Better or Cheaper Alternatives Search",
              ].map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </ContentContainer>
      );
    },
  },
  {
    id: 6,
    contentPosition: "rtl",
    contentImage:
      "https://img.freepik.com/free-photo/financial-investment-bull-market_587448-5071.jpg?semt=ais_hybrid",
    content: () => {
      return (
        <ContentContainer>
          <div className="flex flex-col gap-2">
            <div className="text-xl font-medium">Insurance Planning</div>
            <ul className="list-disc text-[15px] pl-2">
              {[
                "Health Insurance",
                "Life Insurance",
                "Vehicle Insurance",
                "Home Insurance",
                "Fire Policy",
                "Travel Insurance",
                "Disability Insurance",
              ].map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </ContentContainer>
      );
    },
  },
  {
    id: 7,
    contentPosition: "ltr",
    contentImage:
      "https://img.freepik.com/free-photo/financial-investment-bull-market_587448-5071.jpg?semt=ais_hybrid",
    content: () => {
      return (
        <ContentContainer>
          <div className="flex flex-col gap-2">
            <div className="text-xl font-medium">Claims Solutions</div>
            <ul className="list-disc text-[15px] pl-2">
              {[
                "Health Insurance Claims",
                "Life Insurance Claims",
                "Fire Insurance Claims",
                "Motor Insurance Claims",
                "Rejected Claims Assistance",
              ].map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </ContentContainer>
      );
    },
  },
];

export const PersonalSolutions = () => {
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
    <div className="mt-16 relative flex flex-col gap-16" ref={containerRef}>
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
