"use client";

import Image from "next/image";
import { Building2, MapPin } from "lucide-react";

type Props = {
  onEnter: () => void;
};

export function IntroOverview({ onEnter }: Props) {
  return (
    <section className="relative h-dvh min-h-[620px] overflow-hidden bg-ink">
      <Image src="/renders/view-01.png" alt="Animated aerial project overview" fill priority sizes="100vw" className="animate-[aerial_7s_ease-in-out_forwards] object-cover" />
      <div className="intro-map-grid absolute inset-0 bg-brand/15" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/28 via-black/10 to-black/54" />

      <div className="absolute left-[18%] top-[32%] hidden -translate-x-1/2 rounded-full bg-white px-3 py-2 text-sm font-semibold text-ink shadow-panel md:flex">
        Transit 6 min
      </div>
      <div className="absolute right-[18%] top-[28%] hidden -translate-x-1/2 rounded-full bg-white px-3 py-2 text-sm font-semibold text-ink shadow-panel md:flex">
        Park corridor
      </div>
      <div className="absolute left-[51%] top-[54%] grid -translate-x-1/2 -translate-y-1/2 place-items-center">
        <span className="absolute h-24 w-24 animate-ping rounded-full bg-clay/45" />
        <span className="relative grid h-16 w-16 place-items-center rounded-full bg-clay text-white shadow-finder">
          <MapPin className="h-8 w-8" />
        </span>
      </div>

      <div className="absolute inset-x-0 bottom-0 px-5 pb-8 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-start gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl text-white">
            <div className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.16em]">
              <Building2 className="h-4 w-4" />
              Real Estate Flat Finder
            </div>
            <h1 className="text-4xl font-semibold leading-tight sm:text-6xl">Nordufer Residences</h1>
            <p className="mt-4 max-w-xl text-base leading-7 text-white/84">
              Explore the building from aerial context to facade-level apartment selection.
            </p>
          </div>
          <button type="button" onClick={onEnter} className="min-h-12 rounded-md bg-white px-5 text-sm font-semibold text-ink shadow-panel hover:bg-mist">
            3D-Ansicht starten
          </button>
        </div>
      </div>

      <style jsx global>{`
        @keyframes aerial {
          0% {
            transform: scale(1.16) translateY(-5%);
          }
          100% {
            transform: scale(1.02) translateY(0);
          }
        }
      `}</style>
    </section>
  );
}
