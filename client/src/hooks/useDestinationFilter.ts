import { useMemo, useState } from "react";
import type { ApiDestination } from "../types/destination";

export const DESTINATION_CATEGORIES = [
    "Semua",
    "BEACH",
    "NATURE",
    "CULTURE",
    "HISTORY",
    "FAMILY",
    "ADVENTURE",
] as const;

export type DestinationCategory = (typeof DESTINATION_CATEGORIES)[number];

export const CATEGORY_LABELS: Record<DestinationCategory, string> = {
    Semua: "Semua Kategori",
    BEACH: "Pantai & Pesisir",
    NATURE: "Wisata Alam",
    CULTURE: "Budaya & Tradisi",
    HISTORY: "Sejarah & Candi",
    FAMILY: "Rekreasi Keluarga",
    ADVENTURE: "Petualangan",
};

export type PriceFilterType = "ALL" | "FREE" | "UNDER_50K" | "ABOVE_50K";

export function useDestinationFilter(destinations: ApiDestination[]) {
    const [query, setQuery] = useState("");
    const [category, setCategory] = useState<DestinationCategory>("Semua");
    const [location, setLocation] = useState<string>("All");
    const [openTodayOnly, setOpenTodayOnly] = useState(false);
    const [hasTicketsOnly, setHasTicketsOnly] = useState(false);
    const [priceFilter, setPriceFilter] = useState<PriceFilterType>("ALL");
    const [view, setView] = useState<"grid" | "list">("grid");

    // Daftar lokasi/kota unik dari destinations
    const locations = useMemo(() => {
        const set = new Set<string>();
        destinations.forEach((d) => {
            if (d.location?.city) {
                set.add(d.location.city.trim());
            }
        });
        return ["All", ...Array.from(set).sort()];
    }, [destinations]);

    // Hitungan jumlah per kategori
    const categoryCounts = useMemo(() => {
        const counts: Record<string, number> = { Semua: destinations.length };
        DESTINATION_CATEGORIES.forEach((c) => {
            if (c !== "Semua") counts[c] = 0;
        });
        destinations.forEach((d) => {
            if (counts[d.category] !== undefined) {
                counts[d.category] += 1;
            }
        });
        return counts;
    }, [destinations]);

    // Hari ini (0 = Minggu ... 6 = Sabtu)
    const todayDayOfWeek = new Date().getDay();

    const filtered = useMemo(() => {
        const q = query.trim().toLowerCase();

        return destinations.filter((d) => {
            // Filter Kategori
            if (category !== "Semua" && d.category !== category) return false;

            // Filter Lokasi
            if (location !== "All" && d.location?.city?.toLowerCase() !== location.toLowerCase()) {
                return false;
            }

            // Filter Buka Hari Ini
            if (openTodayOnly && (d.closedWeekdays ?? []).includes(todayDayOfWeek)) {
                return false;
            }

            // Filter Tiket Tersedia — hanya tiket masuk yang bisa dibeli.
            // Parkir/info tidak dihitung sebagai tiket maupun harga "mulai".
            const activeTickets = d.tickets?.filter(
                (t) =>
                    t.active &&
                    t.quota !== 0 &&
                    t.purchasable !== false &&
                    (t.category ?? "ENTRY_ADULT").startsWith("ENTRY")
            ) ?? [];
            if (hasTicketsOnly && activeTickets.length === 0) {
                return false;
            }

            // Filter Harga
            if (priceFilter !== "ALL") {
                const minPrice =
                    activeTickets.length > 0
                        ? Math.min(...activeTickets.map((t) => t.price))
                        : 50000;

                if (priceFilter === "FREE" && minPrice !== 0) return false;
                if (priceFilter === "UNDER_50K" && (minPrice <= 0 || minPrice > 50000)) return false;
                if (priceFilter === "ABOVE_50K" && minPrice <= 50000) return false;
            }

            // Filter Pencarian Teks
            if (!q) return true;
            return (
                d.name.toLowerCase().includes(q) ||
                d.description.toLowerCase().includes(q) ||
                d.location.city.toLowerCase().includes(q) ||
                d.location.address?.toLowerCase().includes(q) ||
                d.location.state?.toLowerCase().includes(q)
            );
        });
    }, [
        destinations,
        query,
        category,
        location,
        openTodayOnly,
        hasTicketsOnly,
        priceFilter,
        todayDayOfWeek,
    ]);

    // Jumlah filter non-default yang sedang aktif
    const activeFilterCount = useMemo(() => {
        let count = 0;
        if (category !== "Semua") count++;
        if (location !== "All") count++;
        if (openTodayOnly) count++;
        if (hasTicketsOnly) count++;
        if (priceFilter !== "ALL") count++;
        return count;
    }, [category, location, openTodayOnly, hasTicketsOnly, priceFilter]);

    const resetFilters = () => {
        setCategory("Semua");
        setLocation("All");
        setOpenTodayOnly(false);
        setHasTicketsOnly(false);
        setPriceFilter("ALL");
        setQuery("");
    };

    return {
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
    };
}
