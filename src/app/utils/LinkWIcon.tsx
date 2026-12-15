import Link from "next/link";

function LinkWithIcon({
  icon,
  label,
  link,
}: {
  icon: React.ReactNode;
  label: string;
  link: string;
}) {
  return (
    <Link
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-1.5 px-2.5 py-1.5 bg-zinc-900/60 border border-zinc-800 rounded-lg text-xs font-medium text-zinc-300 hover:border-zinc-700 hover:text-emerald-400 transition-colors"
    >
      <span className="text-sm">{icon}</span>
      <span>{label}</span>
    </Link>
  );
}

export default LinkWithIcon;
