import { ChevronRight } from "lucide-react";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import DiscoverCard from "../components/home/DiscoverCard";
import DestinationsSection from "../components/home/DestinationsSection";
import DatabaseDestinationsSection from "../components/home/DatabaseDestinationsSection";
import { AccommodationCard } from "../components/home/Highlights";
import { ACCOMMODATIONS } from "../data/destinations";

const HERO_IMG =
  "https://images.pexels.com/photos/1005417/pexels-photo-1005417.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200";

function SectionHead({ title, sub, href }: { title: string; sub: string; href: string }) {
  return (
    <div className="flex items-end justify-between gap-4">
      <div>
        <h2 className="font-display text-[20px] font-bold tracking-tight text-ink">{title}</h2>
        <p className="mt-1 text-[12.5px] text-muted">{sub}</p>
      </div>
      <a
        href={href}
        className="hidden shrink-0 items-center gap-1 text-[12px] font-bold text-brand-700 transition-colors hover:text-brand-800 sm:flex"
      >
        Lihat Semua
        <ChevronRight size={14} />
      </a>
    </div>
  );
}

export default function HomePage() {
  return (
    <div className="bg-page">
      <Header variant="overlay" />

      {/* hero */}
      <section className="relative overflow-hidden">
        <img
          src={HERO_IMG}
          alt="Pesona Pantai Menganti Kebumen dengan tebing karst hijau"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-[#04101F]/85 via-[#0A2E5C]/45 to-[#04101F]/90" />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(120%_85%_at_50%_0%,transparent_42%,rgba(4,16,31,0.6)_100%)]"
        />

        <div className="relative mx-auto max-w-[1240px] px-5 pb-16 pt-36 sm:pt-40 lg:px-6">
          <h1 className="text-center font-display text-[34px] font-extrabold tracking-tight text-white [text-shadow:0_2px_24px_rgba(4,16,31,0.55)] sm:text-[44px]">
            Jelajahi Wisata Kebumen
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-center text-[13px] leading-relaxed text-white/80 sm:text-[14px]">
            Eksplorasi keindahan Pantai Menganti, Goa Jatijajar, hingga bentang alam Geopark Kebumen — pesan tiket resmi instan bersama Lawet.
          </p>

          <div className="mt-9">
            <DiscoverCard />
          </div>
        </div>
      </section>

      {/* destinasi unggulan Kebumen + toolbar filter */}
      <DestinationsSection />

      {/* wisata yang ada di database */}
      <DatabaseDestinationsSection />

      {/* akomodasi pilihan */}
      <section className="mx-auto max-w-[1240px] px-5 pt-12 pb-16 lg:px-6">
        <SectionHead
          title="Akomodasi Pilihan di Kebumen"
          sub="Hotel, villa tebing, dan homestay terbaik untuk liburan yang nyaman di Kebumen"
          href="#properties"
        />
        <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ACCOMMODATIONS.map((a, i) => (
            <AccommodationCard key={a.id} a={a} index={i} />
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
