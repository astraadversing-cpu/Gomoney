export function Logo({ size = "md" }: { size?: "md" | "lg" }) {
  const text = size === "lg" ? "text-[22px]" : "text-[16px]";
  const mark = size === "lg" ? 40 : 28;
  return (
    <div className="flex items-center gap-2.5 select-none">
      <span
        style={{ width: mark, height: mark }}
        className="rounded-lg bg-[#16c65a] grid place-items-center shadow-[0_0_14px_rgba(22,198,90,0.25)] overflow-hidden"
        aria-label="GoMoney crypto"
      >
        <svg viewBox="0 0 512 512" width="82%" height="82%" aria-hidden="true">
          <circle cx="256" cy="256" r="151" fill="none" stroke="white" strokeWidth="28" />
          <path d="M256 143v226M143 256h226" stroke="white" strokeWidth="22" strokeLinecap="round" opacity=".92" />
          <circle cx="256" cy="143" r="29" fill="#16c65a" stroke="white" strokeWidth="18" />
          <circle cx="143" cy="256" r="29" fill="#16c65a" stroke="white" strokeWidth="18" />
          <circle cx="369" cy="256" r="29" fill="#16c65a" stroke="white" strokeWidth="18" />
          <circle cx="256" cy="369" r="29" fill="#16c65a" stroke="white" strokeWidth="18" />
          <circle cx="256" cy="256" r="43" fill="white" />
          <path d="M238 256h36M256 238v36" stroke="#16c65a" strokeWidth="13" strokeLinecap="round" />
        </svg>
      </span>
      <span className={`${text} font-semibold tracking-tight`}>
        GoMoney<span className="text-[#D9FF47]">.</span>
      </span>
    </div>
  );
}
