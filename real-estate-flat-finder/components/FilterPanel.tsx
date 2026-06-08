"use client";

import { X } from "lucide-react";
import { floorOptions, typeOptions, type ApartmentStatus } from "@/data/flatfinder";

export type Filters = {
  floor: string;
  type: string;
  rooms: string;
  availability: string;
  areaMax: number;
  priceMax: number;
};

type Props = {
  open: boolean;
  filters: Filters;
  onChange: (filters: Filters) => void;
  onClose: () => void;
};

const statuses: ApartmentStatus[] = ["Available", "Reserved", "Sold"];

export const defaultFilters: Filters = {
  floor: "all",
  type: "all",
  rooms: "all",
  availability: "all",
  areaMax: 140,
  priceMax: 1200000
};

export function FilterPanel({ open, filters, onChange, onClose }: Props) {
  const update = <K extends keyof Filters>(key: K, value: Filters[K]) => onChange({ ...filters, [key]: value });

  return (
    <aside
      className={`fixed bottom-0 left-0 top-0 z-50 w-full max-w-[360px] transform bg-white shadow-finder transition-transform duration-300 ${
        open ? "translate-x-0" : "-translate-x-full"
      }`}
      aria-hidden={!open}
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between border-b border-black/10 px-5 py-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-steel">Filter</p>
            <h2 className="text-lg font-semibold text-ink">Wohnungen finden</h2>
          </div>
          <button className="grid h-10 w-10 place-items-center rounded-md hover:bg-mist" type="button" onClick={onClose} aria-label="Filter schließen">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="finder-scrollbar flex-1 space-y-5 overflow-y-auto px-5 py-5">
          <label className="block">
            <span className="mb-2 block text-sm font-semibold text-ink">Stockwerk</span>
            <select className="h-11 w-full rounded-md border border-black/15 bg-white px-3" value={filters.floor} onChange={(event) => update("floor", event.target.value)}>
              <option value="all">Alle Stockwerke</option>
              {floorOptions.map((floor) => (
                <option key={floor} value={floor}>
                  {floor}. Stock
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-semibold text-ink">Wohnungstyp</span>
            <select className="h-11 w-full rounded-md border border-black/15 bg-white px-3" value={filters.type} onChange={(event) => update("type", event.target.value)}>
              <option value="all">Alle Typen</option>
              {typeOptions.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-semibold text-ink">Zimmer</span>
            <select className="h-11 w-full rounded-md border border-black/15 bg-white px-3" value={filters.rooms} onChange={(event) => update("rooms", event.target.value)}>
              <option value="all">Alle</option>
              {[1, 2, 3, 4].map((rooms) => (
                <option key={rooms} value={rooms}>
                  {rooms} Zimmer
                </option>
              ))}
            </select>
          </label>

          <fieldset>
            <legend className="mb-2 text-sm font-semibold text-ink">Verfügbarkeit</legend>
            <div className="grid grid-cols-2 gap-2">
              <button type="button" onClick={() => update("availability", "all")} className={`min-h-10 rounded-md border px-3 text-sm font-semibold ${filters.availability === "all" ? "border-brand bg-brand text-white" : "border-black/15 bg-white"}`}>
                Alle
              </button>
              {statuses.map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => update("availability", status)}
                  className={`min-h-10 rounded-md border px-3 text-sm font-semibold ${filters.availability === status ? "border-brand bg-brand text-white" : "border-black/15 bg-white"}`}
                >
                  {status}
                </button>
              ))}
            </div>
          </fieldset>

          <label className="block">
            <span className="mb-2 flex justify-between text-sm font-semibold text-ink">
              <span>Fläche bis</span>
              <span>{filters.areaMax} m²</span>
            </span>
            <input className="w-full accent-brand" type="range" min={35} max={140} step={5} value={filters.areaMax} onChange={(event) => update("areaMax", Number(event.target.value))} />
          </label>

          <label className="block">
            <span className="mb-2 flex justify-between text-sm font-semibold text-ink">
              <span>Preis bis</span>
              <span>{Math.round(filters.priceMax / 1000)}k EUR</span>
            </span>
            <input className="w-full accent-brand" type="range" min={250000} max={1200000} step={25000} value={filters.priceMax} onChange={(event) => update("priceMax", Number(event.target.value))} />
          </label>
        </div>

        <div className="border-t border-black/10 p-5">
          <button className="h-11 w-full rounded-md bg-ink px-4 text-sm font-semibold text-white" type="button" onClick={() => onChange(defaultFilters)}>
            Filter zurücksetzen
          </button>
        </div>
      </div>
    </aside>
  );
}
