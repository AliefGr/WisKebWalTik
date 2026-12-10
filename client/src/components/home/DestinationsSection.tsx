import { useMemo, useState } from "react";
import { Check, LayoutGrid, List, MapPin, RotateCcw, SlidersHorizontal } from "lucide-react";
import { DEST_CATS, DESTINATIONS, DEST_REGIONS } from "../../data/destinations";
import { DestinationCard } from "./Highlights";
import Toggle from "../ui/Toggle";
import { useReveal, revealClasses } from "../../lib/reveal";

function MapPanel({ region, count }: { region: string; count: number }) {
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
      {[
        { left: "16%", top: "42%" },
        { left: "33%", top: "64%" },
        { left: "50%", top: "34%" },
        { left: "67%", top: "58%" },
        { left: "83%", top: "40%" },
      ].map((pin, i) => (
        <span key={i} className="animate-pin absolute -translate-x-1/2 -translate-y-full" style={{ left: pin.left, top: pin.top, animationDelay: `${i * 90}ms` }}>
          <MapPin size={26} strokeWidth={1.6} className="text-brand-700" fill="#0072FF" stroke="#ffffff" />
        </span>
      ))}
      <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3.5 py-1.5 text-[12px] font-semibold text-ink shadow-sm">
        {count} destinasi · {region}
      </span>
    </div>
  );
}

export default function DestinationsSection() {
  const [view, setView] = useState<"grid" | "list">("grid");
  const [region, setRegion] = useState(DEST_REGIONS[0]);
  const [regionOpen, setRegionOpen] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);
  const [mapOn, setMapOn] = useState(false);
  const [cat, setCat] = useState("Semua");
  const [topRated, setTopRated] = useState(false);
  const { ref, shown } = useReveal<HTMLDivElement>(0.05);

  const filtered = useMemo(
    () =>
      DESTINATIONS.filter(
        (d) =>
          (region === "Semua Wilayah" || d.city === region) &&
          (cat === "Semua" || d.cat === cat) &&
          (!topRated || d.rating >= 4.8),
      ),
    [region, cat, topRated],
  );

  const filtersActive = cat !== "Semua" || topRated;

  return (
    <section id="properties" className="relative z-10 -mt-8 scroll-mt-16 rounded-t-[20px] bg-white pb-14 pt-9 shadow-[0_-12px_40px_-24px_rgba(29,29,38,0.25)]">
      <div ref={ref} className={`mx-auto max-w-[1240px] px-5 lg:px-6 ${revealClasses(shown)}`}>
        {/* heading + toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-[22px] font-bold tracking-tight text-ink">Destinasi Unggulan Kebumen</h2>
            <p className="mt-1 text-[12.5px] text-muted">Jelajahi berbagai destinasi wisata terpopuler di Kebumen</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* region select */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setRegionOpen((v) => !v);
                  setFilterOpen(false);
                }}
                aria-expanded={regionOpen}
                aria-haspopup="listbox"
                className="flex h-10 items-center gap-2 rounded-full border border-line bg-white px-4 text-[13px] font-medium text-[#5A5F6B] transition-colors hover:border-brand-300 hover:text-ink cursor-pointer"
              >
                <MapPin size={15} strokeWidth={2} className="text-brand-700" />
                {region}
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className={`text-muted transition-transform duration-300 ${regionOpen ? "rotate-180" : ""}`} aria-hidden="true">
                  <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              {regionOpen && (
                <>
                  <button
                    type="button"
                    aria-label="Tutup menu wilayah"
                    className="fixed inset-0 z-20 cursor-default"
                    onClick={() => setRegionOpen(false)}
                  />
                  <ul
                    role="listbox"
                    aria-label="Wilayah"
                    className="animate-panel absolute right-0 z-30 mt-2 w-52 rounded-2xl border border-line bg-white p-1.5 shadow-[0_20px_44px_-18px_rgba(29,29,38,0.3)]"
                  >
                    {DEST_REGIONS.map((r) => (
                      <li key={r}>
                        <button
                          type="button"
                          role="option"
                          aria-selected={r === region}
                          onClick={() => {
                            setRegion(r);
                            setRegionOpen(false);
                          }}
                          className={`flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-[13px] transition-colors cursor-pointer ${
                            r === region ? "bg-brand-50 font-semibold text-brand-700" : "text-[#3E424C] hover:bg-page"
                          }`}
                        >
                          {r}
                          {r === region && <Check size={14} className="text-brand-600" />}
                        </button>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>

            {/* view switch */}
            <div className="flex items-center gap-1 rounded-full border border-line bg-white p-1" role="group" aria-label="Tampilan">
              <button
                type="button"
                onClick={() => setView("grid")}
                aria-pressed={view === "grid"}
                title="Grid view"
                className={`grid h-8 w-8 place-items-center rounded-full transition-all duration-300 cursor-pointer ${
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
                className={`grid h-8 w-8 place-items-center rounded-full transition-all duration-300 cursor-pointer ${
                  view === "list"
                    ? "bg-brand-600 text-white shadow-[0_4px_10px_-3px_rgba(0,114,255,0.55)]"
                    : "text-muted hover:bg-page hover:text-ink"
                }`}
              >
                <List size={15} />
              </button>
            </div>

            {/* filter */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setFilterOpen((v) => !v);
                  setRegionOpen(false);
                }}
                aria-expanded={filterOpen}
                className={`flex h-10 items-center gap-2 rounded-full px-5 text-[13px] font-semibold text-white transition-all duration-300 cursor-pointer ${
                  filterOpen || filtersActive ? "bg-brand-700 hover:bg-brand-800" : "bg-[#101014] hover:bg-brand-700"
                }`}
              >
                <SlidersHorizontal size={15} />
                Filter
                {filtersActive && (
                  <span className="grid h-4 w-4 place-items-center rounded-full bg-white text-[10px] font-bold text-brand-700">
                    {Number(cat !== "Semua") + Number(topRated)}
                  </span>
                )}
              </button>
              {filterOpen && (
                <>
                  <button
                    type="button"
                    aria-label="Tutup filter"
                    className="fixed inset-0 z-20 cursor-default"
                    onClick={() => setFilterOpen(false)}
                  />
                  <div className="animate-panel absolute right-0 z-30 mt-2 w-[270px] rounded-2xl border border-line bg-white p-5 shadow-[0_24px_52px_-20px_rgba(29,29,38,0.35)]">
                    <div className="flex items-center justify-between">
                      <p className="font-display text-[14px] font-bold text-ink">Filter</p>
                      <button
                        type="button"
                        onClick={() => {
                          setCat("Semua");
                          setTopRated(false);
                        }}
                        className="flex items-center gap-1 text-[11.5px] font-semibold text-brand-600 transition-colors hover:text-brand-800 cursor-pointer"
                      >
                        <RotateCcw size={12} /> Reset
                      </button>
                    </div>
                    <p className="mb-2 mt-4 text-[11px] font-semibold uppercase tracking-wide text-muted">Kategori</p>
                    <div className="flex flex-wrap gap-1.5">
                      {DEST_CATS.map((c) => (
                        <button
                          key={c}
                          type="button"
                          onClick={() => setCat(c)}
                          aria-pressed={cat === c}
                          className={`rounded-full border px-3 py-1.5 text-[11.5px] font-semibold transition-all duration-200 cursor-pointer ${
                            cat === c
                              ? "border-brand-600 bg-brand-600 text-white"
                              : "border-line bg-white text-[#5A5F6B] hover:border-brand-300 hover:text-brand-700"
                          }`}
                        >
                          {c}
                        </button>
                      ))}
                    </div>
                    <div className="mt-4 border-t border-line pt-4">
                      <Toggle checked={topRated} onChange={setTopRated} label="Rating 4,8 ke atas" labelClass="text-[13px] font-medium text-ink" />
                    </div>
                    <p className="mt-4 border-t border-line pt-3 text-[11.5px] text-muted">
                      Menampilkan <span className="font-semibold text-ink">{filtered.length}</span> dari {DESTINATIONS.length} destinasi
                    </p>
                  </div>
                </>
              )}
            </div>

            {/* view map */}
            <Toggle checked={mapOn} onChange={setMapOn} label="View Map" labelClass="text-[13px] font-semibold text-ink" />
          </div>
        </div>

        {/* map */}
        <div className={`mt-7 ${mapOn ? "" : "hidden"}`}>
          {mapOn && <MapPanel region={region} count={filtered.length} />}
        </div>

        {/* destination cards */}
        {filtered.length > 0 ? (
          view === "grid" ? (
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {filtered.map((d, i) => (
                <DestinationCard key={d.id} d={d} index={i} />
              ))}
            </div>
          ) : (
            <div className="no-scrollbar mt-8 flex gap-5 overflow-x-auto pb-1">
              {filtered.map((d, i) => (
                <div key={d.id} className="w-[250px] shrink-0">
                  <DestinationCard d={d} index={i} />
                </div>
              ))}
            </div>
          )
        ) : (
          <div className="mt-8 rounded-[20px] border border-dashed border-line bg-card px-6 py-14 text-center">
            <MapPin size={34} strokeWidth={1.6} className="mx-auto text-muted" />
            <p className="mt-4 font-display text-[16px] font-bold text-ink">Belum ada destinasi yang cocok</p>
            <p className="mt-1 text-[13px] text-muted">Coba ubah wilayah atau kategori untuk melihat lebih banyak destinasi.</p>
            <button
              type="button"
              onClick={() => {
                setRegion(DEST_REGIONS[0]);
                setCat("Semua");
                setTopRated(false);
              }}
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-brand-700 px-5 py-2.5 text-[12.5px] font-semibold text-white transition-colors hover:bg-brand-800 cursor-pointer"
            >
              <RotateCcw size={13} /> Reset filter
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
