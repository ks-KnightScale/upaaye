"use client";

export const Business = () => {
  return (
    <div className="flex flex-col gap-8 mt-8">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
        <div className="relative flex items-center gap-4">
          <div
            className="text-[8vw] font-bold bg-clip-text text-transparent"
            style={{
              backgroundImage: `linear-gradient(0deg, rgba(255, 255, 255, 0) 14%, rgb(255, 255, 255) 78%)`,
            }}
          >
            01
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <div className="text-uppaye text-xl lg:text-3xl font-medium">
            Corporate Financial Advisory
          </div>
          <ul className="text-sm pl-3">
            <li>Financial Management</li>
            <li>Mergers and Acquisitions</li>
            <li>Risk Management</li>
          </ul>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
        <div className="relative flex items-center gap-4 order-[0] lg:order-1">
          <div
            className="text-[8vw] font-bold bg-clip-text text-transparent"
            style={{
              backgroundImage: `linear-gradient(0deg, rgba(255, 255, 255, 0) 14%, rgb(255, 255, 255) 78%)`,
            }}
          >
            02
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <div className="text-uppaye text-xl lg:text-3xl font-medium">
            Business Planning and Strategy
          </div>
          <ul className="text-sm pl-3">
            <li>Business Plan Development</li>
            <li>Financial Forecasting</li>
            <li>Strategic Formulation</li>
          </ul>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
        <div className="relative flex items-center gap-4">
          <div
            className="text-[8vw] font-bold bg-clip-text text-transparent"
            style={{
              backgroundImage: `linear-gradient(0deg, rgba(255, 255, 255, 0) 14%, rgb(255, 255, 255) 78%)`,
            }}
          >
            03
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <div className="text-uppaye text-xl lg:text-3xl font-medium">
            Tax Compliance and Strategy
          </div>
          <ul className="text-sm pl-3">
            <li>Corporate Tax Planning</li>
            <li>Tax Compliance</li>
            <li>Tax Audits and Disputes</li>
          </ul>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
        <div className="relative flex items-center gap-4 order-[0] lg:order-1">
          <div
            className="text-[8vw] font-bold bg-clip-text text-transparent"
            style={{
              backgroundImage: `linear-gradient(0deg, rgba(255, 255, 255, 0) 14%, rgb(255, 255, 255) 78%)`,
            }}
          >
            04
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <div className="text-uppaye text-xl lg:text-3xl font-medium">
            Employee Benefits Planning
          </div>
          <ul className="text-sm pl-3">
            <li>Health and Wellness Programs</li>
            <li>Retirement Plans</li>
            <li>Insurance Benefits</li>
          </ul>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
        <div className="relative flex items-center gap-4">
          <div
            className="text-[8vw] font-bold bg-clip-text text-transparent"
            style={{
              backgroundImage: `linear-gradient(0deg, rgba(255, 255, 255, 0) 14%, rgb(255, 255, 255) 78%)`,
            }}
          >
            05
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <div className="text-uppaye text-xl lg:text-3xl font-medium">
            Startup Financial Services
          </div>
          <ul className="text-sm pl-3">
            <li>Seed Funding Advice</li>
            <li>Financial Management Practices</li>
            <li>Growth Strategy Development</li>
          </ul>
        </div>
      </div>
    </div>
  );
};
