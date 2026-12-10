

import { apiFetch } from "../lib/api";
import type { ApiDestination, ApiTicket } from "../types/destination";

// Cek error di file ini sebenarnya sudah benar (!response.ok).
// Yang diubah: base URL hardcoded -> pakai VITE_API_URL via helper,
// plus tipe return jelas biar sinkron dengan BE.
export const getDestinations = async (): Promise<ApiDestination[]> => {
    return apiFetch<ApiDestination[]>(`/destinations`);
}

export const getDestinationById = async (id: string): Promise<ApiDestination> => {
    return apiFetch<ApiDestination>(`/destinations/${id}`);
}


export const getTicketsByDestinations = async (id: string): Promise<ApiTicket[]> => {
    return apiFetch<ApiTicket[]>(`/destinations/${id}/tickets`);
}

