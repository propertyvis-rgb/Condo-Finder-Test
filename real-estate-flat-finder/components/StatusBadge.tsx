import clsx from "clsx";
import type { ApartmentStatus } from "@/data/flatfinder";

const statusClasses: Record<ApartmentStatus, string> = {
  Available: "bg-[var(--available)] text-white",
  Reserved: "bg-[var(--reserved)] text-ink",
  Sold: "bg-[var(--sold)] text-white"
};

export function StatusBadge({ status }: { status: ApartmentStatus }) {
  return (
    <span className={clsx("inline-flex min-h-6 items-center rounded-full px-2.5 text-xs font-semibold", statusClasses[status])}>
      {status}
    </span>
  );
}
