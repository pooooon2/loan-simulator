type Props = {
  data: {
    monthlyPayment: number;
    totalPayment: number;
    totalInterest: number;
    payoffAge: number | null;
  };
};

export default function Summary({ data }: Props) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
      <Item label="月々返済" value={data.monthlyPayment} />
      <Item label="総返済額" value={data.totalPayment} />
      <Item label="利息総額" value={data.totalInterest} />
      <Item label="完済年齢" value={data.payoffAge ?? "-"} currency={false} />
    </div>
  );
}

function Item({ label, value, currency = true }: any) {
  return (
    <div>
      <div className="text-xs text-slate-500">{label}</div>
      <div className="text-2xl font-bold tabular-nums">
        {typeof value === "number"
          ? currency
            ? `${Math.round(value).toLocaleString()} 円`
            : value
          : value}
      </div>
    </div>
  );
}
