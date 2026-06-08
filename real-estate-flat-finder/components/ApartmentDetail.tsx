"use client";

import Image from "next/image";
import { ExternalLink, Mail, Play, X } from "lucide-react";
import type { Apartment } from "@/data/flatfinder";
import { formatArea, formatCurrency } from "@/lib/format";
import { StatusBadge } from "./StatusBadge";

type Props = {
  apartment: Apartment | null;
  onClose: () => void;
};

export function ApartmentDetail({ apartment, onClose }: Props) {
  if (!apartment) return null;

  return (
    <div className="fixed inset-0 z-[70] bg-black/36" role="dialog" aria-modal="true" aria-label={`Wohnung ${apartment.number}`}>
      <div className="absolute bottom-0 right-0 top-0 flex w-full max-w-[720px] flex-col bg-white shadow-finder">
        <div className="flex items-start justify-between gap-4 border-b border-black/10 px-5 py-4 sm:px-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-steel">Apartment</p>
            <div className="mt-1 flex flex-wrap items-center gap-3">
              <h2 className="text-2xl font-semibold text-ink">{apartment.number}</h2>
              <StatusBadge status={apartment.status} />
            </div>
          </div>
          <button className="grid h-10 w-10 place-items-center rounded-md hover:bg-mist" type="button" onClick={onClose} aria-label="Details schließen">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="finder-scrollbar flex-1 overflow-y-auto px-5 py-5 sm:px-6">
          <div className="grid gap-3 sm:grid-cols-4">
            {[
              ["Floor", apartment.floor],
              ["Type", apartment.type],
              ["Area", formatArea(apartment.area)],
              ["Price", formatCurrency(apartment.price)]
            ].map(([label, value]) => (
              <div key={label} className="rounded-md border border-black/10 p-3">
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-steel">{label}</p>
                <p className="mt-1 text-sm font-semibold text-ink">{value}</p>
              </div>
            ))}
          </div>

          <p className="mt-5 text-sm leading-6 text-steel">{apartment.description}</p>

          <section className="mt-6">
            <h3 className="mb-3 text-base font-semibold text-ink">Floor plan</h3>
            <div className="aspect-[4/3] rounded-md border border-black/10 bg-mist p-5">
              <div className="relative h-full w-full border-2 border-ink/70 bg-white">
                <div className="absolute left-[6%] top-[8%] h-[42%] w-[42%] border-2 border-ink/50 bg-brand-soft" />
                <div className="absolute right-[7%] top-[8%] h-[34%] w-[38%] border-2 border-ink/50 bg-white" />
                <div className="absolute bottom-[8%] left-[6%] h-[34%] w-[54%] border-2 border-ink/50 bg-white" />
                <div className="absolute bottom-[8%] right-[7%] h-[43%] w-[28%] border-2 border-ink/50 bg-white" />
                <span className="absolute left-4 top-4 text-xs font-semibold text-ink">{apartment.floorPlan}</span>
              </div>
            </div>
          </section>

          <section className="mt-6">
            <h3 className="mb-3 text-base font-semibold text-ink">Interior renderings</h3>
            <div className="grid gap-3 sm:grid-cols-2">
              {apartment.interiors.map((src) => (
                <div key={src} className="relative aspect-video overflow-hidden rounded-md bg-mist">
                  <Image src={src} alt={`${apartment.number} interior preview`} fill sizes="(min-width: 640px) 330px, 100vw" className="object-cover" />
                </div>
              ))}
            </div>
          </section>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <a href={`mailto:sales@nordufer.example?subject=Apartment ${apartment.number}`} className="flex min-h-12 items-center justify-center gap-2 rounded-md bg-brand px-4 text-sm font-semibold text-white">
              <Mail className="h-4 w-4" />
              Anfrage senden
            </a>
            {apartment.tourUrl ? (
              <a href={apartment.tourUrl} className="flex min-h-12 items-center justify-center gap-2 rounded-md border border-black/15 px-4 text-sm font-semibold text-ink">
                <ExternalLink className="h-4 w-4" />
                Virtual tour
              </a>
            ) : (
              <button className="flex min-h-12 items-center justify-center gap-2 rounded-md border border-black/15 px-4 text-sm font-semibold text-ink" type="button">
                <Play className="h-4 w-4" />
                Video placeholder
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
