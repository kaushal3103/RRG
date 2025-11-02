import { useState } from "react";
import { motion } from "framer-motion";
import PropertyCard from "@/components/PropertyCard";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import apartmentImage from "@assets/generated_images/modern_apartment_building_8d8ae933.png";
import villaImage from "@assets/generated_images/luxury_villa_with_pool_1dfc93a0.png";
import plotImage from "@assets/generated_images/residential_plot_land_0754f6ab.png";
import interiorImage from "@assets/generated_images/luxury_apartment_interior_6c5ced8e.png";
import penthouseImage from "@assets/generated_images/penthouse_terrace_view_b7b9f176.png";

export default function Properties() {
  const [propertyType, setPropertyType] = useState("all");
  const [location, setLocation] = useState("all");
  const [priceRange, setPriceRange] = useState("all");

  // todo: remove mock functionality - replace with real API data
  const allProperties = [
    {
      id: "1",
      title: "Luxury Penthouse with Panoramic City Views",
      price: "₹5.2 Cr",
      type: "Apartment" as const,
      location: "Golf Course Road, Delhi",
      bedrooms: 4,
      bathrooms: 3,
      area: "3,200 sq.ft",
      images: [penthouseImage, interiorImage, apartmentImage],
      status: "Available" as const,
    },
    {
      id: "2",
      title: "Premium Villa with Private Pool & Garden",
      price: "₹3.8 Cr",
      type: "Villa" as const,
      location: "Rajpur Road, Dehradun",
      bedrooms: 5,
      bathrooms: 4,
      area: "4,500 sq.ft",
      images: [villaImage, penthouseImage, interiorImage],
      status: "Available" as const,
    },
    {
      id: "3",
      title: "Residential Plot in Gated Community",
      price: "₹1.2 Cr",
      type: "Plot" as const,
      location: "Gomti Nagar, Lucknow",
      area: "2,000 sq.ft",
      images: [plotImage, apartmentImage],
      status: "Available" as const,
    },
    {
      id: "4",
      title: "Modern 3BHK Apartment with Amenities",
      price: "₹2.1 Cr",
      type: "Apartment" as const,
      location: "Connaught Place, Delhi",
      bedrooms: 3,
      bathrooms: 2,
      area: "1,850 sq.ft",
      images: [apartmentImage, interiorImage, penthouseImage],
      status: "Available" as const,
    },
    {
      id: "5",
      title: "Spacious Villa with Mountain View",
      price: "₹2.8 Cr",
      type: "Villa" as const,
      location: "Mussoorie Road, Dehradun",
      bedrooms: 4,
      bathrooms: 3,
      area: "3,800 sq.ft",
      images: [villaImage, interiorImage, apartmentImage],
      status: "Reserved" as const,
    },
    {
      id: "6",
      title: "Premium Plot Near Highway",
      price: "₹65 L",
      type: "Plot" as const,
      location: "Civil Lines, Sultanpur",
      area: "1,500 sq.ft",
      images: [plotImage, villaImage],
      status: "Available" as const,
    },
    {
      id: "7",
      title: "Luxury Apartment in Prime Location",
      price: "₹3.2 Cr",
      type: "Apartment" as const,
      location: "Hazratganj, Lucknow",
      bedrooms: 4,
      bathrooms: 3,
      area: "2,400 sq.ft",
      images: [interiorImage, apartmentImage, penthouseImage],
      status: "Available" as const,
    },
    {
      id: "8",
      title: "Beautiful Villa with Garden",
      price: "₹4.5 Cr",
      type: "Villa" as const,
      location: "Vasant Vihar, Delhi",
      bedrooms: 5,
      bathrooms: 4,
      area: "5,000 sq.ft",
      images: [villaImage, penthouseImage, interiorImage],
      status: "Available" as const,
    },
    {
      id: "9",
      title: "Commercial Plot in Business District",
      price: "₹8.5 Cr",
      type: "Plot" as const,
      location: "Gomti Nagar Extension, Lucknow",
      area: "5,000 sq.ft",
      images: [plotImage, apartmentImage],
      status: "Sold" as const,
    },
  ];

  return (
    <div className="min-h-screen pt-16">
      <section className="bg-primary text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Our <span className="text-gold">Properties</span>
            </h1>
            <p className="text-lg text-white/90">
              Discover premium properties tailored to your lifestyle
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-8 bg-card sticky top-16 z-40 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-4">
            <Select value={propertyType} onValueChange={setPropertyType}>
              <SelectTrigger className="w-full md:w-48" data-testid="select-property-type">
                <SelectValue placeholder="Property Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="villa">Villa</SelectItem>
                <SelectItem value="apartment">Apartment</SelectItem>
                <SelectItem value="plot">Plot</SelectItem>
              </SelectContent>
            </Select>

            <Select value={location} onValueChange={setLocation}>
              <SelectTrigger className="w-full md:w-48" data-testid="select-location">
                <SelectValue placeholder="Location" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Locations</SelectItem>
                <SelectItem value="delhi">Delhi</SelectItem>
                <SelectItem value="dehradun">Dehradun</SelectItem>
                <SelectItem value="lucknow">Lucknow</SelectItem>
                <SelectItem value="sultanpur">Sultanpur</SelectItem>
              </SelectContent>
            </Select>

            <Select value={priceRange} onValueChange={setPriceRange}>
              <SelectTrigger className="w-full md:w-48" data-testid="select-price-range">
                <SelectValue placeholder="Price Range" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Prices</SelectItem>
                <SelectItem value="0-1">Below ₹1 Cr</SelectItem>
                <SelectItem value="1-3">₹1 Cr - ₹3 Cr</SelectItem>
                <SelectItem value="3-5">₹3 Cr - ₹5 Cr</SelectItem>
                <SelectItem value="5+">Above ₹5 Cr</SelectItem>
              </SelectContent>
            </Select>

            <Button variant="outline" className="md:ml-auto" data-testid="button-reset-filters">
              Reset Filters
            </Button>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <p className="text-muted-foreground">
              Showing <span className="font-semibold text-foreground">{allProperties.length}</span> properties
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {allProperties.map((property) => (
              <PropertyCard key={property.id} {...property} />
            ))}
          </div>

          <div className="mt-12 text-center">
            <Button size="lg" variant="outline" data-testid="button-load-more">
              Load More Properties
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
