"use client";

import { useRef } from "react";

export const Focus = () => {
  const ref = useRef<HTMLDivElement | null>(null);

  const focusPoints = [
    {
      id: "Growing Wealth",
      title: "Growing Wealth",
      content: "We help your money work harder, without the confusion.",
    },
    {
      id: "Planning Retirement",
      title: "Planning Retirement",
      content:
        "Secure your future, starting now. No complications, just clarity.",
    },
    {
      id: "Managing Taxes",
      title: "Managing Taxes",
      content: "Keep more of what you earn. We make taxes less taxing.",
    },
    {
      id: "Protecting Assets",
      title: "Protecting Assets",
      content: "Safeguard what matters, without the insurance jargon.",
    },
    {
      id: "Running a Business",
      title: "Running a Business",
      content: "Focus on your business. We'll handle the financial details.",
    },
    {
      id: "Resolving Insurance Claims",
      title: "Resolving Insurance Claims ",
      content: "We ensure genuine claims get fulfilled, minus the hassle.",
    },
  ];

  return (
    <div className="isolate relative" ref={ref}>
      <div className="w-full h-32 absolute bg-gradient-to-b from-transparent to-[var(--color-bg-primary)] -top-20"></div>

      <section className="isolate py-[44px] sm:py-[160px] px-0 relative">
        <div className="absolute w-[200px] h-[200px] rounded-full bottom-0 right-0 bg-uppaye blur-[100px] z-[-1]"></div>
        <div>
          <div className="grid grid-cols-[30px_1fr_30px] lg:grid-cols-[1fr_2fr_1fr] h-[90px]">
            <div className="border-[0.1px] border-white/20 border-l-0"></div>
            <div className="border-[0.1px] border-white/20 relative">
              <div className="absolute -top-[2px] -left-[3px] h-[5px] w-[5px] rounded-full bg-white shadow-lg" />
              <div className="absolute -top-[2px] -right-[3px] h-[5px] w-[5px] rounded-full bg-white shadow-lg" />
              <div className="absolute -bottom-[2px] -left-[3px] h-[5px] w-[5px] rounded-full bg-white shadow-lg" />
              <div className="absolute -bottom-[2px] -right-[3px] h-[5px] w-[5px] rounded-full bg-white shadow-lg" />

              <div className="h-full flex flex-col items-center justify-center text-center">
                <h2 className="text-4xl tracking-normal md:text-7xl max-[640px]:text-[40px] max-[640px]:leading-[44px] text-[56px] leading-[1.1] font-[680]">
                  What's your focus?
                </h2>
              </div>
            </div>
            <div className="border-[0.1px] border-white/20 border-r-0"></div>
          </div>
        </div>

        <div className="pl-[var(--page-padding-left)] pr-[var(--page-padding-right)] max-w-[calc(var(--page-max-width)+var(--page-padding-left)+var(--page-padding-right))] w-full mx-auto mt-20">
          <div className="grid grid-cols-1 [grid-auto-rows:minmax(0,1fr)] lg:grid-cols-[repeat(3,minmax(200px,1fr))] lg:grid-rows-[repeat(2,minmax(0,1fr))] lg:h-[300px] gap-10">
            {focusPoints.map((item) => {
              return (
                <div
                  key={item.id}
                  className="border-l border-white/10 group h-full w-full relative #fcfcfc"
                >
                  <div className="-left-[1px] top-0 h-5 bg-white w-[1px] absolute transition-all duration-500 group-hover:h-full" />
                  <div className="h-full w-full p-4 flex flex-col gap-3">
                    <div className="text-[21px] font-medium transition-all duration-500">
                      {item.title}
                    </div>
                    <div className="text-sm text-neutral-400">
                      {item.content}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
