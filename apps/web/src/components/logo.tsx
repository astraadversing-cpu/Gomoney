export function Logo({ size = "md" }: { size?: "md" | "lg" }) {
  const text = size === "lg" ? "text-[22px]" : "text-[16px]";
  const mark = size === "lg" ? 40 : 28;
  return (
    <div className="flex items-center gap-2.5 select-none">
      <span style={{ width: mark, height: mark }} className="rounded-lg bg-[#16c65a] text-white grid place-items-center font-bold text-[11px] tracking-tight shadow-[0_0_14px_rgba(22,198,90,0.25)]">GO</span>
      <span className={`${text} font-semibold tracking-tight`}>
        GoMoney<span className="text-[#D9FF47]">.</span>
      </span>
    </div>
  );
}
