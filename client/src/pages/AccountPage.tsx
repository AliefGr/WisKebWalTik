import { useState } from "react";
import {
  Award,
  Bell,
  Check,
  ChevronRight,
  Coins,
  CreditCard,
  LogOut,
  Plus,
  Shield,
  Tag,
  Ticket,
  UserPen,
} from "lucide-react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import Toggle from "../components/ui/Toggle";
import { useAuthStore } from "../store/auth.store";
import { useMe } from "../hooks/use-auth";
import { useMyBookings } from "../hooks/useBookings";

const SECTIONS = [
  { id: "profile", label: "Profil & Data Diri", icon: UserPen },
  { id: "booking", label: "My Booking", icon: Ticket },
  { id: "payments", label: "Pembayaran", icon: CreditCard },
  { id: "points", label: "Poin Landify", icon: Coins },
  { id: "alerts", label: "Price Alerts", icon: Bell },
  { id: "promo", label: "Promo", icon: Tag },
  { id: "security", label: "Keamanan Akun", icon: Shield },
];

const cardCls = "rounded-[12px] border border-line bg-white p-5 shadow-sm";
const inputCls =
  "w-full rounded-[8px] border border-line bg-white px-3.5 py-2.5 text-[13px] text-ink outline-none transition placeholder:text-[#A6ABB5] focus:border-brand-600 focus:ring-1 focus:ring-brand-200";

function initialsOf(name: string) {
  return (
    name
      .split(" ")
      .map((w) => w[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() || "U"
  );
}

export default function AccountPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const section = searchParams.get("section") || "profile";
  const navigate = useNavigate();
  const logout = useAuthStore((s) => s.logout);
  const { data: user, isLoading } = useMe();
  const { data: bookings = [] } = useMyBookings();

  // Profile form
  const [name, setName] = useState(user?.name ?? "");
  const [phone, setPhone] = useState(user?.phone ?? "");
  const [saved, setSaved] = useState(false);
  const [emails, setEmails] = useState<string[]>([user?.email ?? "pengguna@example.com"]);
  const [newEmail, setNewEmail] = useState("");
  const [promoEmail, setPromoEmail] = useState(true);
  const [waUpdates, setWaUpdates] = useState(true);

  // Security
  const [verifyOn, setVerifyOn] = useState(true);
  const [curPass, setCurPass] = useState("");
  const [newPass, setNewPass] = useState("");
  const [confPass, setConfPass] = useState("");
  const [passMsg, setPassMsg] = useState<{ ok: boolean; text: string } | null>(null);

  // Alerts
  const [alerts, setAlerts] = useState([
    { id: 1, label: "Candi Prambanan", cond: "Beri tahu saat harga < Rp 48.000", on: true },
    { id: 2, label: "Candi Borobudur", cond: "Beri tahu saat harga < Rp 350.000", on: false },
  ]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-page flex flex-col">
        <Header />
        <div className="mx-auto max-w-[1120px] px-5 py-20 flex-1 w-full text-center text-muted">
          Memuat data akun...
        </div>
        <Footer />
      </div>
    );
  }

  const displayName = user?.name || name || user?.email?.split("@")[0] || "User";

  const saveProfile = () => {
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2500);
  };

  const changePass = () => {
    if (newPass.length < 6) {
      setPassMsg({ ok: false, text: "Kata sandi baru minimal 6 karakter." });
      return;
    }
    if (newPass !== confPass) {
      setPassMsg({ ok: false, text: "Konfirmasi kata sandi belum sesuai." });
      return;
    }
    setPassMsg({ ok: true, text: "Kata sandi berhasil diperbarui." });
    setCurPass("");
    setNewPass("");
    setConfPass("");
  };

  return (
    <div className="min-h-screen bg-page flex flex-col">
      <Header />

      <main className="mx-auto max-w-[1120px] px-5 pb-16 pt-8 lg:px-6 flex-1 w-full">
        <div className="grid gap-8 lg:grid-cols-[300px_1fr]">
          {/* mobile section chips */}
          <div className="no-scrollbar -order-1 flex gap-2 overflow-x-auto lg:hidden">
            {SECTIONS.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setSearchParams({ section: s.id })}
                className={`flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-[12px] font-semibold transition-colors cursor-pointer ${
                  section === s.id
                    ? "bg-brand-600 text-white"
                    : "border border-line bg-white text-[#3E424C]"
                }`}
              >
                <s.icon size={13} />
                {s.label}
              </button>
            ))}
          </div>

          {/* sidebar */}
          <aside className="h-fit lg:sticky lg:top-20">
            <div className="rounded-[14px] border border-line bg-white shadow-sm overflow-hidden">
              <div className="flex items-center gap-3 border-b border-line p-5">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-brand-100 text-[14px] font-extrabold text-brand-700">
                  {initialsOf(displayName)}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-[14px] font-bold text-ink">{displayName}</p>
                  <p className="truncate text-[11.5px] text-muted">{user?.email}</p>
                </div>
              </div>

              <div className="border-b border-line p-4">
                <button
                  type="button"
                  onClick={() => setSearchParams({ section: "points" })}
                  className="flex w-full items-center justify-between rounded-[8px] bg-brand-600 px-3.5 py-2.5 text-[12px] font-bold text-white transition-colors hover:bg-brand-700 cursor-pointer"
                >
                  <span className="flex items-center gap-1.5">
                    <Award size={13} />
                    Member Explorer
                  </span>
                  <ChevronRight size={13} />
                </button>
              </div>

              {/* desktop menu */}
              <nav aria-label="Menu akun">
                {SECTIONS.map((s, i) => {
                  const active = section === s.id;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setSearchParams({ section: s.id })}
                      className={`flex w-full items-center gap-3 px-5 py-3 text-[13px] font-medium transition-colors text-left cursor-pointer ${
                        i > 0 ? "border-t border-line" : ""
                      } ${active ? "bg-brand-50 font-bold text-brand-700" : "text-[#3E424C] hover:bg-page"}`}
                    >
                      <s.icon
                        size={16}
                        strokeWidth={1.8}
                        className={active ? "text-brand-700" : "text-brand-600"}
                      />
                      {s.label}
                    </button>
                  );
                })}
                <button
                  type="button"
                  onClick={() => {
                    logout();
                    navigate("/");
                  }}
                  className="flex w-full items-center gap-3 border-t border-line px-5 py-3 text-left text-[13px] font-semibold text-accent-500 transition-colors hover:bg-accent-50 cursor-pointer"
                >
                  <LogOut size={16} strokeWidth={1.8} />
                  Keluar
                </button>
              </nav>
            </div>
          </aside>

          {/* content */}
          <div className="min-w-0">
            <h1 className="font-display text-[22px] font-bold tracking-tight text-ink">
              Pengaturan Akun
            </h1>
            <p className="mt-1 text-[12.5px] text-muted">
              Kelola profil, pemesanan, pembayaran, dan keamanan akun Anda.
            </p>

            {/* Profile Tab */}
            {section === "profile" && (
              <div className="mt-6 space-y-5 animate-panel">
                <div className={cardCls}>
                  <h2 className="border-b border-line pb-3 text-[14px] font-bold text-ink">
                    Data Pribadi
                  </h2>

                  <label className="mt-4 block">
                    <span className="mb-1.5 block text-[11px] font-semibold text-ink">
                      Nama Lengkap
                    </span>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={displayName}
                      className={inputCls}
                    />
                    <span className="mt-1 block text-[10.5px] text-muted">
                      Nama lengkap Anda juga akan tampil di pesanan dan e-ticket resmi.
                    </span>
                  </label>

                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    <label className="block">
                      <span className="mb-1.5 block text-[11px] font-semibold text-ink">
                        Nomor Handphone / WhatsApp
                      </span>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+62 812-xxxx-xxxx"
                        className={inputCls}
                      />
                    </label>

                    <label className="block">
                      <span className="mb-1.5 block text-[11px] font-semibold text-ink">
                        Jenis Kelamin
                      </span>
                      <select className={inputCls} defaultValue="">
                        <option value="" disabled>Pilih jenis kelamin</option>
                        <option>Laki-laki</option>
                        <option>Perempuan</option>
                      </select>
                    </label>
                  </div>

                  <div className="mt-5 flex items-center justify-end gap-2.5">
                    {saved && (
                      <span className="mr-auto flex items-center gap-1.5 text-[11.5px] font-semibold text-teal animate-panel">
                        <Check size={13} /> Profil tersimpan
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setName(user?.name ?? "");
                        setPhone(user?.phone ?? "");
                      }}
                      className="rounded-full bg-neutral-100 px-5 py-2.5 text-[12.5px] font-bold text-[#3E424C] hover:bg-neutral-200"
                    >
                      Batal
                    </button>
                    <button
                      type="button"
                      onClick={saveProfile}
                      className="rounded-full bg-brand-700 px-6 py-2.5 text-[12.5px] font-bold text-white hover:bg-brand-800"
                    >
                      Simpan
                    </button>
                  </div>
                </div>

                <div className={cardCls}>
                  <h2 className="border-b border-line pb-3 text-[14px] font-bold text-ink">
                    Email Kontak & E-Ticket
                  </h2>
                  <p className="mt-3 text-[11.5px] text-muted">
                    Email ini digunakan untuk pengiriman konfirmasi booking dan file e-ticket ber-QR code.
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {emails.map((e) => (
                      <span
                        key={e}
                        className="rounded-full bg-brand-50 px-3.5 py-1.5 text-[11.5px] font-semibold text-brand-800 border border-brand-200"
                      >
                        {e}
                      </span>
                    ))}
                  </div>
                  <div className="mt-3 flex gap-2">
                    <input
                      type="email"
                      value={newEmail}
                      onChange={(e) => setNewEmail(e.target.value)}
                      placeholder="tambah@email.com"
                      className={inputCls}
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newEmail)) {
                          setEmails((l) => [...l, newEmail]);
                          setNewEmail("");
                        }
                      }}
                      className="flex shrink-0 items-center gap-1.5 rounded-[8px] border border-line bg-white px-4 text-[12px] font-bold text-ink transition-colors hover:border-brand-400 hover:text-brand-700"
                    >
                      <Plus size={13} /> Tambah
                    </button>
                  </div>
                </div>

                <div className={cardCls}>
                  <h2 className="border-b border-line pb-3 text-[14px] font-bold text-ink">
                    Preferensi Notifikasi
                  </h2>
                  <div className="mt-2 divide-y divide-line">
                    <div className="flex items-center justify-between gap-4 py-3.5">
                      <p className="text-[12.5px] font-medium text-ink">
                        Promo &amp; penawaran diskon via email
                      </p>
                      <Toggle checked={promoEmail} onChange={setPromoEmail} />
                    </div>
                    <div className="flex items-center justify-between gap-4 py-3.5">
                      <p className="text-[12.5px] font-medium text-ink">
                        Update status tiket & pembayaran via WhatsApp
                      </p>
                      <Toggle checked={waUpdates} onChange={setWaUpdates} />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* My Booking Tab */}
            {section === "booking" && (
              <div className="mt-6 space-y-4 animate-panel">
                <div className="flex items-center justify-between">
                  <h2 className="text-[15px] font-bold text-ink">Pesanan Saya</h2>
                  <div className="flex gap-2">
                    <Link
                      to="/bookings"
                      className="text-[12px] font-bold text-brand-700 hover:underline"
                    >
                      Katalog Pesanan
                    </Link>
                    <span>·</span>
                    <Link
                      to="/my-tickets"
                      className="text-[12px] font-bold text-brand-700 hover:underline"
                    >
                      Tiket Aktif
                    </Link>
                  </div>
                </div>

                {bookings.length > 0 ? (
                  <div className="grid gap-3">
                    {bookings.map((b: any) => (
                      <div
                        key={b.id}
                        className="rounded-[12px] border border-line bg-white p-5 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      >
                        <div>
                          <span className="text-[10px] font-bold uppercase tracking-wider text-muted">
                            Order #{b.orderNumber || b.id.slice(0, 8)}
                          </span>
                          <h3 className="text-[15px] font-bold text-ink mt-0.5">
                            {b.destination?.name || "Tiket Wisata"}
                          </h3>
                          <p className="text-[12px] text-muted mt-1">
                            Tanggal Kunjungan:{" "}
                            <strong>{b.visitDate ? new Date(b.visitDate).toLocaleDateString("id-ID") : "-"}</strong>
                          </p>
                        </div>
                        <div className="flex items-center gap-3">
                          <span
                            className={`rounded-full px-3 py-1 text-[11px] font-bold ${
                              b.status === "PAID"
                                ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                                : "bg-amber-50 text-amber-700 border border-amber-200"
                            }`}
                          >
                            {b.status}
                          </span>
                          <Link
                            to={`/bookings/${b.id}`}
                            className="rounded-full bg-brand-700 px-4 py-2 text-[12px] font-bold text-white hover:bg-brand-800"
                          >
                            Detail
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="rounded-[14px] border border-dashed border-line bg-white p-10 text-center">
                    <Ticket size={32} className="mx-auto text-brand-400 mb-2" />
                    <p className="font-bold text-ink text-[14px]">Belum Ada Pesanan</p>
                    <p className="text-[12.5px] text-muted mt-1">
                      Anda belum memiliki riwayat pemesanan tiket wisata.
                    </p>
                    <Link
                      to="/destinations"
                      className="mt-4 inline-block rounded-full bg-brand-700 px-6 py-2.5 text-[12.5px] font-bold text-white hover:bg-brand-800"
                    >
                      Jelajahi Destinasi
                    </Link>
                  </div>
                )}
              </div>
            )}

            {/* Payments Tab */}
            {section === "payments" && (
              <div className="mt-6 space-y-5 animate-panel">
                <div className={cardCls}>
                  <h2 className="border-b border-line pb-3 text-[14px] font-bold text-ink">
                    Metode Pembayaran Tersimpan
                  </h2>
                  <p className="mt-3 text-[12px] text-muted">
                    Semua pembayaran diproses secara aman menggunakan enkripsi berstandar perbankan.
                  </p>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-[10px] border border-brand-200 bg-brand-50/50 p-4">
                      <p className="text-[11px] font-bold text-brand-700 uppercase">Virtual Account</p>
                      <p className="mt-1 font-bold text-ink text-[13.5px]">BCA / Mandiri / BNI / BRI</p>
                      <p className="mt-1 text-[11px] text-muted">Verifikasi otomatis 24/7</p>
                    </div>
                    <div className="rounded-[10px] border border-line bg-page p-4">
                      <p className="text-[11px] font-bold text-muted uppercase">QRIS / E-Wallet</p>
                      <p className="mt-1 font-bold text-ink text-[13.5px]">GoPay, OVO, Dana, ShopeePay</p>
                      <p className="mt-1 text-[11px] text-muted">Scan langsung dari handphone</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Points Tab */}
            {section === "points" && (
              <div className="mt-6 space-y-5 animate-panel">
                <div className="rounded-[14px] bg-gradient-to-r from-brand-700 via-brand-600 to-brand-500 p-6 text-white shadow-md">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[12px] text-white/80">Saldo Poin Landify</p>
                      <p className="font-display text-[32px] font-extrabold mt-1">2.450 Pts</p>
                    </div>
                    <div className="grid h-14 w-14 place-items-center rounded-2xl bg-white/10 backdrop-blur">
                      <Coins size={28} className="text-amber-300" />
                    </div>
                  </div>
                  <p className="mt-4 text-[12px] text-white/90">
                    Setara dengan diskon senilai <strong>Rp 24.500</strong> pada pembelian berikutnya.
                  </p>
                </div>
              </div>
            )}

            {/* Alerts Tab */}
            {section === "alerts" && (
              <div className="mt-6 space-y-4 animate-panel">
                <div className={cardCls}>
                  <h2 className="border-b border-line pb-3 text-[14px] font-bold text-ink">
                    Pengingat &amp; Notifikasi Harga
                  </h2>
                  <div className="mt-3 divide-y divide-line">
                    {alerts.map((al) => (
                      <div key={al.id} className="flex items-center justify-between py-3.5">
                        <div>
                          <p className="text-[13px] font-bold text-ink">{al.label}</p>
                          <p className="text-[11.5px] text-muted">{al.cond}</p>
                        </div>
                        <Toggle
                          checked={al.on}
                          onChange={(val) =>
                            setAlerts((l) =>
                              l.map((item) => (item.id === al.id ? { ...item, on: val } : item))
                            )
                          }
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Promo Tab */}
            {section === "promo" && (
              <div className="mt-6 space-y-4 animate-panel">
                <div className={cardCls}>
                  <h2 className="border-b border-line pb-3 text-[14px] font-bold text-ink">
                    Kupon &amp; Voucher Saya
                  </h2>
                  <div className="mt-4 rounded-[10px] border border-dashed border-brand-400 bg-brand-50/60 p-4">
                    <span className="rounded-full bg-brand-600 px-2.5 py-0.5 text-[10px] font-bold text-white">
                      DISKON 10%
                    </span>
                    <h3 className="mt-2 font-display text-[15px] font-bold text-ink">LANDIFY10</h3>
                    <p className="mt-1 text-[12px] text-muted">
                      Potongan langsung 10% untuk tiket masuk destinasi di seluruh Indonesia.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Security Tab */}
            {section === "security" && (
              <div className="mt-6 space-y-5 animate-panel">
                <div className={cardCls}>
                  <h2 className="border-b border-line pb-3 text-[14px] font-bold text-ink">
                    Ubah Kata Sandi
                  </h2>

                  <div className="mt-4 space-y-3.5 max-w-md">
                    <label className="block">
                      <span className="mb-1 block text-[11px] font-semibold text-ink">
                        Kata Sandi Saat Ini
                      </span>
                      <input
                        type="password"
                        value={curPass}
                        onChange={(e) => setCurPass(e.target.value)}
                        placeholder="••••••••"
                        className={inputCls}
                      />
                    </label>

                    <label className="block">
                      <span className="mb-1 block text-[11px] font-semibold text-ink">
                        Kata Sandi Baru
                      </span>
                      <input
                        type="password"
                        value={newPass}
                        onChange={(e) => setNewPass(e.target.value)}
                        placeholder="Minimal 6 karakter"
                        className={inputCls}
                      />
                    </label>

                    <label className="block">
                      <span className="mb-1 block text-[11px] font-semibold text-ink">
                        Konfirmasi Kata Sandi Baru
                      </span>
                      <input
                        type="password"
                        value={confPass}
                        onChange={(e) => setConfPass(e.target.value)}
                        placeholder="Ulangi kata sandi baru"
                        className={inputCls}
                      />
                    </label>

                    {passMsg && (
                      <p
                        className={`text-[12px] font-semibold ${
                          passMsg.ok ? "text-teal" : "text-red-500"
                        }`}
                      >
                        {passMsg.text}
                      </p>
                    )}

                    <button
                      type="button"
                      onClick={changePass}
                      className="mt-2 rounded-full bg-brand-700 px-6 py-2.5 text-[12.5px] font-bold text-white hover:bg-brand-800"
                    >
                      Perbarui Kata Sandi
                    </button>
                  </div>
                </div>

                <div className={cardCls}>
                  <h2 className="border-b border-line pb-3 text-[14px] font-bold text-ink">
                    Autentikasi Dua Langkah (2FA)
                  </h2>
                  <div className="mt-3 divide-y divide-line">
                    <div className="flex items-center justify-between py-3.5">
                      <div>
                        <p className="text-[12.5px] font-semibold text-ink">Verifikasi OTP via Email</p>
                        <p className="text-[11px] text-muted">
                          Kirim kode OTP saat login dari perangkat baru.
                        </p>
                      </div>
                      <Toggle checked={verifyOn} onChange={setVerifyOn} />
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
