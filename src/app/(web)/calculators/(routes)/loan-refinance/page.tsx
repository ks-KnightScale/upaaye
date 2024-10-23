import { LoanRefinanceCalc } from "./_comps/loan-refinance-calc";

const LoanRefinanceCalculatorPage = () => {
  return (
    <div className="bg-gradient-to-b from-neutral-950 to-neutral-800 relative">
      <div className="min-h-screen">
        <div className="isolate py-[124px] sm:py-[160px] px-0 relative">
          <div className="pl-[var(--page-padding-left)] pr-[var(--page-padding-right)] max-w-[calc(var(--page-max-width)+var(--page-padding-left)+var(--page-padding-right))] w-full mx-auto mb-24">
            <div className="flex flex-col">
              <div className="flex flex-col items-center justify-center gap-5">
                <div className="text-4xl font-semibold text-center">
                  Loan Refinance
                </div>
              </div>

              <div className="mt-10">
                <LoanRefinanceCalc />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoanRefinanceCalculatorPage;
