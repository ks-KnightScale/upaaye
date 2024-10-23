"use client";

import { cn } from "@/lib/utils";
import Image from "next/image";
import { AnimatePresence, motion, Variants } from "framer-motion";

interface SolutionRowProps {
  data: {
    contentPosition: string;
    id: number;
    contentImage: string;
    content: () => JSX.Element;
  };
  activePoint: number;
}

const initialVariants: Variants = {
  content: {
    x: "100%",
    opacity: 0,
  },
  image: {
    x: "-100",
  },
};

export const SolutionRow = ({ data, activePoint }: SolutionRowProps) => {
  const { id, contentImage, content: Content, contentPosition } = data;

  const active = id <= activePoint;

  return (
    <div
      key={id}
      className={cn(
        "flex flex-col lg:flex-row w-full justify-between items-center lg:h-[600px] relative gap-5 lg:gap-16"
      )}
    >
      <div
        className={cn(
          "flex-1 relative justify-center flex",
          contentPosition === "rtl" && "lg:order-1 items-center"
        )}
      >
        <div
          className={cn(
            "w-60 h-60 relative before:bg-uppaye after:bg-uppaye before:[transform:scaleX(0)] after:[transform:scaleX(0)]",
            contentPosition === "rtl"
              ? [
                  `before:hidden lg:before:block before:absolute before:content-[''] before:top-1/2 before:-translate-y-1/2 before:w-[calc(100%-58px)] before:-left-[calc(100%-58px)] before:h-2 before:transition-all before:duration-700 before:origin-left`,
                  active && "before:![transform:scaleX(1)]",
                ]
              : [
                  `after:hidden lg:after:block after:absolute after:content-[''] after:top-1/2 after:-translate-y-1/2 after:w-[calc(100%-58px)] after:-right-[calc(100%-58px)] after:h-2 after:transition-all after:duration-700 after:origin-right`,
                  active && "after:![transform:scaleX(1)]",
                ]
          )}
        >
          <Image
            fill
            src={contentImage}
            alt={"Image"}
            className="object-cover max-w-full w-full h-full rounded-lg relative z-[1]"
          />
          <AnimatePresence mode="popLayout">
            {active && (
              <motion.div
                initial={{
                  scale: 0,
                }}
                animate={{
                  scale: 1,
                  transition: {
                    delay: 0.1,
                    duration: 0.7,
                  },
                }}
                exit={{
                  scale: 0,
                  transition: {
                    delay: 0.2,
                    duration: 0.7,
                  },
                }}
                className="hidden lg:block absolute z-[-1] inset-0 rounded-lg bg-uppaye blur-lg"
              ></motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
      <div
        className={cn(
          "flex-1 flex items-center justify-end",
          contentPosition === "rtl" && "lg:order-[0] justify-start lg:mr-20",
          contentPosition === "ltr" && "lg:ml-20"
        )}
      >
        <Content />
      </div>
    </div>
  );
};
