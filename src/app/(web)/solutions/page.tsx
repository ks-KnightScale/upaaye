import { Metadata } from "next";
import { Solutions } from "./_components/solutions";

export const metadata: Metadata = {
  title: "Solutions | Upaaye",
};

const SolutionsPage = () => {
  return (
    <main className="min-h-screen">
      <div className="isolate py-[124px] sm:py-[160px] px-0 relative">
        <div className="pl-[var(--page-padding-left)] pr-[var(--page-padding-right)] max-w-[calc(var(--page-max-width)+var(--page-padding-left)+var(--page-padding-right))] w-full mx-auto mb-24">
          <div className="flex flex-col">
            <div className="flex flex-col items-center justify-center gap-5">
              <div className="text-4xl font-semibold text-center">
                Clear Solutions for Every Financial Need
              </div>
            </div>

            <Solutions />
          </div>
        </div>
      </div>
    </main>
  );
};

export default SolutionsPage;
