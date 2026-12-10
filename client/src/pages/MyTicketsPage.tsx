import { Link } from "react-router-dom";
import { QRCodeSVG } from "qrcode.react";
import { Printer, ShieldCheck, Ticket } from "lucide-react";
import { useMyTickets } from "../hooks/useTicketing";
import Header from "../components/layout/Header";

// Tiket saya: Tampilan E-Ticket bergaya Boarding Pass profesional dengan QR Code
export default function MyTicketsPage() {
    const { data: tickets = [], isLoading, isError, error } = useMyTickets();

    return (
        <div className="min-h-screen bg-page pb-20">
            <Header variant="solid" />

            <main className="mx-auto max-w-[800px] px-5 pt-8 lg:px-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                        <h1 className="font-display text-[26px] font-extrabold tracking-tight text-ink">
                            E-Tiket Saya
                        </h1>
                        <p className="mt-1 text-[13.5px] text-muted">
                            Tunjukkan QR code tiket ini di loket atau pintu masuk kawasan wisata.
                        </p>
                    </div>

                    {tickets.length > 0 && (
                        <button
                            type="button"
                            onClick={() => window.print()}
                            className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-[13px] font-semibold text-ink shadow-sm hover:bg-page transition-colors self-start sm:self-auto"
                        >
                            <Printer size={15} />
                            Cetak Tiket
                        </button>
                    )}
                </div>

                {isLoading && (
                    <div className="mt-8 space-y-6">
                        {Array.from({ length: 2 }).map((_, i) => (
                            <div key={i} className="h-64 rounded-[20px] bg-white border border-line animate-pulse" />
                        ))}
                    </div>
                )}

                {isError && (
                    <div className="mt-8 rounded-[16px] border border-red-200 bg-red-50 p-6 text-center">
                        <p className="text-[14px] text-red-600 font-medium">{error.message}</p>
                        <Link to="/login" className="mt-3 inline-block font-bold text-brand-700 hover:underline">
                            Login Ulang
                        </Link>
                    </div>
                )}

                {!isLoading && !isError && tickets.length === 0 && (
                    <div className="mt-12 rounded-[20px] border border-line bg-white px-6 py-16 text-center shadow-sm">
                        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-brand-50 text-brand-700">
                            <Ticket size={32} />
                        </span>
                        <h3 className="mt-4 font-display text-[18px] font-bold text-ink">
                            Belum Ada Tiket Aktif
                        </h3>
                        <p className="mx-auto mt-1 max-w-sm text-[13px] text-muted">
                            Tiket otomatis terbit setelah pembayaran pesanan Anda berhasil.
                        </p>
                        <div className="mt-6 flex flex-wrap justify-center gap-3">
                            <Link
                                to="/destinations"
                                className="rounded-full bg-brand-700 px-6 py-2.5 text-[13px] font-bold text-white shadow-md hover:bg-brand-800 transition-all"
                            >
                                Pesan Tiket Wisata
                            </Link>
                            <Link
                                to="/bookings"
                                className="rounded-full border border-line px-5 py-2.5 text-[13px] font-semibold text-ink hover:bg-page transition-colors"
                            >
                                Cek Pesanan Saya
                            </Link>
                        </div>
                    </div>
                )}

                {!isLoading && !isError && tickets.length > 0 && (
                    <div className="mt-8 space-y-6">
                        {tickets.map((t) => {
                            const isActive = t.status === "ACTIVE";
                            const isUsed = t.status === "USED";

                            return (
                                <div
                                    key={t.id}
                                    className="overflow-hidden rounded-[20px] border border-line bg-white shadow-md transition-all hover:shadow-lg"
                                >
                                    {/* Ticket Header Banner */}
                                    <div className="flex flex-wrap items-center justify-between gap-3 bg-gradient-to-r from-brand-700 to-brand-500 px-6 py-4 text-white">
                                        <div className="flex items-center gap-2.5">
                                            <div className="grid h-8 w-8 place-items-center rounded-lg bg-white/20 backdrop-blur-sm">
                                                <Ticket size={18} />
                                            </div>
                                            <div>
                                                <p className="font-display text-[14.5px] font-bold">
                                                    Tiket Masuk Resmi
                                                </p>
                                                <p className="text-[11px] text-white/80 font-mono">
                                                    No. {t.ticketNumber}
                                                </p>
                                            </div>
                                        </div>

                                        <span
                                            className={`rounded-full px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider backdrop-blur-sm ${
                                                isActive
                                                    ? "bg-emerald-500/90 text-white"
                                                    : isUsed
                                                        ? "bg-white/30 text-white"
                                                        : "bg-red-500/90 text-white"
                                            }`}
                                        >
                                            {isActive ? "Aktif / Siap Pakai" : isUsed ? "Sudah Digunakan" : t.status}
                                        </span>
                                    </div>

                                    {/* Ticket Content: Pass layout */}
                                    <div className="grid gap-6 p-6 md:grid-cols-[1fr_160px] items-center">
                                        {/* Data Pengunjung & Detail */}
                                        <div className="space-y-4">
                                            <div>
                                                <span className="text-[11px] font-bold uppercase tracking-wider text-muted">
                                                    Nama Pengunjung
                                                </span>
                                                <h3 className="font-display text-[18px] font-extrabold text-ink mt-0.5">
                                                    {t.visitorName}
                                                </h3>
                                            </div>

                                            <div className="grid grid-cols-2 gap-4 border-t border-line pt-3 text-[12.5px]">
                                                <div>
                                                    <span className="text-muted block text-[11px]">Kategori Tiket</span>
                                                    <span className="font-bold text-ink">
                                                        {t.category === "ENTRY_FOREIGN"
                                                            ? "Wisatawan Asing"
                                                            : t.category === "ENTRY_CHILD"
                                                                ? "Anak"
                                                                : t.category === "ENTRY_ADULT"
                                                                    ? "Dewasa"
                                                                    : t.category === "ENTRY_FREE"
                                                                        ? "Masuk Gratis"
                                                                        : (t.ticketName ?? t.category ?? "Tiket Masuk")}
                                                    </span>
                                                </div>

                                                <div>
                                                    <span className="text-muted block text-[11px]">Tanggal Kunjungan</span>
                                                    <span className="font-bold text-brand-700">
                                                        {new Date(t.booking.visitDate).toLocaleDateString("id-ID", {
                                                            weekday: "short",
                                                            day: "numeric",
                                                            month: "short",
                                                            year: "numeric",
                                                        })}
                                                    </span>
                                                </div>

                                                <div>
                                                    <span className="text-muted block text-[11px]">Kode Booking</span>
                                                    <span className="font-mono font-semibold text-ink">
                                                        {t.booking.bookingCode}
                                                    </span>
                                                </div>

                                                <div>
                                                    <span className="text-muted block text-[11px]">Tarif Tiket</span>
                                                    <span className="font-bold text-ink">
                                                        {t.pricePaid === 0 ? "Gratis" : `Rp${(t.pricePaid ?? 0).toLocaleString("id-ID")}`}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>

                                        {/* QR Code Section */}
                                        <div className="flex flex-col items-center justify-center border-t md:border-t-0 md:border-l border-dashed border-line pt-4 md:pt-0 md:pl-6 text-center">
                                            <div className="rounded-[14px] border-2 border-brand-100 bg-white p-2.5 shadow-sm">
                                                <QRCodeSVG value={t.qrCode} size={120} level="M" />
                                            </div>
                                            <p className="mt-2 font-mono text-[11px] font-bold text-ink">
                                                {t.ticketNumber}
                                            </p>
                                            <span className="mt-0.5 text-[10px] text-muted">Scan di Pintu Masuk</span>
                                        </div>
                                    </div>

                                    {/* Ticket Footer */}
                                    <div className="border-t border-line bg-page/40 px-6 py-3 text-[11.5px] text-muted flex items-center justify-between">
                                        <span className="flex items-center gap-1.5">
                                            <ShieldCheck size={14} className="text-brand-700" />
                                            Tangkapan layar QR code berlaku di gerbang masuk.
                                        </span>
                                        <Link
                                            to={t.booking.id ? `/bookings/${t.booking.id}` : "/bookings"}
                                            className="font-semibold text-brand-700 hover:underline"
                                        >
                                            Lihat Pesanan
                                        </Link>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </main>
        </div>
    );
}
