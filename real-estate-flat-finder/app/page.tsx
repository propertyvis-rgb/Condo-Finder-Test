"use client";

import { useMemo, useState } from "react";
import type { Apartment } from "@/data/flatfinder";
import { apartments, viewpoints } from "@/data/flatfinder";
import { ApartmentCollections } from "@/components/ApartmentCollections";
import { ApartmentDetail } from "@/components/ApartmentDetail";
import { ApartmentList } from "@/components/ApartmentList";
import { FacadeViewer } from "@/components/FacadeViewer";
import { defaultFilters, FilterPanel, type Filters } from "@/components/FilterPanel";
import { IntroOverview } from "@/components/IntroOverview";
import { TopNavigation, type MainMode, type ViewMode } from "@/components/TopNavigation";

function matchesFilters(apartment: Apartment, filters: Filters) {
  if (filters.floor !== "all" && apartment.floor !== Number(filters.floor)) return false;
  if (filters.type !== "all" && apartment.type !== filters.type) return false;
  if (filters.rooms !== "all" && apartment.rooms !== Number(filters.rooms)) return false;
  if (filters.availability !== "all" && apartment.status !== filters.availability) return false;
  if (apartment.area > filters.areaMax) return false;
  if (apartment.price > filters.priceMax) return false;
  return true;
}

export default function HomePage() {
  const [introVisible, setIntroVisible] = useState(true);
  const [mode, setMode] = useState<MainMode>("3d");
  const [viewMode, setViewMode] = useState<ViewMode>("simple");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [showNumbers, setShowNumbers] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedApartment, setSelectedApartment] = useState<Apartment | null>(null);
  const [filters, setFilters] = useState(defaultFilters);

  const filteredApartments = useMemo(() => apartments.filter((apartment) => matchesFilters(apartment, filters)), [filters]);

  const filteredViewpoints = useMemo(
    () =>
      viewpoints.map((viewpoint) => ({
        ...viewpoint,
        hotspots: viewpoint.hotspots.filter((hotspot) => filteredApartments.some((apartment) => apartment.id === hotspot.apartmentId))
      })),
    [filteredApartments]
  );

  if (introVisible) {
    return <IntroOverview onEnter={() => setIntroVisible(false)} />;
  }

  return (
    <main>
      <TopNavigation
        mode={mode}
        viewMode={viewMode}
        showNumbers={showNumbers}
        filtersOpen={filtersOpen}
        onModeChange={setMode}
        onViewModeChange={setViewMode}
        onToggleFilters={() => setFiltersOpen((open) => !open)}
        onToggleNumbers={() => setShowNumbers((visible) => !visible)}
      />

      <FilterPanel open={filtersOpen} filters={filters} onChange={setFilters} onClose={() => setFiltersOpen(false)} />

      {mode === "3d" ? (
        <>
          <FacadeViewer
            viewpoints={filteredViewpoints}
            apartments={filteredApartments}
            activeIndex={activeIndex}
            showNumbers={showNumbers}
            onActiveIndexChange={setActiveIndex}
            onApartmentSelect={setSelectedApartment}
            onToggleFilters={() => setFiltersOpen(true)}
          />
          {viewMode === "list" && <ApartmentList apartments={filteredApartments} onSelect={setSelectedApartment} />}
        </>
      ) : (
        <ApartmentCollections apartments={filteredApartments} mode={mode} onSelect={setSelectedApartment} />
      )}

      <ApartmentDetail apartment={selectedApartment} onClose={() => setSelectedApartment(null)} />
    </main>
  );
}
