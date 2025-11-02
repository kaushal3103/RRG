import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin } from "lucide-react";

interface LocationCardProps {
  city: string;
  propertyCount: number;
  priceRange: string;
  image: string;
}

export default function LocationCard({
  city,
  propertyCount,
  priceRange,
  image,
}: LocationCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -8 }}
    >
      <Card className="overflow-hidden group cursor-pointer" data-testid={`card-location-${city.toLowerCase()}`}>
        <div className="relative h-64 overflow-hidden">
          <img
            src={image}
            alt={city}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
          
          <div className="absolute inset-0 flex flex-col justify-end p-6 text-white">
            <div className="flex items-center gap-2 mb-2">
              <MapPin className="w-5 h-5 text-gold" />
              <h3 className="text-2xl font-bold" data-testid={`text-city-${city.toLowerCase()}`}>{city}</h3>
            </div>
            <p className="text-sm text-white/90 mb-1" data-testid={`text-count-${city.toLowerCase()}`}>
              {propertyCount}+ Properties Available
            </p>
            <p className="text-sm text-white/80 mb-4" data-testid={`text-range-${city.toLowerCase()}`}>
              Starting from {priceRange}
            </p>
            
            <Button
              variant="outline"
              className="w-full bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white hover:text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              data-testid={`button-explore-${city.toLowerCase()}`}
            >
              Explore Properties
            </Button>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
