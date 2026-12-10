import { Globe, Mail, MessageCircle } from "lucide-react";
import { NAV_LINKS } from "../../data/listings";
import Logo from "../ui/Logo";

export default function Footer() {
  return (
    <footer className="bg-[#051E3D] text-white/70">
      <div className="mx-auto flex max-w-[1240px] flex-col items-center gap-6 px-5 py-10 md:flex-row md:justify-between lg:px-6">
        <Logo dark className="text-white" />

        <nav aria-label="Footer" className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          {NAV_LINKS.map((link, i) => (
            <a
              key={`${link}-f-${i}`}
              href="#properties"
              className="text-[13px] font-medium transition-colors hover:text-white"
            >
              {link}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          {[
            { icon: MessageCircle, label: "Komunitas Lawet Kebumen" },
            { icon: Globe, label: "Wisata Kebumen" },
            { icon: Mail, label: "Kontak Lawet" },
          ].map(({ icon: Icon, label }) => (
            <a
              key={label}
              href="#properties"
              aria-label={label}
              className="grid h-9 w-9 place-items-center rounded-full border border-white/15 text-white/70 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-300 hover:text-white"
            >
              <Icon size={15} />
            </a>
          ))}
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-[1240px] px-5 py-4 text-center text-[12px] text-white/45 md:text-left lg:px-6">
          © 2026 Lawet Kebumen. Portal Resmi Wisata & Tiket Online Kebumen.
        </p>
      </div>
    </footer>
  );
}
