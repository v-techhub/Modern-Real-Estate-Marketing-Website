"use client";

import { useState } from "react";

interface AssetOwnershipCalculatorProps {
  price: number;
  onRequestFinancing: () => void;
}

export function AssetOwnershipCalculator({
  price,
  onRequestFinancing,
}: AssetOwnershipCalculatorProps) {
  const [downPaymentPct, setDownPaymentPct] = useState(30);
  const [years, setYears] = useState(25);
  const annualRate = 0.048;

  const downPayment = Math.round(price * (downPaymentPct / 100));
  const principal = price - downPayment;
  const monthlyRate = annualRate / 12;
  const totalPayments = years * 12;

  const monthlyPayment = Math.round(
    (principal * (monthlyRate * Math.pow(1 + monthlyRate, totalPayments))) /
      (Math.pow(1 + monthlyRate, totalPayments) - 1)
  );

  return (
    <div className="rounded-[10px] bg-[#F7F7F7] p-6 border border-[#EBEBEB]">
      <div className="flex items-center justify-between">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-[#141414]">
          Ownership Estimator
        </p>
        <span className="font-mono text-[11px] text-[#78787D]">4.8% APR est.</span>
      </div>

      <div className="mt-4">
        <p className="text-[11px] text-[#78787D]">Estimated monthly commitment</p>
        <p className="mt-0.5 text-[30px] font-normal tracking-tight tabular-nums text-[#141414]">
          ${monthlyPayment.toLocaleString()}
          <span className="text-[13px] text-[#78787D]"> / mo</span>
        </p>
      </div>

      <div className="mt-5 space-y-4">
        <div>
          <div className="flex justify-between text-[11px] text-[#52525B]">
            <span>Down payment ({downPaymentPct}%)</span>
            <span className="font-medium tabular-nums text-[#141414]">
              ${downPayment.toLocaleString()}
            </span>
          </div>
          <input
            type="range"
            min={20}
            max={60}
            step={5}
            value={downPaymentPct}
            onChange={(e) => setDownPaymentPct(Number(e.target.value))}
            aria-label="Down payment percentage"
            className="mt-2 w-full accent-[#141414] cursor-pointer"
          />
        </div>

        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] text-[#52525B]">Amortization</span>
          <div className="flex gap-1.5">
            {[15, 20, 25, 30].map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => setYears(term)}
                className={`rounded-[4px] px-2.5 py-1 text-[11px] font-medium border transition-colors ${
                  years === term
                    ? "border-[#141414] bg-[#141414] text-white"
                    : "border-[#DCDCDC] bg-white text-[#52525B] hover:border-[#141414]"
                }`}
              >
                {term}y
              </button>
            ))}
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={onRequestFinancing}
        className="btn-press mt-6 w-full rounded-[4px] border border-[#141414] bg-white py-2.5 text-[12px] font-medium text-[#141414] hover:bg-[#141414] hover:text-white"
      >
        Request financing brief
      </button>
    </div>
  );
}
