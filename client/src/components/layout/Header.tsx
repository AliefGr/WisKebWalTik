import { useEffect, useRef, useState } from "react";
import { Bell, CircleHelp, LogOut, Menu, User, X } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { NAV_LINKS } from "../../data/listings";
import Logo from "../ui/Logo";
import UserMenu from "./UserMenu";
import { useAuthStore } from "../../store/auth.store";
import { useMe } from "../../hooks/use-auth";

type Props = { variant?: "solid" | "overlay" };

function NotificationBell({ dark }: { dark: boolean }) {
  const [open, setOpen] = useState(false);
  const [read, setRead] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);

  const NOTIFS = [
    {
      id: 1,
      text: "Tiket Candi Prambanan Anda sudah terbit. Cek e-ticket di halaman Pesanan Saya.",
      time: "2 jam lalu",
    },
    {
      id: 2,
      text: "Harga Candi Borobudur turun Rp 25.000 dari harga terakhir yang Anda lihat.",
      time: "1 hari lalu",
    },
    {
      id: 3,
      text: "Selamat datang di Lawet! Mulai jelajahi atraksi dan tiket wisata Kebumen terverifikasi.",
      time: "3 hari lalu",
    },
  ];

  return (
    <div
      ref={ref}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Notifikasi"
        aria-expanded={open}
        className={`relative grid h-9 w-9 place-items-center rounded-full transition-colors cursor-pointer ${
          dark
            ? "text-white/85 hover:bg-white/10 hover:text-white"
            : "text-[#3E424C] hover:bg-page hover:text-brand-700"
        }`}
      >
        <Bell size={17} strokeWidth={1.9} />
        {!read && (
          <span className="absolute right-1 top-1 grid h-4 w-4 place-items-center rounded-full bg-accent-500 text-[9px] font-bold text-white">
            2
          </span>
        )}
      </button>

      {open && (
        <div className="animate-panel absolute right-0 top-[calc(100%+10px)] z-50 w-[300px] border border-line bg-white shadow-[0_16px_34px_-22px_rgba(15,23,42,0.5)]">
          <span
            aria-hidden="true"
            className="absolute -top-[7px] right-5 h-3.5 w-3.5 rotate-45 border-l border-t border-line bg-white"
          />
          <div className="flex items-center justify-between border-b border-line px-4 py-3">
            <p className="text-[12.5px] font-bold text-ink">Notifikasi</p>
            <button
              type="button"
              onClick={() => setRead(true)}
              className="text-[11px] font-semibold text-brand-700 hover:underline cursor-pointer"
            >
              Tandai dibaca
            </button>
          </div>
          <div className="max-h-[280px] overflow-y-auto">
            {NOTIFS.map((n) => (
              <div
                key={n.id}
                className="flex gap-2.5 border-b border-line px-4 py-3 transition-colors last:border-b-0 hover:bg-page"
              >
                <span
                  className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${
                    read ? "bg-neutral-300" : "bg-brand-600"
                  }`}
                />
                <div>
                  <p className="text-[12px] leading-relaxed text-ink">{n.text}</p>
                  <p className="mt-1 text-[10.5px] text-muted">{n.time}</p>
                </div>
              </div>
            ))}
          </div>
          <Link
            to="/account?section=alerts"
            onClick={() => setOpen(false)}
            className="block border-t border-line px-4 py-2.5 text-center text-[11.5px] font-bold text-brand-700 transition-colors hover:bg-page"
          >
            Kelola notifikasi
          </Link>
        </div>
      )}
    </div>
  );
}

export default function Header({ variant = "solid" }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const token = useAuthStore((state) => state.token);
  const logout = useAuthStore((state) => state.logout);
  const { data: user } = useMe();
  const navigate = useNavigate();

  const displayName = user?.name || user?.email?.split("@")[0] || "User";
  const initials =
    displayName
      .split(" ")
      .map((w: string) => w[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() || "U";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const dark = variant === "overlay" && !scrolled;

  return (
    <header
      className={
        variant === "overlay"
          ? scrolled
            ? "fixed inset-x-0 top-0 z-40 border-b border-line bg-white/95 shadow-[0_8px_24px_-16px_rgba(29,29,38,0.35)] backdrop-blur"
            : "absolute inset-x-0 top-0 z-40"
          : `sticky top-0 z-40 border-b bg-white/95 backdrop-blur transition-shadow duration-300 ${
              scrolled
                ? "border-line shadow-[0_8px_24px_-16px_rgba(29,29,38,0.35)]"
                : "border-transparent"
            }`
      }
    >
      <div className={dark ? "bg-gradient-to-b from-[#051E3D]/80 via-[#051E3D]/35 to-transparent" : ""}>
        {/* main row */}
        <div className={`mx-auto flex max-w-[1240px] items-center px-5 lg:px-6 ${dark ? "h-16" : "h-14"}`}>
          <Logo dark={dark} className={dark ? "text-[20px]" : ""} />

          {!dark && (
            <>
              <span className="mx-7 hidden h-6 w-px bg-line lg:block" aria-hidden="true" />
              <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
                {NAV_LINKS.map((link, i) => (
                  <a
                    key={`${link}-${i}`}
                    href="#properties"
                    className="group relative py-1 text-[14px] font-medium text-[#5A5F6B] transition-colors hover:text-brand-700"
                  >
                    {link}
                    <span className="absolute -bottom-0.5 left-0 h-[2px] w-full origin-left scale-x-0 rounded-full bg-brand-600 transition-transform duration-300 group-hover:scale-x-100" />
                  </a>
                ))}
              </nav>
            </>
          )}

          <div className="ml-auto flex items-center gap-1.5">
            <a
              href="#properties"
              className={`hidden items-center gap-1.5 rounded-full px-3 py-2 text-[13.5px] font-medium transition-colors sm:flex ${
                dark ? "text-white/85 hover:bg-white/10 hover:text-white" : "text-[#3E424C] hover:bg-page hover:text-brand-700"
              }`}
            >
              <CircleHelp size={15} strokeWidth={2} />
              Help
            </a>

            {token ? (
              <>
                <NotificationBell dark={dark} />
                <UserMenu dark={dark} />
              </>
            ) : (
              <Link
                to="/login"
                className={`hidden items-center gap-1.5 rounded-full px-4 py-2 text-[13px] font-semibold transition-all duration-300 sm:flex ${
                  dark
                    ? "border border-white/40 text-white hover:bg-white/10"
                    : "text-[#3E424C] hover:bg-page hover:text-brand-700"
                }`}
              >
                <User size={dark ? 14 : 15} strokeWidth={2} />
                Sign in
              </Link>
            )}

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-label="Open menu"
              className={`ml-1 grid h-9 w-9 place-items-center rounded-full transition-colors lg:hidden ${
                dark ? "text-white hover:bg-white/10" : "text-ink hover:bg-page"
              }`}
            >
              {menuOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>

        {/* second row — only while the overlay header sits on the hero */}
        {dark && (
          <nav aria-label="Primary overlay" className="border-t border-white/10">
            <div className="no-scrollbar mx-auto flex h-12 max-w-[1240px] items-center gap-7 overflow-x-auto px-5 lg:px-6">
              {NAV_LINKS.map((link, i) => (
                <a
                  key={`${link}-${i}`}
                  href="#properties"
                  className="group relative whitespace-nowrap py-1 text-[13.5px] font-medium text-white/85 transition-colors hover:text-white"
                >
                  {link}
                  <span className="absolute -bottom-0.5 left-0 h-[2px] w-full origin-left scale-x-0 rounded-full bg-brand-300 transition-transform duration-300 group-hover:scale-x-100" />
                </a>
              ))}
            </div>
          </nav>
        )}
      </div>

      {menuOpen && (
        <div
          className={`animate-panel px-5 pb-5 pt-3 lg:hidden ${
            dark ? "border-t border-white/10 bg-[#082F5E]/97 backdrop-blur-md" : "border-t border-line bg-white"
          }`}
        >
          <nav aria-label="Mobile" className="grid gap-1">
            {NAV_LINKS.map((link, i) => (
              <a
                key={`${link}-m-${i}`}
                href="#properties"
                onClick={() => setMenuOpen(false)}
                className={`rounded-lg px-2 py-2 text-[15px] font-medium transition-colors ${
                  dark ? "text-white/85 hover:bg-white/10 hover:text-white" : "text-[#3E424C] hover:bg-page hover:text-brand-700"
                }`}
              >
                {link}
              </a>
            ))}
          </nav>
          <div className={`mt-3 flex items-center gap-3 border-t pt-4 ${dark ? "border-white/10" : "border-line"}`}>
            <a
              href="#properties"
              className={`flex items-center gap-1.5 text-[13.5px] font-medium ${dark ? "text-white/85" : "text-[#3E424C]"}`}
            >
              <CircleHelp size={15} /> Help
            </a>
            {token ? (
              <>
                <Link
                  to="/account"
                  onClick={() => setMenuOpen(false)}
                  className={`flex items-center gap-2 text-[13.5px] font-semibold ${dark ? "text-white" : "text-ink"}`}
                >
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-gradient-to-br from-brand-400 to-brand-700 text-[10px] font-extrabold text-white">
                    {initials}
                  </span>
                  {displayName}
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    logout();
                    navigate("/");
                  }}
                  className="ml-auto flex items-center gap-1.5 text-[13.5px] font-semibold text-accent-500 cursor-pointer"
                >
                  <LogOut size={15} /> Keluar
                </button>
              </>
            ) : (
              <Link
                to="/login"
                onClick={() => setMenuOpen(false)}
                className={`ml-auto flex items-center gap-1.5 text-[13.5px] font-medium ${dark ? "text-white/85" : "text-[#3E424C]"}`}
              >
                <User size={15} /> Sign in
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
