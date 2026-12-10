import { apiFetch } from "../lib/api";
import type { ApiProperty } from "../types/property";

// FIX FE-3: dulu `if (!result)` tidak pernah throw karena result object selalu truthy.
// Sekarang cek `!response.ok` di dalam helper apiFetch.
export const getProperty = async () => {
        return apiFetch<ApiProperty[]>(`/properties`);
}


export const getPropertyById = async (id: string) => {
        return apiFetch<ApiProperty>(`/properties/${id}`);
}


