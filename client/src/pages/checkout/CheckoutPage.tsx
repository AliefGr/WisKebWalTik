import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, CalendarDays, ChevronRight, Info, X } from "lucide-react";
import { useTicketsByDestinations, useDestinationById } from "../../hooks/useDestinations";
import { useCreateBooking } from "../../hooks/useBookings";
import { useMe } from "../../hooks/use-auth";
import { useCartStore } from "../../store/cart.store";
import { formatIDR, dayInfo } from "../../lib/format";
import { coverImage } from "../../types/destination";
import StepBar from "../../components/tickets/StepBar";
import BookingSummaryCard from "../../components/tickets/BookingSummaryCard";

type ContactForm = {
    fullName: string;
    email: string;
    phone: string;
    country: string;
    address: string;
};

const DAY_NAMES = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];

const COUNTRY_OPTIONS = [
    { code: "ID", label: "Indonesia" },
    { code: "SG", label: "Singapura" },
    { code: "MY", label: "Malaysia" },
    { code: "TH", label: "Thailand" },
    { code: "VN", label: "Vietnam" },
    { code: "PH", label: "Filipina" },
    { code: "AU", label: "Australia" },
    { code: "US", label: "Amerika Serikat" },
    { code: "GB", label: "Inggris" },
    { code: "JP", label: "Jepang" },
    { code: "KR", label: "Korea Selatan" },
    { code: "CN", label: "Tiongkok" },
    { code: "IN", label: "India" },
    { code: "DE", label: "Jerman" },
    { code: "FR", label: "Prancis" },
    { code: "NL", label: "Belanda" },
    { code: "AE", label: "Uni Emirat Arab" },
    { code: "SA", label: "Arab Saudi" },
];

export default function CheckoutPage() {
    const navigate = useNavigate();
    const destinationId = useCartStore((s) => s.destinationId);
    const cartItems = useCartStore((s) => s.items);
    // Tanggal dipilih di halaman detail destinasi, lalu dibawa lewat cart store.
    const visitDate = useCartStore((s) => s.visitDate);
    const clearCart = useCartStore((s) => s.clearCart);

    const today = new Date();
    const visitDateLabel = visitDate
        ? dayInfo(new Date(`${visitDate}T00:00:00`)).full
        : "Belum dipilih";

    // State kontak & pengunjung
    const [contact, setContact] = useState<ContactForm>({
        fullName: "",
        email: "",
        phone: "",
        country: "ID",
        address: "",
    });
    const [prefilled, setPrefilled] = useState(false);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [showConfirmModal, setShowConfirmModal] = useState(false);

    // Data hooks
    const { data: destination, isLoading: loadingDest } = useDestinationById(destinationId ?? "");
    const { data: tickets = [], isLoading: loadingTickets, isError, error } = useTicketsByDestinations(destinationId ?? "");
    const { data: me } = useMe();
    const createBooking = useCreateBooking();

    // Checkout tidak boleh jalan tanpa tanggal dari halaman detail.
    useEffect(() => {
        if (destinationId && cartItems.length > 0 && !visitDate) {
            navigate(`/destinations/${destinationId}`, { replace: true });
        }
    }, [destinationId, cartItems.length, visitDate, navigate]);

    // Prefill kontak dari profil user login
    useEffect(() => {
        if (prefilled || !me) return;
        setContact((prev) => ({
            ...prev,
            fullName: prev.fullName || (me as { name?: string }).name || "",
            email: prev.email || (me as { email?: string }).email || "",
            phone: prev.phone || (me as { phone?: string }).phone || "",
        }));
        setPrefilled(true);
    }, [me, prefilled]);

    // Sinkronisasi baris tiket dari cart + master ticket API
    const lines = useMemo(() => {
        const byId = new Map(tickets.map((t) => [t.id, t]));
        return cartItems
            .map((i) => ({ ...i, ticket: byId.get(i.ticketId) }))
            .filter((l) => l.ticket);
    }, [cartItems, tickets]);

    const totalQty = useMemo(
        () => lines.reduce((sum, l) => sum + l.quantity, 0),
        [lines]
    );

    const totalAmount = useMemo(
        () => lines.reduce((sum, l) => sum + (l.ticket?.price ?? 0) * l.quantity, 0),
        [lines]
    );

    // Cek apakah ada tiket wisatawan asing
    const hasForeignTicket = useMemo(() => {
        return lines.some((l) => l.ticket?.category === "ENTRY_FOREIGN");
    }, [lines]);

    // Cek hari tutup destinasi
    const closedWarning = useMemo(() => {
        if (!destination || !visitDate) return null;
        const selectedDate = new Date(`${visitDate}T00:00:00`);
        const dayOfWeek = selectedDate.getDay();
        if ((destination.closedWeekdays ?? []).includes(dayOfWeek)) {
            return `${destination.name} tutup setiap hari ${DAY_NAMES[dayOfWeek]}. Silakan pilih tanggal lain.`;
        }
        return null;
    }, [destination, visitDate]);

    // Validasi form sebelum submit
    const validateForm = (): boolean => {
        const errs: Record<string, string> = {};

        if (!visitDate) {
            errs.visitDate = "Tanggal kunjungan wajib dipilih.";
        } else {
            const chosen = new Date(`${visitDate}T00:00:00`);
            const todayClean = new Date(today.getFullYear(), today.getMonth(), today.getDate());
            if (chosen < todayClean) {
                errs.visitDate = "Tanggal kunjungan tidak boleh di masa lalu.";
            }
        }

        if (closedWarning) {
            errs.visitDate = closedWarning;
        }

        if (contact.fullName.trim().length < 3) {
            errs.fullName = "Nama pemesan minimal 3 karakter.";
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email.trim())) {
            errs.email = "Format email tidak valid.";
        }
        if (contact.phone.replace(/\D/g, "").length < 9) {
            errs.phone = "Nomor telepon minimal 9 digit.";
        }
        if (hasForeignTicket && contact.country.toUpperCase() === "ID") {
            errs.country = "Pemesanan tiket wisatawan asing wajib menyertakan kode negara asal (bukan ID).";
        }

        setErrors(errs);
        return Object.keys(errs).length === 0;
    };

    const handlePreSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!validateForm()) return;
        setShowConfirmModal(true);
    };

    const handleConfirmBooking = () => {
        setShowConfirmModal(false);
        if (!visitDate) return;

        const visitISO = new Date(`${visitDate}T00:00:00`).toISOString();
        const payloadVisitors = Array.from(
            { length: Math.max(1, totalQty) },
            () => ({ fullName: contact.fullName.trim() })
        );

        createBooking.mutate(
            {
                visitDate: visitISO,
                items: lines.map((l) => ({ ticketId: l.ticketId, quantity: l.quantity })),
                visitors: payloadVisitors,
                contact: {
                    fullName: contact.fullName.trim(),
                    email: contact.email.trim(),
                    phone: contact.phone.trim(),
                    country: contact.country.trim().toUpperCase() || "ID",
                    ...(contact.address.trim() ? { address: contact.address.trim() } : {}),
                },
            },
            {
                onSuccess: (booking) => {
                    clearCart();
                    navigate(`/bookings/${booking.id}`);
                },
                onError: (err: Error) => {
                    alert(`Gagal membuat booking: ${err.message}`);
                },
            }
        );
    };

    if (!destinationId || cartItems.length === 0) {
        return (
            <div className="min-h-screen bg-page">
                <StepBar active={0} />
                <div className="mx-auto max-w-[480px] px-5 py-24 text-center">
                    <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-brand-50 text-brand-700">
                        <CalendarDays size={32} />
                    </span>
                    <h1 className="mt-4 font-display text-[22px] font-extrabold text-ink">
                        Keranjang Pemesanan Kosong
                    </h1>
                    <p className="mt-2 text-[13.5px] text-muted">
                        Pilih tiket destinasi yang ingin Anda kunjungi terlebih dahulu.
                    </p>
                    <Link
                        to="/destinations"
                        className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand-700 px-7 py-3 text-[13.5px] font-bold text-white shadow-md hover:bg-brand-800 transition-all"
                    >
                        Jelajahi Destinasi
                        <ChevronRight size={16} />
                    </Link>
                </div>
            </div>
        );
    }

    if (loadingDest || loadingTickets) {
        return (
            <div className="min-h-screen bg-page">
                <StepBar active={0} />
                <div className="mx-auto max-w-[1120px] px-5 py-12">
                    <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
                        <div className="space-y-4">
                            <div className="h-8 w-1/3 rounded-lg bg-white/80 animate-pulse" />
                            <div className="h-48 rounded-[16px] bg-white animate-pulse" />
                            <div className="h-64 rounded-[16px] bg-white animate-pulse" />
                        </div>
                        <div className="h-80 rounded-[16px] bg-white animate-pulse" />
                    </div>
                </div>
            </div>
        );
    }

    if (isError) {
        return (
            <div className="min-h-screen bg-page">
                <StepBar active={0} />
                <div className="mx-auto max-w-[500px] px-5 py-16 text-center">
                    <p className="text-[14px] text-red-500">{error.message}</p>
                    <Link to="/destinations" className="mt-4 inline-block font-bold text-brand-700 hover:underline">
                        Kembali ke Destinasi
                    </Link>
                </div>
            </div>
        );
    }

    const summaryItems = lines.map((l) => ({
        name: l.ticket?.name ?? "Tiket",
        quantity: l.quantity,
        price: l.ticket?.price ?? 0,
        subtotal: (l.ticket?.price ?? 0) * l.quantity,
    }));

    return (
        <div className="min-h-screen bg-page pb-20">
            <StepBar active={0} />

            <main className="mx-auto max-w-[1140px] px-5 pt-6 lg:px-6">
                {/* Back button */}
                <Link
                    to={`/destinations/${destinationId}`}
                    className="inline-flex items-center gap-2 text-[13px] font-semibold text-muted hover:text-brand-700 transition-colors"
                >
                    <ArrowLeft size={16} />
                    Kembali ke Detail Destinasi
                </Link>

                <div className="mt-4 grid gap-8 lg:grid-cols-[1fr_360px] items-start">
                    {/* LEFT COLUMN: Booking Form */}
                    <form onSubmit={handlePreSubmit} className="space-y-6">
                        {(closedWarning || errors.visitDate) && (
                            <div className="flex items-center gap-2 rounded-[12px] border border-red-200 bg-red-50 p-4 text-[12.5px] font-medium text-red-600">
                                <Info size={16} className="shrink-0" />
                                <span>{closedWarning ?? errors.visitDate}</span>
                            </div>
                        )}

                        {/* Data Pemesan */}
                        <div className="rounded-[16px] border border-line bg-white p-5 lg:p-6 shadow-sm">
                            <div className="flex items-center gap-2">
                                <span className="grid h-6 w-6 place-items-center rounded-full bg-brand-50 text-[11px] font-bold text-brand-700">
                                    1
                                </span>
                                <h2 className="font-display text-[16px] font-bold text-ink">
                                    Data Pemesan
                                </h2>
                            </div>
                            <p className="mt-1 text-[12.5px] text-muted">
                                E-ticket dan konfirmasi pembayaran akan dikirimkan ke kontak ini.
                            </p>

                            <div className="mt-4 grid gap-4 sm:grid-cols-2">
                                <div>
                                    <label className="block text-[12.5px] font-semibold text-ink">
                                        Nama Lengkap <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="Sesuai KTP / Paspor"
                                        value={contact.fullName}
                                        onChange={(e) => setContact({ ...contact, fullName: e.target.value })}
                                        className={`mt-1.5 w-full rounded-[10px] border px-3.5 py-2.5 text-[13px] text-ink outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100 ${
                                            errors.fullName ? "border-red-400 bg-red-50/20" : "border-line bg-white"
                                        }`}
                                    />
                                    {errors.fullName && (
                                        <p className="mt-1 text-[11px] text-red-500">{errors.fullName}</p>
                                    )}
                                </div>

                                <div>
                                    <label className="block text-[12.5px] font-semibold text-ink">
                                        Alamat Email <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="email"
                                        placeholder="contoh@domain.com"
                                        value={contact.email}
                                        onChange={(e) => setContact({ ...contact, email: e.target.value })}
                                        className={`mt-1.5 w-full rounded-[10px] border px-3.5 py-2.5 text-[13px] text-ink outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100 ${
                                            errors.email ? "border-red-400 bg-red-50/20" : "border-line bg-white"
                                        }`}
                                    />
                                    {errors.email && (
                                        <p className="mt-1 text-[11px] text-red-500">{errors.email}</p>
                                    )}
                                </div>

                                <div>
                                    <label className="block text-[12.5px] font-semibold text-ink">
                                        No. Handphone / WhatsApp <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="tel"
                                        placeholder="081234567890"
                                        value={contact.phone}
                                        onChange={(e) => setContact({ ...contact, phone: e.target.value })}
                                        className={`mt-1.5 w-full rounded-[10px] border px-3.5 py-2.5 text-[13px] text-ink outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100 ${
                                            errors.phone ? "border-red-400 bg-red-50/20" : "border-line bg-white"
                                        }`}
                                    />
                                    {errors.phone && (
                                        <p className="mt-1 text-[11px] text-red-500">{errors.phone}</p>
                                    )}
                                </div>

                                <div>
                                    <label className="block text-[12.5px] font-semibold text-ink">
                                        Kode Negara Asal <span className="text-red-500">*</span>
                                    </label>
                                    <select
                                        value={contact.country}
                                        onChange={(e) => setContact({ ...contact, country: e.target.value })}
                                        className={`mt-1.5 w-full cursor-pointer rounded-[10px] border px-3.5 py-2.5 text-[13px] text-ink outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100 ${
                                            errors.country ? "border-red-400 bg-red-50/20" : "border-line bg-white"
                                        }`}
                                    >
                                        {COUNTRY_OPTIONS.map((option) => (
                                            <option key={option.code} value={option.code}>
                                                {option.code} - {option.label}
                                            </option>
                                        ))}
                                    </select>
                                    {errors.country ? (
                                        <p className="mt-1 text-[11px] text-red-500">{errors.country}</p>
                                    ) : (
                                        <p className="mt-1 text-[11px] text-muted">Pilih kode negara asal pemesan.</p>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Submit button */}
                        <div className="pt-2">
                            <button
                                type="submit"
                                disabled={createBooking.isPending || !!closedWarning}
                                className="flex w-full items-center justify-center gap-2 rounded-full bg-brand-700 py-3.5 text-[14px] font-bold text-white shadow-lg hover:bg-brand-800 disabled:opacity-50 transition-all cursor-pointer"
                            >
                                {createBooking.isPending ? "Memproses Pesanan..." : "Lanjut ke Pembayaran"}
                                <ChevronRight size={18} />
                            </button>
                        </div>
                    </form>

                    {/* RIGHT COLUMN: Order Summary Card */}
                    <div className="sticky top-20">
                        <BookingSummaryCard
                            destinationTitle={destination?.name}
                            destinationImage={destination ? coverImage(destination) : undefined}
                            destinationAddress={
                                destination ? `${destination.location.city}, ${destination.location.state}` : undefined
                            }
                            visitDateLabel={visitDateLabel}
                            items={summaryItems}
                            totalAmount={totalAmount}
                        />
                    </div>
                </div>
            </main>

            {/* Confirmation Modal */}
            {showConfirmModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm animate-fadeIn">
                    <div className="w-full max-w-[460px] rounded-[20px] border border-line bg-white p-6 shadow-2xl animate-scaleUp">
                        <div className="flex items-center justify-between border-b border-line pb-4">
                            <h3 className="font-display text-[17px] font-bold text-ink">
                                Konfirmasi Pemesanan
                            </h3>
                            <button
                                type="button"
                                onClick={() => setShowConfirmModal(false)}
                                className="grid h-8 w-8 place-items-center rounded-full text-muted hover:bg-neutral-100"
                            >
                                <X size={18} />
                            </button>
                        </div>

                        <div className="mt-4 space-y-3 text-[13px]">
                            <div className="flex justify-between py-1 border-b border-line">
                                <span className="text-muted">Destinasi</span>
                                <span className="font-semibold text-ink text-right">{destination?.name}</span>
                            </div>
                            <div className="flex justify-between py-1 border-b border-line">
                                <span className="text-muted">Tanggal Kunjungan</span>
                                <span className="font-semibold text-brand-700">{visitDateLabel}</span>
                            </div>
                            <div className="flex justify-between py-1 border-b border-line">
                                <span className="text-muted">Pemesan</span>
                                <span className="font-semibold text-ink">{contact.fullName}</span>
                            </div>
                            <div className="flex justify-between py-1 border-b border-line">
                                <span className="text-muted">Jumlah Tiket</span>
                                <span className="font-semibold text-ink">{totalQty} Tiket</span>
                            </div>
                            <div className="flex justify-between py-2 items-baseline">
                                <span className="text-muted font-bold">Total Pembayaran</span>
                                <span className="font-display text-[18px] font-extrabold text-brand-700">
                                    {totalAmount === 0 ? "Gratis" : formatIDR(totalAmount)}
                                </span>
                            </div>
                        </div>

                        <div className="mt-6 flex gap-3">
                            <button
                                type="button"
                                onClick={() => setShowConfirmModal(false)}
                                className="flex-1 rounded-full border border-line py-2.5 text-[13px] font-semibold text-ink hover:bg-neutral-50 transition-colors"
                            >
                                Periksa Lagi
                            </button>
                            <button
                                type="button"
                                onClick={handleConfirmBooking}
                                disabled={createBooking.isPending}
                                className="flex-1 rounded-full bg-brand-700 py-2.5 text-[13px] font-bold text-white shadow-md hover:bg-brand-800 transition-colors disabled:opacity-50"
                            >
                                {createBooking.isPending ? "Menyimpan..." : "Ya, Lanjutkan"}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
