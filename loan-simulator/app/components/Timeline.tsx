type Row = {
  year: number;
  age?: number | null;
  remaining: number;
  principal: number;
  interest: number;
  payment: number;
};

export default function Timeline({ yearly }: { yearly: Row[] }) {
  return (
    <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-sm">
      {/* 単位表示 */}
      <div className="text-right text-xs text-slate-500 mb-2">
        金額単位：円
      </div>

      <div className="h-80 overflow-y-auto border rounded-lg text-sm">
        {/* ヘッダー（固定） */}
        <div className="grid grid-cols-[60px_70px_1fr_1fr_1fr_1fr] font-medium bg-slate-100 p-2 sticky top-0 z-10">
          <div>年</div>
          <div>年齢</div>
          <div>残高</div>
          <div>元金</div>
          <div>利息</div>
          <div>返済額</div>
        </div>

        {yearly.map((r) => (
          <div
            key={r.year}
            className="grid grid-cols-[60px_70px_1fr_1fr_1fr_1fr] p-2 border-t tabular-nums"
          >
            <div>{r.year}</div>
            <div>{r.age ? `${r.age}` : "-"}</div>

            <div>{Math.round(r.remaining).toLocaleString()}</div>
            <div>{Math.round(r.principal).toLocaleString()}</div>
            <div>{Math.round(r.interest).toLocaleString()}</div>
            <div className="font-medium">
              {Math.round(r.payment).toLocaleString()}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
