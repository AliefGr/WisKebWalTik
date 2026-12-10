// Bentuk API accommodation (BE) — diturunkan dari pemakaian halaman.
// Bertahan selama template RealEstate disembunyikan (keputusan FE Tahap 0).
export interface ApiAccommodation {
    id: string;
    name: string;
    description: string;
    type: string;
    price: number;
    location: {
        address?: string;
        city: string;
        state: string;
        coordinates?: string;
    };
    media: {
        url?: string;
    };
    facilities?: string[];
}
