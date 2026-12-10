
import { apiFetch } from "../lib/api";
import type { ApiTicket } from "../types/destination";

// FIX FE-1: dulu URL jadi `/${URL_API}/tickets/...` (dobel slash + prefix salah)
// dan cek `if (!response)` tidak pernah throw. Sekarang pakai helper terpusat:
// base URL dari VITE_API_URL, path `/tickets/:id` sesuai BE GET /api/tickets/:id.
export const getTicketByIdAPI = async (id: string): Promise<ApiTicket> => {
    return apiFetch<ApiTicket>(`/tickets/${id}`);
};

