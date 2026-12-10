import { useQuery } from "@tanstack/react-query";
import { getProperty, getPropertyById } from "../api/property.api";
import type { ApiProperty } from "../types/property";

export const useProperties = () => {
    return useQuery<ApiProperty[]>({
        queryKey: ["properties"],
        queryFn: getProperty,
    });
};

export const useProperty = (id: string) => {
    return useQuery<ApiProperty>({
        queryKey: ["property", id],
        queryFn: () => getPropertyById(id),
        enabled: !!id,
    });
};
