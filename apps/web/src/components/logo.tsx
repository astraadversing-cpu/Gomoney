export function Logo({ size = "md" }: { size?: "md" | "lg" }) {
  const text = size === "lg" ? "text-[22px]" : "text-[16px]";
  const mark = size === "lg" ? 40 : 28;
  return (
    <div className="flex items-center gap-2.5 select-none">
      <img
        src="/gomoney-icon-180.png?v=5"
        width={mark}
        height={mark}
        alt="GoMoney"
        className="rounded-xl object-cover shrink-0"
      />
      <span className={`${text} font-semibold tracking-tight`}>
        GoMoney<span className="text-[#D9FF47]">.</span>
      </span>
    </div>
  );
}
