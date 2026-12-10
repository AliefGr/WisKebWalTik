import { Link } from "react-router-dom";
import { ChevronRight, Database, Sparkles } from "lucide-react";
import { useDestinations } from "../../hooks/useDestinations";
import CardDestination from "../Destinations/CardDestination";
import { useReveal, revealClasses } from "../../lib/reveal";

function SkeletonCard() {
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

export default function DatabaseDestinationsSection() {
  const { data: destinations = [], isLoading, isError } = useDestinations();
  const { ref, shown } = useReveal<HTMLDivElement>(0.05);

  return (
    <section className="mx-auto max-w-[1240px] px-5 pt-12 pb-6 lg:px-6">
      <div ref={ref} className={revealClasses(shown)}>
        {/* Section Head */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="mb-1.5 flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Live Database
              </span>
              <span className="text-[11.5px] font-medium text-muted">
                {isLoading ? "Memuat..." : `${destinations.length} wisata terdaftar`}
              </span>
            </div>
            <h2 className="font-display text-[20px] font-bold tracking-tight text-ink sm:text-[22px]">
              Wisata dari Database
            </h2>
            <p className="mt-1 text-[12.5px] text-muted">
              Destinasi resmi dengan tiket dan kuota online aktif yang tersimpan di database
            </p>
          </div>

          <Link
            to="/destinations"
            className="hidden shrink-0 items-center gap-1 text-[12.5px] font-bold text-brand-700 transition-colors hover:text-brand-800 sm:flex"
          >
            Lihat Semua di Katalog
            <ChevronRight size={14} />
          </Link>
        </div>

        {/* Content */}
        {isLoading ? (
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : isError ? (
          <div className="mt-6 rounded-[20px] border border-dashed border-line bg-card p-8 text-center">
            <Database size={32} className="mx-auto text-muted mb-2" />
            <p className="font-display text-[15px] font-bold text-ink">
              Koneksi Database Belum Terhubung
            </p>
            <p className="mx-auto mt-1 max-w-md text-[12.5px] text-muted">
              Pastikan server backend Express berjalan di port 5001 dan MongoDB terkoneksi untuk menampilkan destinasi dinamis.
            </p>
            <Link
              to="/destinations"
              className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-brand-700 px-4 py-2 text-[12px] font-bold text-white transition-colors hover:bg-brand-800"
            >
              Katalog Wisata <ChevronRight size={13} />
            </Link>
          </div>
        ) : destinations.length === 0 ? (
          <div className="mt-6 rounded-[20px] border border-dashed border-line bg-card p-8 text-center">
            <Sparkles size={32} className="mx-auto text-brand-500 mb-2" />
            <p className="font-display text-[15px] font-bold text-ink">
              Belum Ada Destinasi di Database
            </p>
            <p className="mx-auto mt-1 max-w-md text-[12.5px] text-muted">
              Gunakan API <code className="rounded bg-neutral-100 px-1 py-0.5 text-brand-700 font-mono text-[11px]">POST /api/destinations</code> atau jalankan seed data untuk menambahkan destinasi ke database.
            </p>
            <Link
              to="/destinations"
              className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-brand-700 px-4 py-2 text-[12px] font-bold text-white transition-colors hover:bg-brand-800"
            >
              Buka Katalog Destinasi <ChevronRight size={13} />
            </Link>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {destinations.map((destination, i) => (
              <CardDestination
                key={destination.id}
                destination={destination}
                index={i}
                view="grid"
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

