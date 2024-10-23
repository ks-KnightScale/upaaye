import { BackgroundBeamsWithCollision } from "@/core/components/background-beams-with-collision";
import Spotlight, { SpotlightCard } from "@/core/components/spotlight-card";
import Image from "next/image";
import Link from "next/link";

const differentCalculators = [
  {
    id: "old-vs-new",
    title: "Old vs New Income Tax Calculator",
    imageSrc: "https://1finance.co.in/images/calculator/mainlanding/old.svg",
    href: "/calculators/old-vs-new",
  },
  {
    id: "retirement-corpus",
    title: "Retirement Corpus Calculator",
    imageSrc: "https://1finance.co.in/images/calculator/mainlanding/corpus.svg",
    href: "/calculators/retirement-corpus",
  },
  {
    id: "loan-refinance",
    title: "Loan Refinance Calculator",
    imageSrc: "https://1finance.co.in/images/calculator/mainlanding/loan.svg",
    href: "/calculators/loan-refinance",
  },
];

const CalculatorsPage = () => {
  return (
    <BackgroundBeamsWithCollision className="!min-h-screen">
      <main className="min-h-screen h-full">
        <div className="isolate py-[124px] sm:py-[160px] px-0 relative  overflow-y-auto">
          <div className="pl-[var(--page-padding-left)] pr-[var(--page-padding-right)] max-w-[calc(var(--page-max-width)+var(--page-padding-left)+var(--page-padding-right))] w-full mx-auto mb-56">
            <div className="flex flex-col">
              <div className="flex flex-col items-center justify-center gap-5 mt-20">
                <div className="text-4xl font-semibold text-center">
                  Financial Calculators & Tools
                </div>
                <div className="text-center">
                  A set of tools designed to make personal financial
                  calculations effortless
                </div>
              </div>

              <div className="mt-10">
                <Spotlight className="mx-auto grid gap-6 lg:grid-cols-3 items-start lg:max-w-none group">
                  {differentCalculators.map((calc) => {
                    return (
                      <SpotlightCard key={calc.id}>
                        <div className="relative h-full bg-gradient-to-b from-neutral-950 to-neutral-800 p-6 pb-8 rounded-[inherit] z-20 overflow-hidden">
                          <div
                            className="absolute bottom-0 translate-y-1/2 left-1/2 -translate-x-1/2 pointer-events-none -z-10 w-1/2 aspect-square"
                            aria-hidden="true"
                          >
                            <div className="absolute inset-0 translate-z-0 bg-zinc-800 rounded-full blur-[80px]"></div>
                          </div>
                          <div className="flex flex-col h-full items-center text-center">
                            <div className="relative inline-flex">
                              <div
                                className="w-[40%] h-[40%] absolute inset-0 m-auto -translate-y-[10%] blur-3xl -z-10 rounded-full bg-indigo-600"
                                aria-hidden="true"
                              ></div>
                              <Image
                                className="inline-flex"
                                src={calc.imageSrc}
                                width={100}
                                height={100}
                                alt="Card 01"
                              />
                            </div>

                            <div className="grow mb-5">
                              <h2 className="text-xl text-slate-200 font-bold mb-1">
                                {calc.title}
                              </h2>
                            </div>
                            <Link
                              className="inline-flex justify-center items-center whitespace-nowrap rounded-lg bg-sl-800 hover:bg-slate-900 border border-slate-700 px-3 py-1.5 text-sm font-medium text-slate-300 focus-visible:outline-none focus-visible:ring focus-visible:ring-indigo-300 dark:focus-visible:ring-slate-600 transition-colors duration-150"
                              // href="/calculators/old-vs-new"
                              href={calc.href}
                            >
                              <svg
                                className="fill-slate-500 mr-2"
                                xmlns="http://www.w3.org/2000/svg"
                                width="16"
                                height="14"
                              >
                                <path d="M12.82 8.116A.5.5 0 0 0 12 8.5V10h-.185a3 3 0 0 1-2.258-1.025l-.4-.457-1.328 1.519.223.255A5 5 0 0 0 11.815 12H12v1.5a.5.5 0 0 0 .82.384l3-2.5a.5.5 0 0 0 0-.768l-3-2.5ZM12.82.116A.5.5 0 0 0 12 .5V2h-.185a5 5 0 0 0-3.763 1.708L3.443 8.975A3 3 0 0 1 1.185 10H1a1 1 0 1 0 0 2h.185a5 5 0 0 0 3.763-1.708l4.609-5.267A3 3 0 0 1 11.815 4H12v1.5a.5.5 0 0 0 .82.384l3-2.5a.5.5 0 0 0 0-.768l-3-2.5ZM1 4h.185a3 3 0 0 1 2.258 1.025l.4.457 1.328-1.52-.223-.254A5 5 0 0 0 1.185 2H1a1 1 0 0 0 0 2Z" />
                              </svg>
                              <span>Try it</span>
                            </Link>
                          </div>
                        </div>
                      </SpotlightCard>
                    );
                  })}
                </Spotlight>
              </div>
            </div>
          </div>
        </div>
      </main>
    </BackgroundBeamsWithCollision>
  );
};

export default CalculatorsPage;
