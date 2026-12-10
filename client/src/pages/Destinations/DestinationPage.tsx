import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";
import CardDestination from "../../components/Destinations/CardDestination";
import DestinationFilter from "../../components/Destinations/DestinationFilter";
import { useDestinationFilter } from "../../hooks/useDestinationFilter";
import { useDestinations } from "../../hooks/useDestinations";
import { Sparkles, MapPin, RotateCcw } from "lucide-react";

// ── Skeleton Card ──────────────────────────────────────────────────────────
function SkeletonCard({ view = "grid" }: { view?: "grid" | "list" }) {
    if (view === "list") {
        return (
            <div className="animate-pulse flex flex-col sm:flex-row rounded-[16px] border border-line bg-card overflow-hidden">
                <div className="h-48 sm:h-full sm:w-72 bg-[#EDEDF2] shrink-0" />
                <div className="p-5 flex-1 space-y-3">
                    <div className="h-5 w-1/2 rounded bg-[#EDEDF2]" />
                    <div className="h-3 w-1/3 rounded bg-[#EDEDF2]" />
                    <div className="h-12 w-full rounded bg-[#EDEDF2]" />
                    <div className="h-8 w-28 rounded bg-[#EDEDF2] ml-auto" />
                </div>
            </div>
        );
    }

    return (
        <div className="animate-pulse rounded-[16px] border border-[#EDEDF2] bg-card overflow-hidden">
            <div className="aspect-[16/10] w-full bg-[#EDEDF2]" />
            <div className="space-y-3 p-4">
                <div className="h-4 w-3/4 rounded bg-[#EDEDF2]" />
                <div className="h-3 w-1/2 rounded bg-[#EDEDF2]" />
                <div className="h-8 rounded-[10px] bg-[#EDEDF2]" />
            </div>
        </div>
    );
}

// ── DestinationsPage ───────────────────────────────────────────────────────
export default function DestinationsPage() {
    const { data: destinations = [], isLoading, isError, error } = useDestinations();
    const {
        query,
        setQuery,
        category,
        setCategory,
        location,
        setLocation,
        openTodayOnly,
        setOpenTodayOnly,
        hasTicketsOnly,
        setHasTicketsOnly,
        priceFilter,
        setPriceFilter,
        view,
        setView,
        locations,
        categoryCounts,
        filtered,
        activeFilterCount,
        resetFilters,
    } = useDestinationFilter(destinations);

    const noResult = !isLoading && !isError && destinations.length > 0 && filtered.length === 0;

    return (
        <div className="min-h-screen bg-page flex flex-col">
            <Header variant="solid" />

            <main className="mx-auto max-w-[1240px] px-5 py-8 lg:px-6 flex-1 w-full">
                {/* Page Heading */}
                <div className="mb-6">
                    <div className="flex items-center gap-2 text-brand-700">
                        <Sparkles size={16} />
                        <span className="text-[12px] font-bold uppercase tracking-wider">
                            Katalog Wisata Resmi
                        </span>
                    </div>
                    <h1 className="mt-1 font-display text-[28px] font-extrabold tracking-tight text-ink sm:text-[32px]">
                        Destinasi & Tiket Wisata
                    </h1>
                    <p className="mt-1 text-[13.5px] text-muted">
                        Pesan tiket masuk resmi secara instan, tanpa antre di loket.
                    </p>
                </div>

                {/* Filter Toolbar (ala properties) */}
                {!isLoading && !isError && destinations.length > 0 && (
                    <div className="mb-8 rounded-[20px] border border-line bg-white p-5 shadow-sm">
                        <DestinationFilter
                            query={query}
                            onQueryChange={setQuery}
                            category={category}
                            onCategoryChange={setCategory}
                            location={location}
                            onLocationChange={setLocation}
                            locations={locations}
                            openTodayOnly={openTodayOnly}
                            onOpenTodayChange={setOpenTodayOnly}
                            hasTicketsOnly={hasTicketsOnly}
                            onHasTicketsChange={setHasTicketsOnly}
                            priceFilter={priceFilter}
                            onPriceFilterChange={setPriceFilter}
                            view={view}
                            onViewChange={setView}
                            categoryCounts={categoryCounts}
                            activeFilterCount={activeFilterCount}
                            onReset={resetFilters}
                        />
                    </div>
                )}

                {/* Result count & active chips summary */}
                {!isLoading && (
                    <div className="mb-4 flex items-center justify-between text-[12.5px] text-muted">
                        <span>
                            Menampilkan <strong className="text-ink">{filtered.length}</strong> destinasi
                            {location !== "All" && ` di ${location}`}
                        </span>
                        {activeFilterCount > 0 && (
                            <button
                                type="button"
                                onClick={resetFilters}
                                className="flex items-center gap-1 font-semibold text-brand-700 hover:underline"
                            >
                                <RotateCcw size={12} /> Reset Filter
                            </button>
                        )}
                    </div>
                )}

                {/* Error State */}
                {isError && (
                    <div className="rounded-[20px] border border-dashed border-red-200 bg-red-50 px-6 py-14 text-center">
                        <p className="font-display text-[16px] font-bold text-red-600">
                            Gagal memuat destinasi
                        </p>
                        <p className="mt-1 text-[13px] text-red-400">{error.message}</p>
                    </div>
                )}

                {/* Loading Skeleton */}
                {isLoading && (
                    <div
                        className={
                            view === "grid"
                                ? "grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
                                : "space-y-4"
                        }
                    >
                        {Array.from({ length: 8 }).map((_, i) => (
                            <SkeletonCard key={i} view={view} />
                        ))}
                    </div>
                )}

                {/* Results Grid / List */}
                {!isLoading && !isError && !noResult && (
                    <div
                        className={
                            view === "grid"
                                ? "grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
                                : "space-y-4"
                        }
                    >
                        {filtered.map((destination, i) => (
                            <CardDestination
                                key={destination.id}
                                destination={destination}
                                index={i}
                                view={view}
                            />
                        ))}
                    </div>
                )}

                {/* No Results Filter State */}
                {noResult && (
                    <div className="rounded-[20px] border border-dashed border-line bg-white px-6 py-16 text-center shadow-sm">
                        <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-brand-50 text-brand-700">
                            <MapPin size={24} />
                        </span>
                        <h3 className="mt-4 font-display text-[17px] font-bold text-ink">
                            Destinasi Tidak Ditemukan
                        </h3>
                        <p className="mx-auto mt-1 max-w-sm text-[13px] text-muted">
                            Tidak ada destinasi yang cocok dengan kombinasi filter atau kata kunci pencarian Anda.
                        </p>
                        <button
                            type="button"
                            onClick={resetFilters}
                            className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-brand-700 px-5 py-2.5 text-[13px] font-bold text-white shadow-sm hover:bg-brand-800 transition-colors"
                        >
                            <RotateCcw size={14} />
                            Reset Semua Filter
                        </button>
                    </div>
                )}

                {/* Empty State Database */}
                {!isLoading && !isError && destinations.length === 0 && (
                    <div className="rounded-[20px] border border-dashed border-line bg-white px-6 py-16 text-center shadow-sm">
                        <p className="font-display text-[16px] font-bold text-ink">
                            Belum Ada Destinasi Terdaftar
                        </p>
                        <p className="mt-1 text-[13px] text-muted">
                            Destinasi wisata baru akan segera hadir.
                        </p>
                    </div>
                )}
            </main>

            <Footer />
        </div>
    );
}
