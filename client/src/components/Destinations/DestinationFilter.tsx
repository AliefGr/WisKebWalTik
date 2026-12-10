import { useState } from "react";
import {
    Check,
    ChevronDown,
    LayoutGrid,
    List,
    MapPin,
    RotateCcw,
    Search,
    SlidersHorizontal,
    X,
} from "lucide-react";
import {
    DESTINATION_CATEGORIES,
    CATEGORY_LABELS,
    type DestinationCategory,
    type PriceFilterType,
} from "../../hooks/useDestinationFilter";
import Toggle from "../ui/Toggle";

type Props = {
    query: string;
    onQueryChange: (v: string) => void;
    category: DestinationCategory;
    onCategoryChange: (v: DestinationCategory) => void;
    location: string;
    onLocationChange: (v: string) => void;
    locations: string[];
    openTodayOnly: boolean;
    onOpenTodayChange: (v: boolean) => void;
    hasTicketsOnly: boolean;
    onHasTicketsChange: (v: boolean) => void;
    priceFilter: PriceFilterType;
    onPriceFilterChange: (v: PriceFilterType) => void;
    view: "grid" | "list";
    onViewChange: (v: "grid" | "list") => void;
    categoryCounts: Record<string, number>;
    activeFilterCount: number;
    onReset: () => void;
};

export default function DestinationFilter({
    query,
    onQueryChange,
    category,
    onCategoryChange,
    location,
    onLocationChange,
    locations,
    openTodayOnly,
    onOpenTodayChange,
    hasTicketsOnly,
    onHasTicketsChange,
    priceFilter,
    onPriceFilterChange,
    view,
    onViewChange,
    categoryCounts,
    activeFilterCount,
    onReset,
}: Props) {
    const [locationOpen, setLocationOpen] = useState(false);
    const [filterOpen, setFilterOpen] = useState(false);

    return (
        <div className="space-y-3.5">
            {/* Top Toolbar (persis seperti toolbar di Properties) */}
            <div className="flex flex-wrap items-center justify-between gap-3">
                {/* Search Bar */}
                <div className="relative flex-1 min-w-[260px] max-w-md">
                    <label className="flex items-center gap-2.5 rounded-full border border-line bg-white px-4 py-2 shadow-sm transition-all focus-within:border-brand-500 focus-within:ring-2 focus-within:ring-brand-100">
                        <Search size={16} className="shrink-0 text-brand-600" />
                        <input
                            type="text"
                            value={query}
                            onChange={(e) => onQueryChange(e.target.value)}
                            placeholder="Cari nama destinasi, atraksi, kota..."
                            className="w-full bg-transparent text-[13px] text-ink outline-none placeholder:text-muted"
                        />
                        {query && (
                            <button
                                type="button"
                                onClick={() => onQueryChange("")}
                                className="grid h-5 w-5 place-items-center rounded-full text-muted hover:bg-neutral-100 hover:text-ink"
                            >
                                <X size={13} />
                            </button>
                        )}
                    </label>
                </div>

                {/* Right Action Tools: Location dropdown + View Switch + Filter Popover */}
                <div className="flex flex-wrap items-center gap-2.5">
                    {/* Location select dropdown */}
                    <div className="relative">
                        <button
                            type="button"
                            onClick={() => {
                                setLocationOpen((v) => !v);
                                setFilterOpen(false);
                            }}
                            aria-expanded={locationOpen}
                            className="flex h-10 items-center gap-2 rounded-full border border-line bg-white px-4 text-[13px] font-medium text-[#5A5F6B] shadow-sm transition-colors hover:border-brand-300 hover:text-ink"
                        >
                            <MapPin size={15} strokeWidth={2} className="text-brand-700" />
                            <span className="truncate max-w-[120px]">
                                {location === "All" ? "Semua Lokasi" : location}
                            </span>
                            <ChevronDown
                                size={15}
                                className={`text-muted transition-transform duration-300 ${
                                    locationOpen ? "rotate-180" : ""
                                }`}
                            />
                        </button>

                        {locationOpen && (
                            <>
                                <button
                                    type="button"
                                    aria-label="Tutup menu lokasi"
                                    className="fixed inset-0 z-20 cursor-default"
                                    onClick={() => setLocationOpen(false)}
                                />
                                <ul
                                    role="listbox"
                                    className="animate-panel absolute right-0 z-30 mt-2 max-h-64 w-52 overflow-y-auto rounded-2xl border border-line bg-white p-1.5 shadow-[0_20px_44px_-18px_rgba(29,29,38,0.3)]"
                                >
                                    {locations.map((loc) => (
                                        <li key={loc}>
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    onLocationChange(loc);
                                                    setLocationOpen(false);
                                                }}
                                                className={`flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-[13px] transition-colors ${
                                                    loc === location
                                                        ? "bg-brand-50 font-semibold text-brand-700"
                                                        : "text-[#3E424C] hover:bg-page"
                                                }`}
                                            >
                                                <span>{loc === "All" ? "Semua Lokasi" : loc}</span>
                                                {loc === location && <Check size={14} className="text-brand-600" />}
                                            </button>
                                        </li>
                                    ))}
                                </ul>
                            </>
                        )}
                    </div>

                    {/* View Switcher: Grid vs List */}
                    <div
                        className="flex items-center gap-1 rounded-full border border-line bg-white p-1 shadow-sm"
                        role="group"
                        aria-label="Tampilan grid atau list"
                    >
                        <button
                            type="button"
                            onClick={() => onViewChange("grid")}
                            aria-pressed={view === "grid"}
                            title="Tampilan Grid"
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
                            onClick={() => onViewChange("list")}
                            aria-pressed={view === "list"}
                            title="Tampilan List"
                            className={`grid h-8 w-8 place-items-center rounded-full transition-all duration-300 ${
                                view === "list"
                                    ? "bg-brand-600 text-white shadow-[0_4px_10px_-3px_rgba(0,114,255,0.55)]"
                                    : "text-muted hover:bg-page hover:text-ink"
                            }`}
                        >
                            <List size={15} />
                        </button>
                    </div>

                    {/* Filter Button & Modal Panel Popover */}
                    <div className="relative">
                        <button
                            type="button"
                            onClick={() => {
                                setFilterOpen((v) => !v);
                                setLocationOpen(false);
                            }}
                            aria-expanded={filterOpen}
                            className={`flex h-10 items-center gap-2 rounded-full px-5 text-[13px] font-semibold text-white shadow-sm transition-all duration-300 ${
                                filterOpen || activeFilterCount > 0
                                    ? "bg-brand-700 hover:bg-brand-800"
                                    : "bg-[#101014] hover:bg-brand-700"
                            }`}
                        >
                            <SlidersHorizontal size={15} />
                            Filter
                            {activeFilterCount > 0 && (
                                <span className="grid h-4 min-w-4 place-items-center rounded-full bg-white px-1 text-[10px] font-bold text-brand-700">
                                    {activeFilterCount}
                                </span>
                            )}
                        </button>

                        {filterOpen && (
                            <>
                                <button
                                    type="button"
                                    aria-label="Tutup panel filter"
                                    className="fixed inset-0 z-20 cursor-default"
                                    onClick={() => setFilterOpen(false)}
                                />
                                <div className="animate-panel absolute right-0 z-30 mt-2 w-[310px] rounded-2xl border border-line bg-white p-5 shadow-[0_24px_52px_-20px_rgba(29,29,38,0.35)]">
                                    {/* Filter Header */}
                                    <div className="flex items-center justify-between border-b border-line pb-3">
                                        <p className="font-display text-[14px] font-bold text-ink">Filter Destinasi</p>
                                        <button
                                            type="button"
                                            onClick={onReset}
                                            className="flex items-center gap-1 text-[11.5px] font-semibold text-brand-600 transition-colors hover:text-brand-800"
                                        >
                                            <RotateCcw size={12} /> Reset
                                        </button>
                                    </div>

                                    {/* Rentang Harga Tiket */}
                                    <div className="mt-4">
                                        <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-muted">
                                            Tarif Tiket
                                        </p>
                                        <div className="grid grid-cols-2 gap-1.5">
                                            {[
                                                { id: "ALL", label: "Semua Tarif" },
                                                { id: "FREE", label: "Gratis" },
                                                { id: "UNDER_50K", label: "≤ Rp 50.000" },
                                                { id: "ABOVE_50K", label: "> Rp 50.000" },
                                            ].map((p) => (
                                                <button
                                                    key={p.id}
                                                    type="button"
                                                    onClick={() => onPriceFilterChange(p.id as PriceFilterType)}
                                                    className={`h-8 rounded-xl border text-[11.5px] font-semibold transition-all ${
                                                        priceFilter === p.id
                                                            ? "border-brand-600 bg-brand-600 text-white"
                                                            : "border-line bg-white text-[#5A5F6B] hover:border-brand-300 hover:text-brand-700"
                                                    }`}
                                                >
                                                    {p.label}
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Kategori Wisata */}
                                    <div className="mt-4">
                                        <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-muted">
                                            Kategori Wisata
                                        </p>
                                        <div className="flex flex-wrap gap-1.5">
                                            {DESTINATION_CATEGORIES.map((cat) => {
                                                const active = category === cat;
                                                return (
                                                    <button
                                                        key={cat}
                                                        type="button"
                                                        onClick={() => onCategoryChange(cat)}
                                                        className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11.5px] font-semibold transition-all ${
                                                            active
                                                                ? "border-brand-600 bg-brand-600 text-white shadow-sm"
                                                                : "border-line bg-white text-[#5A5F6B] hover:border-brand-300 hover:text-brand-700"
                                                        }`}
                                                    >
                                                        <span>{cat === "Semua" ? "Semua" : CATEGORY_LABELS[cat] || cat}</span>
                                                        <span
                                                            className={`text-[10px] ${
                                                                active ? "text-white/80" : "text-muted"
                                                            }`}
                                                        >
                                                            {categoryCounts[cat] ?? 0}
                                                        </span>
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    </div>

                                    {/* Toggles */}
                                    <div className="mt-4 space-y-3 border-t border-line pt-4">
                                        <Toggle
                                            checked={openTodayOnly}
                                            onChange={onOpenTodayChange}
                                            label="Hanya yang buka hari ini"
                                            labelClass="text-[12.5px] font-medium text-ink"
                                        />
                                        <Toggle
                                            checked={hasTicketsOnly}
                                            onChange={onHasTicketsChange}
                                            label="Tiket masih tersedia"
                                            labelClass="text-[12.5px] font-medium text-ink"
                                        />
                                    </div>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </div>

            {/* Quick Category Bar (Pills Horisontal) */}
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 pt-1">
                {DESTINATION_CATEGORIES.map((cat) => {
                    const active = category === cat;
                    return (
                        <button
                            key={`quick-${cat}`}
                            type="button"
                            onClick={() => onCategoryChange(cat)}
                            className={`flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition-all ${
                                active
                                    ? "bg-brand-700 text-white shadow-sm"
                                    : "border border-line bg-white text-[#5A5F6B] hover:border-brand-400 hover:text-brand-700"
                            }`}
                        >
                            <span>{cat === "Semua" ? "Semua" : CATEGORY_LABELS[cat] || cat}</span>
                            <span
                                className={`rounded-full px-1.5 py-0.2 text-[10px] ${
                                    active ? "bg-white/20 text-white" : "bg-neutral-100 text-muted"
                                }`}
                            >
                                {categoryCounts[cat] ?? 0}
                            </span>
                        </button>
                    );
                })}
            </div>
        </div>
    );
}
