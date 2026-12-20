import type { Technology } from "@/data/work";

export default function TechChip({ technology }: { technology: Technology }) {
  return (
    <span className="inline-flex items-center px-2 py-0.5 rounded-md border border-black/10 dark:border-white/15 bg-black/[0.02] dark:bg-white/[0.03] text-xs font-medium text-muted leading-4 whitespace-nowrap">
      {technology.name}
    </span>
  );
}
