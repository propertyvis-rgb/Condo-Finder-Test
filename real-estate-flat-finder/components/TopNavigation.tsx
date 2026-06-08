"use client";

import clsx from "clsx";
import { Building2, Eye, Filter, Grid2X2, Layers3, List, Rotate3D, Rows3, Table2 } from "lucide-react";

export type MainMode = "3d" | "types" | "floors" | "tiles";
export type ViewMode = "simple" | "list";

type Props = {
  mode: MainMode;
  viewMode: ViewMode;
  showNumbers: boolean;
  filtersOpen: boolean;
  onModeChange: (mode: MainMode) => void;
  onViewModeChange: (mode: ViewMode) => void;
  onToggleNumbers: () => void;
  onToggleFilters: () => void;
};

const mainItems = [
  { key: "3d" as const, label: "3D-Ansicht", icon: Rotate3D },
  { key: "types" as const, label: "Wohnungstypen", icon: Building2 },
  { key: "floors" as const, label: "Stockwerke", icon: Layers3 },
  { key: "tiles" as const, label: "2D Kachel", icon: Grid2X2 }
];

export function TopNavigation({
  mode,
  viewMode,
  showNumbers,
  filtersOpen,
  onModeChange,
  onViewModeChange,
  onToggleNumbers,
  onToggleFilters
}: Props) {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 px-3 py-3 sm:px-5 sm:py-4">
      <div className="mx-auto flex max-w-[1540px] flex-wrap items-start justify-between gap-3">
        <button
          className="pointer-events-auto flex min-h-11 items-center gap-2 rounded-md bg-white/92 px-3 text-sm font-semibold text-ink shadow-panel backdrop-blur"
          type="button"
          onClick={() => onModeChange("3d")}
          aria-label="Zur Projektansicht"
        >
          <Eye className="h-4 w-4" />
          <span className="hidden sm:inline">Nordufer</span>
        </button>

        <div className="pointer-events-auto flex max-w-full flex-wrap justify-end gap-2">
          <nav className="flex overflow-hidden rounded-md bg-white/92 shadow-panel backdrop-blur">
            {mainItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => onModeChange(item.key)}
                  className={clsx(
                    "flex min-h-11 items-center gap-2 border-r border-black/10 px-3 text-sm font-semibold last:border-r-0 sm:px-4",
                    mode === item.key ? "bg-ink text-white" : "text-ink hover:bg-mist"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  <span className="hidden md:inline">{item.label}</span>
                </button>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={onToggleFilters}
            className={clsx(
              "flex min-h-11 items-center gap-2 rounded-md px-3 text-sm font-semibold shadow-panel backdrop-blur sm:px-4",
              filtersOpen ? "bg-brand text-white" : "bg-white/92 text-ink hover:bg-mist"
            )}
          >
            <Filter className="h-4 w-4" />
            <span className="hidden sm:inline">Filter anzeigen</span>
          </button>

          <div className="hidden overflow-hidden rounded-md bg-white/92 shadow-panel backdrop-blur lg:flex">
            <button
              type="button"
              onClick={() => onViewModeChange("simple")}
              className={clsx("flex min-h-11 items-center gap-2 border-r border-black/10 px-3 text-sm font-semibold", viewMode === "simple" ? "bg-ink text-white" : "text-ink hover:bg-mist")}
            >
              <Rows3 className="h-4 w-4" />
              Einfach
            </button>
            <button
              type="button"
              onClick={() => onViewModeChange("list")}
              className={clsx("flex min-h-11 items-center gap-2 px-3 text-sm font-semibold", viewMode === "list" ? "bg-ink text-white" : "text-ink hover:bg-mist")}
            >
              <List className="h-4 w-4" />
              Auflistung
            </button>
          </div>

          <button
            type="button"
            onClick={onToggleNumbers}
            className={clsx(
              "hidden min-h-11 items-center gap-2 rounded-md px-3 text-sm font-semibold shadow-panel backdrop-blur sm:flex",
              showNumbers ? "bg-white/92 text-ink" : "bg-white/70 text-steel"
            )}
          >
            <Table2 className="h-4 w-4" />
            Wohnungsnummer
          </button>
        </div>
      </div>
    </header>
  );
}
