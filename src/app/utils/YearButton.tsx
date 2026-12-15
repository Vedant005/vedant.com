import { MouseEventHandler } from "react";

export default function YearButton({
  year,
  currentYear,
  onClick,
}: {
  year: number;
  currentYear: number | undefined;
  onClick?: MouseEventHandler<HTMLButtonElement>;
}) {
  const isActive = year === currentYear;

  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-lg text-center px-3 py-1.5 border text-xs font-mono transition-colors cursor-pointer ${
        isActive
          ? "bg-emerald-500/15 border-emerald-500/50 text-emerald-300"
          : "bg-zinc-900/40 border-zinc-800 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200"
      }`}
      title={`View Graph for the year ${year}`}
    >
      {year}
    </button>
  );
}
