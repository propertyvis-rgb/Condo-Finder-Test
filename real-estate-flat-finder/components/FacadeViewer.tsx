"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, MapPin, SlidersHorizontal } from "lucide-react";
import clsx from "clsx";
import type { Apartment, Viewpoint } from "@/data/flatfinder";
import { formatArea, formatCurrency } from "@/lib/format";
import { StatusBadge } from "./StatusBadge";

type Props = {
  viewpoints: Viewpoint[];
  apartments: Apartment[];
  activeIndex: number;
  showNumbers: boolean;
  onActiveIndexChange: (index: number) => void;
  onApartmentSelect: (apartment: Apartment) => void;
  onToggleFilters: () => void;
};

export function FacadeViewer({
  viewpoints,
  apartments,
  activeIndex,
  showNumbers,
  onActiveIndexChange,
  onApartmentSelect,
  onToggleFilters
}: Props) {
  const active = viewpoints[activeIndex];
  const byId = new Map(apartments.map((apartment) => [apartment.id, apartment]));

  const move = (delta: number) => {
    const nextIndex = (activeIndex + delta + viewpoints.length) % viewpoints.length;
    onActiveIndexChange(nextIndex);
  };

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    const startX = event.clientX;
    const target = event.currentTarget;
    target.setPointerCapture(event.pointerId);

    const onUp = (upEvent: PointerEvent) => {
      const distance = upEvent.clientX - startX;
      if (Math.abs(distance) > 48) {
        move(distance < 0 ? 1 : -1);
      }
      target.removeEventListener("pointerup", onUp);
      target.removeEventListener("pointercancel", onUp);
    };

    target.addEventListener("pointerup", onUp);
    target.addEventListener("pointercancel", onUp);
  };

  return (
    <section className="relative h-dvh min-h-[640px] overflow-hidden bg-ink" onPointerDown={onPointerDown}>
      <div
        className="absolute inset-0 transition-transform duration-700 ease-out"
        style={{
          transform: `translateY(${active.hasObstruction ? "-4.5%" : "0%"}) scale(${active.cameraHeight >= 5 ? 1.06 : 1.02})`
        }}
      >
        <Image
          key={active.image}
          src={active.image}
          alt={active.label}
          fill
          priority
          sizes="100vw"
          className="object-cover transition-opacity duration-500"
        />
      </div>

      <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/28" />

      <div className="pointer-events-none absolute left-4 top-24 z-20 hidden max-w-xs rounded-md bg-white/90 p-3 shadow-panel backdrop-blur sm:block">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-steel">Aktuelle Ansicht</p>
        <p className="mt-1 text-sm font-semibold text-ink">{active.label}</p>
        <p className="mt-1 text-xs text-steel">
          Kamera: {active.cameraHeight}. Ebene {active.hasObstruction ? "angehoben wegen Nachbarbebauung" : "fassadennah"}
        </p>
      </div>

      <button
        type="button"
        onClick={onToggleFilters}
        className="absolute left-3 top-1/2 z-30 flex min-h-36 w-14 -translate-y-1/2 flex-col items-center justify-center gap-3 rounded-md bg-white/92 text-ink shadow-panel backdrop-blur sm:left-6"
      >
        <ChevronRight className="h-5 w-5" />
        <span className="[writing-mode:vertical-rl] rotate-180 text-sm">Show filters</span>
        <SlidersHorizontal className="h-5 w-5" />
      </button>

      {active.landmarks.map((landmark) => (
        <div
          key={landmark.label}
          className="pointer-events-none absolute z-20 hidden -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-full bg-ink/72 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur md:flex"
          style={{ left: `${landmark.x}%`, top: `${landmark.y}%` }}
        >
          <MapPin className="h-3.5 w-3.5 text-gold" />
          {landmark.label}
        </div>
      ))}

      {active.hotspots.map((hotspot) => {
        const apartment = byId.get(hotspot.apartmentId);
        if (!apartment) return null;
        const isSold = apartment.status === "Sold";

        return (
          <button
            key={`${active.id}-${hotspot.apartmentId}`}
            type="button"
            onClick={() => onApartmentSelect(apartment)}
            className={clsx(
              "group hotspot-shape absolute z-20 min-h-10 border-2 border-white/65 bg-[rgba(99,173,90,0.32)] text-white outline-none transition duration-200 hover:z-30 hover:scale-105 hover:bg-[rgba(196,123,82,0.72)] focus-visible:ring-4 focus-visible:ring-white/90",
              isSold && "bg-[rgba(164,171,176,0.38)]"
            )}
            style={{
              left: `${hotspot.x}%`,
              top: `${hotspot.y}%`,
              width: `${hotspot.width}%`,
              height: `${hotspot.height}%`,
              transform: `skewX(${hotspot.skew ?? 0}deg)`
            }}
            aria-label={`Wohnung ${apartment.number} öffnen`}
          >
            {showNumbers && (
              <span className="absolute inset-x-1 top-1 rounded bg-black/45 px-1 py-0.5 text-[11px] font-bold leading-none">
                {apartment.number}
              </span>
            )}
            <span className="pointer-events-none absolute left-1/2 top-full mt-2 hidden w-56 -translate-x-1/2 rounded-md bg-white p-3 text-left text-ink shadow-finder group-hover:block group-focus-visible:block">
              <span className="mb-2 flex items-center justify-between gap-2">
                <strong>{apartment.number}</strong>
                <StatusBadge status={apartment.status} />
              </span>
              <span className="grid grid-cols-2 gap-x-3 gap-y-1 text-xs">
                <span className="text-steel">Floor</span>
                <span>{apartment.floor}</span>
                <span className="text-steel">Type</span>
                <span>{apartment.type}</span>
                <span className="text-steel">Area</span>
                <span>{formatArea(apartment.area)}</span>
                <span className="text-steel">Price</span>
                <span>{formatCurrency(apartment.price)}</span>
              </span>
            </span>
          </button>
        );
      })}

      <div className="absolute bottom-6 left-1/2 z-30 flex -translate-x-1/2 items-center gap-3 rounded-md bg-white/28 p-2 shadow-panel backdrop-blur">
        <button type="button" onClick={() => move(-1)} className="grid h-12 w-12 place-items-center rounded-md bg-white/92 text-ink hover:bg-mist" aria-label="Vorherige Ansicht">
          <ChevronLeft className="h-6 w-6" />
        </button>
        <button type="button" onClick={() => move(1)} className="grid h-12 w-12 place-items-center rounded-md bg-white/92 text-ink hover:bg-mist" aria-label="Nächste Ansicht">
          <ChevronRight className="h-6 w-6" />
        </button>
      </div>

      <div className="absolute bottom-6 right-4 z-30 flex items-center gap-3 rounded-md bg-white/85 px-4 py-3 shadow-panel backdrop-blur sm:right-6">
        <span className="h-5 w-8 rounded-full bg-white shadow-inner">
          <span className="block h-5 w-5 rounded-full bg-white shadow" />
        </span>
        <span className="grid grid-cols-1 gap-1">
          <span className="h-3 w-3 bg-[var(--available)]" />
          <span className="h-3 w-3 bg-[var(--reserved)]" />
        </span>
      </div>
    </section>
  );
}
