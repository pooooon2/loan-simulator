"use client";

import { useState } from "react";
import LoanForm from "@/components/LoanForm";
import Summary from "@/components/Summary";
import Timeline from "@/components/Timeline";
import Chart from "@/components/Chart";
import { calculateLoan } from "@/lib/loanCalc";

export default function Page() {
  const [params, setParams] = useState({
    amount: "" as number | "",
    rate: "" as number | "",
    years: "" as number | "",
    age: undefined as number | undefined,
  });

  const data = calculateLoan(
    params.amount === "" ? 0 : params.amount,
    params.rate === "" ? 0 : params.rate,
    params.years === "" ? 0 : params.years,
    params.age
  );

  return (
    <main className="min-h-screen bg-slate-50 p-4 flex justify-center">
      <div className="w-full max-w-4xl space-y-6">
        <h1 className="text-xl font-semibold">簡単住宅ローンシミュレーターmini</h1>

        <LoanForm params={params} setParams={setParams} />
        <Summary data={data} />
        <Timeline yearly={data.yearly} />
        <Chart yearly={data.yearly} />
      </div>
    </main>
  );
}
