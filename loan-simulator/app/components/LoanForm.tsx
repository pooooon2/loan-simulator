"use client";

type Props = {
  params: {
    amount: number;
    rate: number;
    years: number;
    age?: number;
  };
  setParams: (v: any) => void;
};

type InputProps = {
  label: string;
  value: number | string;
  onChange: (v: number) => void;
  step?: string;
};

export default function LoanForm({ params, setParams }: Props) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm space-y-4">
      <Input label="借入額（万円）" value={params.amount} onChange={(v) => setParams({ ...params, amount: v })} />
      <Input label="金利（%）" value={params.rate} step="0.01" onChange={(v) => setParams({ ...params, rate: v })} />
      <Input label="返済年数" value={params.years} onChange={(v) => setParams({ ...params, years: v })} />
      <Input label="現在の年齢（任意）" value={params.age ?? ""} onChange={(v) => setParams({ ...params, age: v || undefined })}
      />
    </div>
  );
}

function Input({ label, value, onChange, step }: InputProps) {
  return (
    <div className="space-y-1">
      <label className="text-sm text-slate-600">{label}</label>
      <input
        type="number"
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full border rounded-lg px-3 py-2 text-right"
      />
    </div>
  );
}
