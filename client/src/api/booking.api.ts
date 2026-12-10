import { apiFetch, authHeader } from "../lib/api";
import type { BookingVisitor, BookingVisitorPayload } from "../types/visitor";

export type { BookingVisitor, BookingVisitorPayload };

export type BookingItemPayload = {
    ticketId: string,
    quantity: number,
}
// alias lama biar import lama tidak rusak
export type BookingItemPyload = BookingItemPayload;

export type CreateBookingPayload = {
    visitDate: string,
    items: BookingItemPayload[],
    // FE Tahap 1: wajib min 1 (BE menolak booking tanpa visitors).
    visitors: BookingVisitorPayload[],
    // Katalog: kontak pemesan wajib (BE menolak tanpa contact).
    contact: {
        fullName: string;
        email: string;
        phone: string;
        country: string;
        address?: string;
    },
}

export type ApiBookingItem = {
    id: string;
    ticketId: string;
    quantity: number;
    price: number;
    subtotal: number;
    ticket?: { id: string; name: string; price: number };
};

export type ApiBooking = {
    id: string;
    bookingCode: string;
    visitDate: string;
    status: "PENDING" | "CONFIRMED" | "CANCELLED" | "EXPIRED" | string;
    totalAmount: number;
    contactName?: string | null;
    contactEmail?: string | null;
    contactPhone?: string | null;
    contactCountry?: string | null;
    contactAddress?: string | null;
    items: ApiBookingItem[];
    bookingVisitors?: BookingVisitor[];
    payment?: {
        id: string;
        orderId: string;
        status: string;
        amount: number;
        gateway: string;
        expiredAt: string;
        snapToken?: string | null;
    } | null;
    etickets?: {
        id: string;
        ticketNumber: string;
        visitorName: string;
        qrCode: string;
        status: string;
    }[];
    createdAt?: string;
};

// FIX FE-2: dulu `return response` (object Response) sehingga `booking.id` undefined.
// Sekarang return `result.data` via helper, tipenya jelas ApiBooking.
export const createBookingApi = async (token: string, payload: CreateBookingPayload): Promise<ApiBooking> => {
    return apiFetch<ApiBooking>(`/bookings`, {
        method: 'POST',
        headers: authHeader(token),
        body: JSON.stringify(payload),
    });
}


export const getMyBookingsApi = async (token: string): Promise<ApiBooking[]> => {
    return apiFetch<ApiBooking[]>(`/bookings`, {
        method: 'GET',
        headers: authHeader(token),
    });
}

// NOTE: nama `getBooikingById` typo (dobel o) dipertahankan sebagai alias
// biar import lama di hooks tidak rusak. Pakai `getBookingById` untuk kode baru.
export const getBookingById = async (token: string, bookingId: string): Promise<ApiBooking> => {
    return apiFetch<ApiBooking>(`/bookings/${bookingId}`, {
        method: 'GET',
        headers: authHeader(token),
    });
}

export const getBooikingById = getBookingById;


