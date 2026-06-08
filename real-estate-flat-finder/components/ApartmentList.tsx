"use client";

import type { Apartment } from "@/data/flatfinder";
import { formatArea, formatCurrency } from "@/lib/format";
import { StatusBadge } from "./StatusBadge";

type Props = {
  apartments: Apartment[];
  onSelect: (apartment: Apartment) => void;
};

export function ApartmentList({ apartments, onSelect }: Props) {
  return (
    <div className="fixed bottom-5 right-5 z-30 hidden w-[420px] max-w-[calc(100vw-2.5rem)] rounded-md bg-white/94 shadow-finder backdrop-blur xl:block">
      <div className="border-b border-black/10 px-4 py-3">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-steel">Auflistung</p>
        <h2 className="text-base font-semibold text-ink">{apartments.length} Wohnungen</h2>
      </div>
      <div className="finder-scrollbar max-h-[48vh] overflow-y-auto p-2">
        {apartments.map((apartment) => (
          <button key={apartment.id} type="button" onClick={() => onSelect(apartment)} className="grid w-full grid-cols-[1fr_auto] gap-3 rounded-md p-3 text-left hover:bg-mist">
            <div>
              <div className="flex items-center gap-2">
                <strong className="text-sm text-ink">{apartment.number}</strong>
                <StatusBadge status={apartment.status} />
              </div>
              <p className="mt-1 text-xs text-steel">
                {apartment.type} · {apartment.floor}. Stock · {formatArea(apartment.area)}
              </p>
            </div>
            <p className="text-right text-sm font-semibold text-ink">{formatCurrency(apartment.price)}</p>
          </button>
        ))}
      </div>
    </div>
  );
}
