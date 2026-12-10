import { useEffect, useMemo, useState } from "react";
import {
  Check,
  ChevronDown,
  ChevronRight,
  LayoutGrid,
  List,
  MapPin,
  RotateCcw,
  Search,
  SearchX,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { BASE_PROPERTIES, EXTRA_PROPERTIES, LOCATIONS, MAP_PINS, type Property } from "../../data/listings";
import PropertyCard from "./PropertyCard";
import Toggle from "../ui/Toggle";
import { useReveal, revealClasses } from "../../lib/reveal";
import { useSearchStore } from "../../store/search.store";
import { useProperties } from "../../hooks/useProperties";
import { formatIDR } from "../../lib/format";
import type { ApiProperty } from "../../types/property";

type Filters = {
  minBeds: number;
  verifiedOnly: boolean;
  popularOnly: boolean;
  type: string;
};

const PROPERTY_TYPES = ["All", "House", "Villa", "Apartment", "Cabin"];

const DEFAULT_FILTERS: Filters = { minBeds: 0, verifiedOnly: false, popularOnly: false, type: "All" };

function MapPanel({ location, count }: { location: string; count: number }) {
  return (
    <div className="animate-panel relative mb-8 h-[240px] overflow-hidden rounded-[20px] border border-line bg-[#E9EFE4]">
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1200 260" preserveAspectRatio="none" aria-hidden="true">
        <rect width="1200" height="260" fill="#E9EFE4" />
        <path d="M0 190 C 180 150, 300 230, 470 200 S 820 140, 1000 190 L 1200 170 L 1200 260 L 0 260 Z" fill="#CFE0EE" />
        <circle cx="220" cy="70" r="52" fill="#DBE9CF" />
        <circle cx="760" cy="60" r="70" fill="#DBE9CF" />
        <circle cx="1020" cy="90" r="46" fill="#DBE9CF" />
        <path d="M-20 120 C 200 90, 420 150, 640 110 S 1000 60, 1220 110" stroke="#ffffff" strokeWidth="10" fill="none" />
        <path d="M300 -20 C 320 80, 280 160, 330 280" stroke="#ffffff" strokeWidth="7" fill="none" />
        <path d="M640 -20 C 620 90, 680 170, 650 280" stroke="#ffffff" strokeWidth="7" fill="none" />
        <path d="M940 -20 C 960 70, 920 160, 960 280" stroke="#ffffff" strokeWidth="5" fill="none" />
        <path d="M-20 40 C 240 20, 520 60, 780 30 S 1080 20, 1220 40" stroke="#ffffff" strokeWidth="5" fill="none" />
      </svg>

      {MAP_PINS.map((pin, i) => (
        <button
          key={pin.left}
          type="button"
          style={{ left: pin.left, top: pin.top, animationDelay: `${i * 90}ms` }}
          className="animate-pin group absolute -translate-x-1/2 -translate-y-full"
          aria-label={`Property at ${pin.price}`}
        >
          <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-white px-2.5 py-1 text-[11px] font-bold text-brand-700 opacity-0 shadow-md transition-opacity duration-200 group-hover:opacity-100">
            {pin.price}
          </span>
          <MapPin size={26} strokeWidth={1.6} className="text-brand-700 transition-transform duration-200 group-hover:scale-110" fill="#0072FF" stroke="#ffffff" />
        </button>
      ))}

      <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3.5 py-1.5 text-[12px] font-semibold text-ink shadow-sm">
        {count} stays · {location}
      </span>
    </div>
  );
}

function mapApiToProperty(p: ApiProperty): Property {
  return {
    id: p.id as any,
    title: p.title,
    address: `${p.location.address}, ${p.location.city}`,
    rating: 4.8,
    beds: p.spec.bedrooms,
    baths: p.spec.bathrooms,
    wifi: p.amenities?.some((a) => a.toLowerCase().includes("wifi")) ? "WiFi" : "WiFi",
    price: formatIDR(p.price),
    perMonth: p.listingType === "RENT",
    type: p.propertyType === "HOUSE" ? "House" : p.propertyType === "APARTMENT" ? "Apartment" : "Villa",
    verified: true,
    popular: p.status === "ACTIVE",
    img: p.media?.url || "https://images.pexels.com/photos/261101/pexels-photo-261101.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    alt: p.title,
  };
}

export default function PropertiesSection() {
  const [view, setView] = useState<"grid" | "list">("grid");
  const [location, setLocation] = useState(LOCATIONS[0]);
  const [locationOpen, setLocationOpen] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);
  const [mapOn, setMapOn] = useState(false);
  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS);
  const [showExtra, setShowExtra] = useState(false);
  const [query, setQuery] = useState("");
  const { ref, shown } = useReveal<HTMLDivElement>(0.05);

  const { query: storeQuery, clearQuery: storeClearQuery } = useSearchStore();
  const { data: apiProperties = [] } = useProperties();

  // Sync store query from DiscoverCard
  useEffect(() => {
    if (storeQuery !== undefined && storeQuery !== query) {
      setQuery(storeQuery);
    }
  }, [storeQuery]);

  useEffect(() => {
    const onSearch = (e: Event) => {
      const detail = (e as CustomEvent<{ query?: string }>).detail;
      setQuery(detail?.query?.trim() ?? "");
      document.getElementById("properties")?.scrollIntoView({ behavior: "smooth" });
    };
    window.addEventListener("landify:search", onSearch);
    return () => window.removeEventListener("landify:search", onSearch);
  }, []);

  const all = useMemo<Property[]>(() => {
    const mappedApi = apiProperties.map(mapApiToProperty);
    const baseList = showExtra ? [...BASE_PROPERTIES, ...EXTRA_PROPERTIES] : BASE_PROPERTIES;
    return [...mappedApi, ...baseList];
  }, [apiProperties, showExtra]);

  const filtered = useMemo(
    () =>
      all.filter((p) => {
        const q = query.toLowerCase();
        const matchesQuery =
          !q ||
          p.title.toLowerCase().includes(q) ||
          p.address.toLowerCase().includes(q) ||
          p.type.toLowerCase().includes(q);
        return (
          matchesQuery &&
          (filters.type === "All" || p.type.toLowerCase() === filters.type.toLowerCase()) &&
          p.beds >= filters.minBeds &&
          (!filters.verifiedOnly || p.verified) &&
          (!filters.popularOnly || p.popular)
        );
      }),
    [all, filters, query],
  );

  const typeCounts = useMemo(() => {
    const m: Record<string, number> = {};
    all.forEach((p) => {
      const t = p.type;
      m[t] = (m[t] || 0) + 1;
    });
    return m;
  }, [all]);

  const filtersActive =
    filters.minBeds !== 0 || filters.verifiedOnly || filters.popularOnly || filters.type !== "All";

  const handleClearQuery = () => {
    setQuery("");
    storeClearQuery();
  };

  return (
    <section id="properties" className="relative z-10 -mt-8 scroll-mt-16 rounded-t-[20px] bg-white pb-16 pt-9 shadow-[0_-12px_40px_-24px_rgba(29,29,38,0.25)]">
      <div ref={ref} className={`mx-auto max-w-[1240px] px-5 lg:px-6 ${revealClasses(shown)}`}>
        {/* Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-display text-[24px] font-bold tracking-tight text-ink">Properties</h2>

          <div className="flex flex-wrap items-center gap-3">
            {/* Location select */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setLocationOpen((v) => !v);
                  setFilterOpen(false);
                }}
                aria-expanded={locationOpen}
                aria-haspopup="listbox"
                className="flex h-10 items-center gap-2 rounded-full border border-line bg-white px-4 text-[13px] font-medium text-[#5A5F6B] transition-colors hover:border-brand-300 hover:text-ink"
              >
                <MapPin size={15} strokeWidth={2} className="text-brand-700" />
                {location}
                <ChevronDown
                  size={15}
                  className={`text-muted transition-transform duration-300 ${locationOpen ? "rotate-180" : ""}`}
                />
              </button>
              {locationOpen && (
                <>
                  <button
                    type="button"
                    aria-label="Close location menu"
                    className="fixed inset-0 z-20 cursor-default"
                    onClick={() => setLocationOpen(false)}
                  />
                  <ul
                    role="listbox"
                    aria-label="Locations"
                    className="animate-panel absolute right-0 z-30 mt-2 w-56 rounded-2xl border border-line bg-white p-1.5 shadow-[0_20px_44px_-18px_rgba(29,29,38,0.3)]"
                  >
                    {LOCATIONS.map((loc) => (
                      <li key={loc}>
                        <button
                          type="button"
                          role="option"
                          aria-selected={loc === location}
                          onClick={() => {
                            setLocation(loc);
                            setLocationOpen(false);
                          }}
                          className={`flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-[13px] transition-colors ${
                            loc === location ? "bg-brand-50 font-semibold text-brand-700" : "text-[#3E424C] hover:bg-page"
                          }`}
                        >
                          {loc}
                          {loc === location && <Check size={14} className="text-brand-600" />}
                        </button>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>

            {/* View switch */}
            <div className="flex items-center gap-1 rounded-full border border-line bg-white p-1" role="group" aria-label="Layout view">
              <button
                type="button"
                onClick={() => setView("grid")}
                aria-pressed={view === "grid"}
                title="Grid view"
                className={`grid h-8 w-8 place-items-center rounded-full transition-all duration-300 ${
                  view === "grid"
                    ? "bg-brand-600 text-white shadow-[0_4px_10px_-3px_rgba(0,114,255,0.55)]"
                    : "text-muted hover:bg-page hover:text-ink"
                }`}
              >
                <LayoutGrid size={15} />
              </button>
              <button
                type="button"
                onClick={() => setView("list")}
                aria-pressed={view === "list"}
                title="List view"
                className={`grid h-8 w-8 place-items-center rounded-full transition-all duration-300 ${
                  view === "list"
                    ? "bg-brand-600 text-white shadow-[0_4px_10px_-3px_rgba(0,114,255,0.55)]"
                    : "text-muted hover:bg-page hover:text-ink"
                }`}
              >
                <List size={15} />
              </button>
            </div>

            {/* Filter */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setFilterOpen((v) => !v);
                  setLocationOpen(false);
                }}
                aria-expanded={filterOpen}
                className={`flex h-10 items-center gap-2 rounded-full px-5 text-[13px] font-semibold text-white transition-all duration-300 ${
                  filterOpen || filtersActive ? "bg-brand-700 hover:bg-brand-800" : "bg-[#101014] hover:bg-brand-700"
                }`}
              >
                <SlidersHorizontal size={15} />
                Filter
                {filtersActive && (
                  <span className="grid h-4 w-4 place-items-center rounded-full bg-white text-[10px] font-bold text-brand-700">
                    {Number(filters.minBeds !== 0) +
                      Number(filters.verifiedOnly) +
                      Number(filters.popularOnly) +
                      Number(filters.type !== "All")}
                  </span>
                )}
              </button>
              {filterOpen && (
                <>
                  <button
                    type="button"
                    aria-label="Close filters"
                    className="fixed inset-0 z-20 cursor-default"
                    onClick={() => setFilterOpen(false)}
                  />
                  <div className="animate-panel absolute right-0 z-30 mt-2 w-[290px] rounded-2xl border border-line bg-white p-5 shadow-[0_24px_52px_-20px_rgba(29,29,38,0.35)]">
                    <div className="flex items-center justify-between">
                      <p className="font-display text-[14px] font-bold text-ink">Filters</p>
                      <button
                        type="button"
                        onClick={() => setFilters(DEFAULT_FILTERS)}
                        className="flex items-center gap-1 text-[11.5px] font-semibold text-brand-600 transition-colors hover:text-brand-800"
                      >
                        <RotateCcw size={12} /> Reset
                      </button>
                    </div>

                    <p className="mb-2 mt-4 text-[11px] font-semibold uppercase tracking-wide text-muted">Min bedrooms</p>
                    <div className="grid grid-cols-4 gap-1.5">
                      {[0, 1, 2, 3].map((n) => (
                        <button
                          key={n}
                          type="button"
                          onClick={() => setFilters((f) => ({ ...f, minBeds: n }))}
                          className={`h-9 rounded-xl border text-[12px] font-semibold transition-all duration-200 ${
                            filters.minBeds === n
                              ? "border-brand-600 bg-brand-600 text-white"
                              : "border-line bg-white text-[#5A5F6B] hover:border-brand-300 hover:text-brand-700"
                          }`}
                        >
                          {n === 0 ? "Any" : `${n}+`}
                        </button>
                      ))}
                    </div>

                    <p className="mb-2 mt-4 text-[11px] font-semibold uppercase tracking-wide text-muted">
                      Property type
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {PROPERTY_TYPES.map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setFilters((f) => ({ ...f, type: t }))}
                          aria-pressed={filters.type === t}
                          className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11.5px] font-semibold transition-all duration-200 ${
                            filters.type === t
                              ? "border-brand-600 bg-brand-600 text-white shadow-[0_6px_14px_-6px_rgba(0,114,255,0.55)]"
                              : "border-line bg-white text-[#5A5F6B] hover:border-brand-300 hover:text-brand-700"
                          }`}
                        >
                          {t}
                          {t !== "All" && (
                            <span className={filters.type === t ? "text-white/70" : "text-muted"}>
                              {typeCounts[t] ?? 0}
                            </span>
                          )}
                        </button>
                      ))}
                    </div>

                    <div className="mt-4 space-y-3 border-t border-line pt-4">
                      <Toggle
                        checked={filters.verifiedOnly}
                        onChange={(v) => setFilters((f) => ({ ...f, verifiedOnly: v }))}
                        label="Verified only"
                        labelClass="text-[13px] font-medium text-ink"
                      />
                      <Toggle
                        checked={filters.popularOnly}
                        onChange={(v) => setFilters((f) => ({ ...f, popularOnly: v }))}
                        label="Popular stays"
                        labelClass="text-[13px] font-medium text-ink"
                      />
                    </div>

                    <p className="mt-4 border-t border-line pt-3 text-[11.5px] text-muted">
                      Showing <span className="font-semibold text-ink">{filtered.length}</span> of {all.length} stays
                    </p>
                  </div>
                </>
              )}
            </div>

            {/* View map */}
            <Toggle checked={mapOn} onChange={setMapOn} label="View Map" labelClass="text-[13px] font-semibold text-ink" />
          </div>
        </div>

        {/* Map */}
        <div className={`mt-7 ${mapOn ? "" : "hidden"}`}>{mapOn && <MapPanel location={location} count={filtered.length} />}</div>

        {/* Active search chip */}
        {query && (
          <div className="mt-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-3.5 py-1.5 text-[12px] font-semibold text-brand-800">
              <Search size={12} />
              Results for "{query}"
              <button
                type="button"
                onClick={handleClearQuery}
                aria-label="Clear search"
                className="grid h-4 w-4 place-items-center rounded-full bg-brand-200/80 text-brand-800 transition-colors hover:bg-brand-300"
              >
                <X size={10} />
              </button>
            </span>
          </div>
        )}

        {/* Grid / List */}
        {filtered.length > 0 ? (
          <div
            className={
              view === "grid"
                ? "mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4"
                : "mt-8 flex flex-col gap-6"
            }
          >
            {filtered.map((p, i) => (
              <PropertyCard key={p.id} property={p} view={view} index={i} />
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-[20px] border border-dashed border-line bg-card px-6 py-14 text-center">
            <SearchX size={34} strokeWidth={1.6} className="mx-auto text-muted" />
            <p className="mt-4 font-display text-[16px] font-bold text-ink">No stays match those filters</p>
            <p className="mt-1 text-[13px] text-muted">Try widening your search to see more homes in {location}.</p>
            <button
              type="button"
              onClick={() => {
                setFilters(DEFAULT_FILTERS);
                handleClearQuery();
              }}
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-brand-700 px-5 py-2.5 text-[12.5px] font-semibold text-white transition-colors hover:bg-brand-800"
            >
              <RotateCcw size={13} /> Reset filters
            </button>
          </div>
        )}

        {/* Load more */}
        <div className="mt-10 flex justify-center">
          {showExtra ? (
            <p className="flex items-center gap-2 text-[13px] font-medium text-muted">
              <Check size={15} className="text-teal" /> You've reached the end - {all.length} stays in {location}
            </p>
          ) : (
            <button
              type="button"
              onClick={() => setShowExtra(true)}
              className="group inline-flex items-center gap-2 rounded-full border-2 border-brand-700 px-7 py-3 text-[13px] font-bold text-brand-700 transition-all duration-300 hover:bg-brand-700 hover:text-white hover:shadow-[0_14px_30px_-12px_rgba(0,78,173,0.6)]"
            >
              Load more properties
              <ChevronRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
