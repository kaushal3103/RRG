import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, Bed, Bath, Maximize, ChevronLeft, ChevronRight } from "lucide-react";

interface PropertyCardProps {
  id: string;
  title: string;
  price: string;
  type: "Villa" | "Apartment" | "Plot";
  location: string;
  bedrooms?: number;
  bathrooms?: number;
  area: string;
  images: string[];
  status?: "Available" | "Sold" | "Reserved";
}

export default function PropertyCard({
  id,
  title,
  price,
  type,
  location,
  bedrooms,
  bathrooms,
  area,
  images,
  status = "Available",
}: PropertyCardProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <Card className="overflow-hidden hover:shadow-2xl transition-shadow duration-300" data-testid={`card-property-${id}`}>
        <div className="relative aspect-[16/10] overflow-hidden group">
          <img
            src={images[currentImageIndex]}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          
          {images.length > 1 && (
            <>
              <button
                onClick={prevImage}
                className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity"
                data-testid={`button-prev-image-${id}`}
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity"
                data-testid={`button-next-image-${id}`}
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
                {images.map((_, index) => (
                  <div
                    key={index}
                    className={`w-2 h-2 rounded-full transition-all ${
                      index === currentImageIndex ? "bg-gold w-6" : "bg-white/60"
                    }`}
                  />
                ))}
              </div>
            </>
          )}

          <div className="absolute top-4 left-4">
            <Badge className={`${
              status === "Available" ? "bg-emerald-500" : "bg-muted"
            } text-white`}>
              {status}
            </Badge>
          </div>

          <div className="absolute top-4 right-4">
            <Badge className="bg-gold text-white">{type}</Badge>
          </div>
        </div>

        <div className="p-6 space-y-4">
          <div>
            <h3 className="text-xl font-semibold text-foreground mb-2 line-clamp-2" data-testid={`text-title-${id}`}>
              {title}
            </h3>
            <div className="flex items-center gap-1 text-muted-foreground text-sm">
              <MapPin className="w-4 h-4" />
              <span data-testid={`text-location-${id}`}>{location}</span>
            </div>
          </div>

          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            {bedrooms && (
              <div className="flex items-center gap-1">
                <Bed className="w-4 h-4" />
                <span>{bedrooms} Beds</span>
              </div>
            )}
            {bathrooms && (
              <div className="flex items-center gap-1">
                <Bath className="w-4 h-4" />
                <span>{bathrooms} Baths</span>
              </div>
            )}
            <div className="flex items-center gap-1">
              <Maximize className="w-4 h-4" />
              <span>{area}</span>
            </div>
          </div>

          <div className="pt-4 border-t flex items-center justify-between gap-4">
            <div>
              <p className="text-2xl font-bold text-primary" data-testid={`text-price-${id}`}>
                {price}
              </p>
            </div>
            <Link href={`/property/${id}`}>
              <Button className="bg-primary text-primary-foreground" data-testid={`button-view-details-${id}`}>
                View Details
              </Button>
            </Link>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
