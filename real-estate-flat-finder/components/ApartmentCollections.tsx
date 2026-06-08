"use client";

import { BarChart3, Home, Layers3 } from "lucide-react";
import type { Apartment } from "@/data/flatfinder";
import { formatArea, formatCurrency } from "@/lib/format";
import { StatusBadge } from "./StatusBadge";

type Props = {
  apartments: Apartment[];
  mode: "types" | "floors" | "tiles";
  onSelect: (apartment: Apartment) => void;
};

export function ApartmentCollections({ apartments, mode, onSelect }: Props) {
  if (mode === "floors") {
    const floors = Array.from(new Set(apartments.map((apartment) => apartment.floor))).sort((a, b) => b - a);
    return (
      <section className="min-h-dvh bg-mist px-4 pb-10 pt-24 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <div className="mb-5 flex items-center gap-3">
            <Layers3 className="h-6 w-6 text-brand" />
            <h1 className="text-2xl font-semibold text-ink">Stockwerke</h1>
          </div>
          <div className="space-y-4">
            {floors.map((floor) => {
              const floorApartments = apartments.filter((apartment) => apartment.floor === floor);
              return (
                <div key={floor} className="grid gap-3 rounded-md bg-white p-4 shadow-panel lg:grid-cols-[160px_1fr]">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.1em] text-steel">Stockwerk</p>
                    <p className="text-4xl font-semibold text-ink">{floor}</p>
                  </div>
                  <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                    {floorApartments.map((apartment) => (
                      <ApartmentRow key={apartment.id} apartment={apartment} onSelect={onSelect} />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    );
  }

  if (mode === "types") {
    const types = Array.from(new Set(apartments.map((apartment) => apartment.type)));
    return (
      <section className="min-h-dvh bg-mist px-4 pb-10 pt-24 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <div className="mb-5 flex items-center gap-3">
            <Home className="h-6 w-6 text-brand" />
            <h1 className="text-2xl font-semibold text-ink">Wohnungstypen</h1>
          </div>
          <div className="grid gap-4 lg:grid-cols-2">
            {types.map((type) => {
              const typeApartments = apartments.filter((apartment) => apartment.type === type);
              const minArea = Math.min(...typeApartments.map((apartment) => apartment.area));
              const minPrice = Math.min(...typeApartments.map((apartment) => apartment.price));
              return (
                <div key={type} className="rounded-md bg-white p-4 shadow-panel">
                  <div className="mb-4 flex items-start justify-between gap-4">
                    <div>
                      <p className="text-sm font-semibold uppercase tracking-[0.1em] text-steel">Typ</p>
                      <h2 className="text-xl font-semibold text-ink">{type}</h2>
                    </div>
                    <div className="text-right text-sm text-steel">
                      <p>ab {formatArea(minArea)}</p>
                      <p>ab {formatCurrency(minPrice)}</p>
                    </div>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {typeApartments.map((apartment) => (
                      <ApartmentRow key={apartment.id} apartment={apartment} onSelect={onSelect} />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-dvh bg-mist px-4 pb-10 pt-24 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <div className="mb-5 flex items-center gap-3">
          <BarChart3 className="h-6 w-6 text-brand" />
          <h1 className="text-2xl font-semibold text-ink">2D Kachel</h1>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
          {apartments.map((apartment) => (
            <button
              key={apartment.id}
              type="button"
              onClick={() => onSelect(apartment)}
              className="aspect-square rounded-md bg-white p-3 text-left shadow-panel transition hover:-translate-y-0.5 hover:shadow-finder"
            >
              <div className="flex h-full flex-col justify-between">
                <div>
                  <p className="text-lg font-semibold text-ink">{apartment.number}</p>
                  <p className="text-xs text-steel">{apartment.floor}. Stock</p>
                </div>
                <div>
                  <StatusBadge status={apartment.status} />
                  <p className="mt-2 text-sm font-semibold text-ink">{formatArea(apartment.area)}</p>
                  <p className="text-xs text-steel">{formatCurrency(apartment.price)}</p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function ApartmentRow({ apartment, onSelect }: { apartment: Apartment; onSelect: (apartment: Apartment) => void }) {
  return (
    <button type="button" onClick={() => onSelect(apartment)} className="rounded-md border border-black/10 bg-white p-3 text-left transition hover:border-brand hover:bg-brand-soft">
      <div className="mb-2 flex items-start justify-between gap-2">
        <div>
          <p className="text-base font-semibold text-ink">{apartment.number}</p>
          <p className="text-xs text-steel">
            {apartment.rooms} Zimmer · {apartment.orientation}
          </p>
        </div>
        <StatusBadge status={apartment.status} />
      </div>
      <div className="grid grid-cols-2 gap-2 text-sm">
        <span>{formatArea(apartment.area)}</span>
        <span className="text-right font-semibold">{formatCurrency(apartment.price)}</span>
      </div>
    </button>
  );
}
