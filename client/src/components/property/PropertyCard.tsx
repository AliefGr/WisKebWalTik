import PropertyCard from "../home/PropertyCard";
import type { Property } from "../../data/listings";
import type { ApiProperty } from "../../types/property";
import { formatIDR } from "../../lib/format";

export type { ApiProperty };

type Props = {
  property: ApiProperty | Property;
  view?: "grid" | "list";
  index?: number;
};

function isApiProperty(p: ApiProperty | Property): p is ApiProperty {
  return "spec" in p && "location" in p;
}

export default function ApiPropertyCard({ property, view = "grid", index = 0 }: Props) {
  let mapped: Property;

  if (isApiProperty(property)) {
    mapped = {
      id: property.id as any,
      title: property.title,
      address: `${property.location.address}, ${property.location.city}`,
      rating: 4.8,
      beds: property.spec.bedrooms,
      baths: property.spec.bathrooms,
      wifi: property.amenities?.some((a) => a.toLowerCase().includes("wifi")) ? "WiFi" : "WiFi",
      price: formatIDR(property.price),
      perMonth: property.listingType === "RENT",
      type: property.propertyType === "HOUSE" ? "House" : property.propertyType === "APARTMENT" ? "Apartment" : "Villa",
      verified: true,
      popular: property.status === "ACTIVE",
      img: property.media?.url || "https://images.pexels.com/photos/261101/pexels-photo-261101.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
      alt: property.title,
    };
  } else {
    mapped = property;
  }

  return <PropertyCard property={mapped} view={view} index={index} />;
}
