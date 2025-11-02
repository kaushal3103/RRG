import { useState } from "react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, Calendar, Building2, ChevronLeft, ChevronRight } from "lucide-react";

interface UpcomingProjectCardProps {
  id: string;
  title: string;
  location: string;
  launchDate: string;
  type: string;
  totalUnits: number;
  priceStarting: string;
  images: string[];
  status: "Coming Soon" | "Pre-Launch" | "Launching Soon";
}

export default function UpcomingProjectCard({
  id,
  title,
  location,
  launchDate,
  type,
  totalUnits,
  priceStarting,
  images,
  status,
}: UpcomingProjectCardProps) {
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
      <Card className="overflow-hidden hover:shadow-2xl transition-all duration-300" data-testid={`card-upcoming-${id}`}>
        <div className="relative aspect-[16/9] overflow-hidden group">
          <motion.img
            key={currentImageIndex}
            src={images[currentImageIndex]}
            alt={title}
            className="w-full h-full object-cover"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          />
          
          {images.length > 1 && (
            <>
              <button
                onClick={prevImage}
                className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity"
                data-testid={`button-prev-${id}`}
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity"
                data-testid={`button-next-${id}`}
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </>
          )}

          <div className="absolute top-4 left-4">
            <Badge className="bg-gold text-white animate-pulse">{status}</Badge>
          </div>

          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>

        <div className="p-6 space-y-4">
          <div>
            <h3 className="text-xl font-semibold text-foreground mb-2 line-clamp-2" data-testid={`text-title-${id}`}>
              {title}
            </h3>
            <div className="flex items-center gap-1 text-muted-foreground text-sm mb-2">
              <MapPin className="w-4 h-4" />
              <span>{location}</span>
            </div>
            <div className="flex items-center gap-1 text-muted-foreground text-sm">
              <Calendar className="w-4 h-4" />
              <span>Expected Launch: {launchDate}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 py-4 border-t border-b">
            <div>
              <div className="text-sm text-muted-foreground mb-1">Project Type</div>
              <div className="font-semibold text-foreground">{type}</div>
            </div>
            <div>
              <div className="text-sm text-muted-foreground mb-1">Total Units</div>
              <div className="font-semibold text-foreground">{totalUnits}</div>
            </div>
          </div>

          <div className="flex items-center justify-between gap-4">
            <div>
              <div className="text-sm text-muted-foreground mb-1">Starting From</div>
              <div className="text-2xl font-bold text-primary">{priceStarting}</div>
            </div>
            <Button className="bg-gold text-white hover:bg-gold-dark" data-testid={`button-register-${id}`}>
              Register Interest
            </Button>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
