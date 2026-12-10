import { apiFetch, authHeader } from "../lib/api";

export interface ApiETicket {
    id: string;
    ticketNumber: string;
    qrCode: string;
    status: "ACTIVE" | "USED" | "EXPIRED" | "CANCELLED";
    usedAt: string | null;
    visitorName: string;
    // Snapshot loket (lihat server/docs/KATALOG-TIKET.md §4).
    category?: string;
    ticketName?: string;
    pricePaid?: number;
    booking: { id?: string; bookingCode: string; visitDate: string };
    createdAt: string;
}

// GET /etickets/my-tickets — tiket milik sendiri (butuh login).
export const getMyTicketsApi = async (token: string): Promise<ApiETicket[]> => {
    return apiFetch<ApiETicket[]>(`/etickets/my-tickets`, {
        headers: authHeader(token),
    });
};

// POST /bookings/:id/confirm-free — booking Rp0 langsung CONFIRMED + tiket terbit.
export const confirmFreeBookingApi = async (token: string, bookingId: string) => {
    return apiFetch(`/bookings/${bookingId}/confirm-free`, {
        method: "POST",
        headers: authHeader(token),
    });
};

// POST /bookings/:id/cancel — hanya PENDING (CONFIRMED ditolak BE).
export const cancelBookingApi = async (token: string, bookingId: string) => {
    return apiFetch(`/bookings/${bookingId}/cancel`, {
        method: "POST",
        headers: authHeader(token),
    });
};
