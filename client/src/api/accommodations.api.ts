import { apiFetch } from "../lib/api";
import type { ApiAccommodation } from "../types/accommodation";

// FIX FE-3: dulu `if (!result)` tidak pernah throw karena result object selalu truthy.
// Sekarang cek `!response.ok` di dalam helper apiFetch.
export const getAccommodationApi = async () => {
    return apiFetch<ApiAccommodation[]>(`/accommodations`);
}

export const getAccommodationByIdApi = async (id : string) => {
    return apiFetch<ApiAccommodation>(`/accommodations/${id}`);
}
