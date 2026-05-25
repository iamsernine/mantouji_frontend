"use client";

import { mockCategories } from "@/data/mock-categories";
import { cn } from "@/lib/utils";

type CategoryPillsProps = {
  activeId: string;
  onChange: (id: string) => void;
  totalCount: number;
};

export function CategoryPills({
  activeId,
  onChange,
  totalCount,
}: CategoryPillsProps) {
  const pills = [
    { id: "", label: `Tous (${totalCount})` },
    ...mockCategories.slice(0, 3).map((c) => ({ id: c.id, label: c.nom })),
  ];

  return (
    <div className="flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      {pills.map((p) => (
        <button
          key={p.id || "all"}
          type="button"
          onClick={() => onChange(p.id)}
          className={cn(
            "shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors",
            activeId === p.id
              ? "bg-sage-light text-sage-dark"
              : "border border-charcoal/15 bg-white text-charcoal/70"
          )}
        >
          {p.label}
        </button>
      ))}
    </div>
  );
}
