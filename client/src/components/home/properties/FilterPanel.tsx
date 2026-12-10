import { RotateCcw, SlidersHorizontal } from "lucide-react";
import Toggle from "../../ui/Toggle";
import type { ApiProperty } from "../../../types/property";

// ── Types ──────────────────────────────────────────────────────────────────
export type Filters = {
  minBeds: number;
  listingType: "All" | ApiProperty["listingType"];
  propertyType: "All" | ApiProperty["propertyType"];
  activeOnly: boolean;
};

export const DEFAULT_FILTERS: Filters = {
  minBeds: 0,
  listingType: "All",
  propertyType: "All",
  activeOnly: false,
};

// Counts how many filter options are active (shown as badge on the button).
export function countActiveFilters(f: Filters): number {
  return (
    Number(f.minBeds !== 0) +
    Number(f.listingType !== "All") +
    Number(f.propertyType !== "All") +
    Number(f.activeOnly)
  );
}

// ── Constants ──────────────────────────────────────────────────────────────
const BED_OPTIONS = [0, 1, 2, 3] as const;

const LISTING_TYPES: Array<{ value: Filters["listingType"]; label: string }> = [
  { value: "All", label: "All" },
  { value: "SALE", label: "For Sale" },
  { value: "RENT", label: "For Rent" },
];

const PROPERTY_TYPES: Array<{ value: Filters["propertyType"]; label: string }> = [
  { value: "All", label: "All" },
  { value: "HOUSE", label: "House" },
  { value: "APARTMENT", label: "Apartment" },
  { value: "SHOPHOUSE", label: "Shophouse" },
];

// ── Props ──────────────────────────────────────────────────────────────────
type Props = {
  open: boolean;
  onToggle: () => void;
  filters: Filters;
  onFiltersChange: (f: Filters) => void;
  filteredCount: number;
  totalCount: number;
  typeCounts: Record<string, number>;
};

// ── FilterPanel ────────────────────────────────────────────────────────────
// Dropdown panel with all filter controls.
// Fully controlled — all state lives in PropertiesSection.
export default function FilterPanel({
  open,
  onToggle,
  filters,
  onFiltersChange,
  filteredCount,
  totalCount,
}: Props) {
  const activeCount = countActiveFilters(filters);
  const isActive = activeCount > 0;
  const set = (patch: Partial<Filters>) => onFiltersChange({ ...filters, ...patch });

  return (
    <div className="relative">
      {/* Trigger button */}
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className={`flex h-10 items-center gap-2 rounded-full px-5 text-[13px] font-semibold text-white transition-all duration-300 ${
          open || isActive ? "bg-brand-700 hover:bg-brand-800" : "bg-[#101014] hover:bg-brand-700"
        }`}
      >
        <SlidersHorizontal size={15} />
        Filter
        {isActive && (
          <span className="grid h-4 w-4 place-items-center rounded-full bg-white text-[10px] font-bold text-brand-700">
            {activeCount}
          </span>
        )}
      </button>

      {open && (
        <>
          {/* Backdrop */}
          <button
            type="button"
            aria-label="Close filters"
            className="fixed inset-0 z-20 cursor-default"
            onClick={onToggle}
          />

          <div className="animate-panel absolute right-0 z-30 mt-2 w-[290px] rounded-2xl border border-line bg-white p-5 shadow-[0_24px_52px_-20px_rgba(29,29,38,0.35)]">
            {/* Header */}
            <div className="flex items-center justify-between">
              <p className="font-display text-[14px] font-bold text-ink">Filters</p>
              <button
                type="button"
                onClick={() => onFiltersChange(DEFAULT_FILTERS)}
                className="flex items-center gap-1 text-[11.5px] font-semibold text-brand-600 transition-colors hover:text-brand-800"
              >
                <RotateCcw size={12} /> Reset
              </button>
            </div>

            {/* Min bedrooms */}
            <p className="mb-2 mt-4 text-[11px] font-semibold uppercase tracking-wide text-muted">
              Min bedrooms
            </p>
            <div className="grid grid-cols-4 gap-1.5">
              {BED_OPTIONS.map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => set({ minBeds: n })}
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

            {/* Listing type */}
            <p className="mb-2 mt-4 text-[11px] font-semibold uppercase tracking-wide text-muted">
              Listing type
            </p>
            <div className="flex flex-wrap gap-1.5">
              {LISTING_TYPES.map(({ value, label }) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => set({ listingType: value })}
                  aria-pressed={filters.listingType === value}
                  className={`rounded-full border px-3 py-1.5 text-[11.5px] font-semibold transition-all duration-200 ${
                    filters.listingType === value
                      ? "border-brand-600 bg-brand-600 text-white shadow-[0_6px_14px_-6px_rgba(0,114,255,0.55)]"
                      : "border-line bg-white text-[#5A5F6B] hover:border-brand-300 hover:text-brand-700"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            {/* Property type */}
            <p className="mb-2 mt-4 text-[11px] font-semibold uppercase tracking-wide text-muted">
              Property type
            </p>
            <div className="flex flex-wrap gap-1.5">
              {PROPERTY_TYPES.map(({ value, label }) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => set({ propertyType: value })}
                  aria-pressed={filters.propertyType === value}
                  className={`rounded-full border px-3 py-1.5 text-[11.5px] font-semibold transition-all duration-200 ${
                    filters.propertyType === value
                      ? "border-brand-600 bg-brand-600 text-white shadow-[0_6px_14px_-6px_rgba(0,114,255,0.55)]"
                      : "border-line bg-white text-[#5A5F6B] hover:border-brand-300 hover:text-brand-700"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            {/* Toggles */}
            <div className="mt-4 space-y-3 border-t border-line pt-4">
              <Toggle
                checked={filters.activeOnly}
                onChange={(v) => set({ activeOnly: v })}
                label="Active listings only"
                labelClass="text-[13px] font-medium text-ink"
              />
            </div>

            {/* Count */}
            <p className="mt-4 border-t border-line pt-3 text-[11.5px] text-muted">
              Showing <span className="font-semibold text-ink">{filteredCount}</span> of {totalCount} properties
            </p>
          </div>
        </>
      )}
    </div>
  );
}
