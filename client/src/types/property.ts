// ── ApiProperty ────────────────────────────────────────────────────────────
// Mirrors the Prisma Property model returned by GET /api/properties.
// This is the single source of truth for property data from the backend.
export interface ApiProperty {
  id: string;
  title: string;
  description: string;
  propertyType: "HOUSE" | "SHOPHOUSE" | "APARTMENT";
  listingType: "SALE" | "RENT";
  status: "PENDING" | "ACTIVE";
  price: number;
  amenities: string[];
  location: {
    address: string;
    city: string;
    state: string;
    coordinates: string;
  };
  spec: {
    bedrooms: number;
    bathrooms: number;
    surfaceArea: number;
    buildingArea: number;
    floors: number;
  };
  media: {
    url: string;
    imageId: string;
  };
  createdAt: string;
  updatedAt: string;
}
