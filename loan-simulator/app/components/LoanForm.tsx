"use client";

import { useState } from "react";

type Props = {
  params: {
    amount: number | "";
    rate: number | "";
    years: number | "";
    age?: number;
  };
  setParams: (v: any) => void;
};

type InputProps = {
  label: string;
  value: number | string;
  onChange: (v: number | "") => void;
  step?: string;
  placeholder?: string;
};

export default function LoanForm({ params, setParams }: Props) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm space-y-4">
      <Input label="借入額（万円）" placeholder="3000" value={params.amount} onChange={(v) => setParams({ ...params, amount: v })} />
      <Input label="金利（%）" placeholder="1.0" value={params.rate} step="0.01" onChange={(v) => setParams({ ...params, rate: v })} />
      <Input label="返済年数" placeholder="35" value={params.years} onChange={(v) => setParams({ ...params, years: v })} />
      <Input label="現在の年齢（任意）" placeholder="任意入力" value={params.age ?? ""} onChange={(v) => setParams({ ...params, age: v || undefined })}
      />
    </div>
  );
}

function Input({ label, value, onChange, step, placeholder }: InputProps) {
  return (
    <div className="space-y-1">
      <label className="text-sm text-slate-600">{label}</label>
      <input
        type="number"
        step={step}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value ? Number(e.target.value) : "")}
        className="w-full border rounded-lg px-3 py-2 text-right"
      />
    </div>
  );
}