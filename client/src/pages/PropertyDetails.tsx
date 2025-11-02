import { useState } from "react";
import { useRoute } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import {
  MapPin,
  Bed,
  Bath,
  Maximize,
  Car,
  ChevronLeft,
  ChevronRight,
  Heart,
  Share2,
  Calendar,
  Shield,
  Zap,
  Trees,
  Dumbbell,
  Droplets,
  Phone,
  Mail,
} from "lucide-react";
import apartmentImage from "@assets/generated_images/modern_apartment_building_8d8ae933.png";
import villaImage from "@assets/generated_images/luxury_villa_with_pool_1dfc93a0.png";
import interiorImage from "@assets/generated_images/luxury_apartment_interior_6c5ced8e.png";
import penthouseImage from "@assets/generated_images/penthouse_terrace_view_b7b9f176.png";

export default function PropertyDetails() {
  const [, params] = useRoute("/property/:id");
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);

  // todo: remove mock functionality - fetch property by ID from API
  const property = {
    id: params?.id || "1",
    title: "Luxury Penthouse with Panoramic City Views",
    price: "₹5.2 Cr",
    type: "Apartment",
    location: "Golf Course Road, Delhi",
    bedrooms: 4,
    bathrooms: 3,
    area: "3,200 sq.ft",
    parking: 2,
    images: [penthouseImage, interiorImage, apartmentImage, villaImage],
    status: "Available",
    description:
      "Experience luxury living at its finest in this stunning penthouse offering breathtaking panoramic views of the city skyline. This meticulously designed residence features spacious layouts, premium finishes, and state-of-the-art amenities. Located in the heart of Golf Course Road, you'll enjoy proximity to fine dining, shopping, and entertainment while residing in one of Delhi's most prestigious addresses.",
    features: [
      "Premium Italian Marble Flooring",
      "Modular Kitchen with High-End Appliances",
      "Floor-to-Ceiling Windows",
      "Smart Home Automation",
      "Private Terrace Garden",
      "Separate Servant Quarter",
      "Air Conditioning in All Rooms",
      "Video Door Phone Security",
    ],
    amenities: [
      { icon: Dumbbell, name: "Gymnasium" },
      { icon: Droplets, name: "Swimming Pool" },
      { icon: Trees, name: "Landscaped Gardens" },
      { icon: Shield, name: "24/7 Security" },
      { icon: Zap, name: "Power Backup" },
      { icon: Car, name: "Covered Parking" },
    ],
    yearBuilt: "2022",
    propertyAge: "2 years",
    facing: "North-East",
    furnishing: "Semi-Furnished",
    availableFrom: "Immediate",
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % property.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + property.images.length) % property.images.length);
  };

  return (
    <div className="min-h-screen pt-16">
      <section className="py-8 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
            <a href="/" className="hover:text-primary">Home</a>
            <span>/</span>
            <a href="/properties" className="hover:text-primary">Properties</a>
            <span>/</span>
            <span className="text-foreground">{property.title}</span>
          </div>
        </div>
      </section>

      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="relative aspect-[16/10] rounded-lg overflow-hidden group mb-4">
                <motion.img
                  key={currentImageIndex}
                  src={property.images[currentImageIndex]}
                  alt={property.title}
                  className="w-full h-full object-cover"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                />
                
                <button
                  onClick={prevImage}
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white rounded-full p-3 transition-all"
                  data-testid="button-prev-image"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white rounded-full p-3 transition-all"
                  data-testid="button-next-image"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>

                <div className="absolute top-4 left-4">
                  <Badge className="bg-emerald-500 text-white">{property.status}</Badge>
                </div>

                <div className="absolute top-4 right-4 flex gap-2">
                  <Button
                    size="icon"
                    variant="outline"
                    className={`bg-white/90 hover:bg-white ${isFavorite ? "text-red-500" : ""}`}
                    onClick={() => setIsFavorite(!isFavorite)}
                    data-testid="button-favorite"
                  >
                    <Heart className={`w-5 h-5 ${isFavorite ? "fill-current" : ""}`} />
                  </Button>
                  <Button
                    size="icon"
                    variant="outline"
                    className="bg-white/90 hover:bg-white"
                    data-testid="button-share"
                  >
                    <Share2 className="w-5 h-5" />
                  </Button>
                </div>

                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                  {property.images.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`w-2 h-2 rounded-full transition-all ${
                        index === currentImageIndex ? "bg-gold w-8" : "bg-white/60"
                      }`}
                      data-testid={`button-thumbnail-${index}`}
                    />
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-4 gap-2">
                {property.images.slice(0, 4).map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`aspect-video rounded-md overflow-hidden border-2 transition-all ${
                      index === currentImageIndex ? "border-primary" : "border-transparent"
                    }`}
                    data-testid={`button-gallery-${index}`}
                  >
                    <img src={image} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>

              <div className="mt-8">
                <h1 className="text-3xl font-bold text-foreground mb-4" data-testid="text-property-title">
                  {property.title}
                </h1>
                
                <div className="flex items-center gap-2 text-muted-foreground mb-6">
                  <MapPin className="w-5 h-5" />
                  <span className="text-lg">{property.location}</span>
                </div>

                <div className="flex flex-wrap items-center gap-6 mb-8 pb-8 border-b">
                  <div className="flex items-center gap-2">
                    <Bed className="w-5 h-5 text-primary" />
                    <span className="font-semibold">{property.bedrooms} Bedrooms</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Bath className="w-5 h-5 text-primary" />
                    <span className="font-semibold">{property.bathrooms} Bathrooms</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Maximize className="w-5 h-5 text-primary" />
                    <span className="font-semibold">{property.area}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Car className="w-5 h-5 text-primary" />
                    <span className="font-semibold">{property.parking} Parking</span>
                  </div>
                </div>

                <div className="mb-8">
                  <h2 className="text-2xl font-bold text-foreground mb-4">Description</h2>
                  <p className="text-muted-foreground leading-relaxed">{property.description}</p>
                </div>

                <div className="mb-8">
                  <h2 className="text-2xl font-bold text-foreground mb-4">Property Details</h2>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex justify-between py-3 border-b">
                      <span className="text-muted-foreground">Property Type</span>
                      <span className="font-semibold">{property.type}</span>
                    </div>
                    <div className="flex justify-between py-3 border-b">
                      <span className="text-muted-foreground">Year Built</span>
                      <span className="font-semibold">{property.yearBuilt}</span>
                    </div>
                    <div className="flex justify-between py-3 border-b">
                      <span className="text-muted-foreground">Property Age</span>
                      <span className="font-semibold">{property.propertyAge}</span>
                    </div>
                    <div className="flex justify-between py-3 border-b">
                      <span className="text-muted-foreground">Facing</span>
                      <span className="font-semibold">{property.facing}</span>
                    </div>
                    <div className="flex justify-between py-3 border-b">
                      <span className="text-muted-foreground">Furnishing</span>
                      <span className="font-semibold">{property.furnishing}</span>
                    </div>
                    <div className="flex justify-between py-3 border-b">
                      <span className="text-muted-foreground">Available From</span>
                      <span className="font-semibold">{property.availableFrom}</span>
                    </div>
                  </div>
                </div>

                <div className="mb-8">
                  <h2 className="text-2xl font-bold text-foreground mb-4">Key Features</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {property.features.map((feature, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-gold"></div>
                        <span className="text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-4">Amenities</h2>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {property.amenities.map((amenity, index) => (
                      <Card key={index} className="p-4 text-center">
                        <amenity.icon className="w-8 h-8 mx-auto mb-2 text-primary" />
                        <p className="text-sm font-medium">{amenity.name}</p>
                      </Card>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-1">
              <Card className="p-6 sticky top-24">
                <div className="mb-6">
                  <div className="text-3xl font-bold text-primary mb-2" data-testid="text-property-price">
                    {property.price}
                  </div>
                  <Badge className="bg-gold text-white">{property.type}</Badge>
                </div>

                <div className="space-y-3 mb-6">
                  <Button className="w-full bg-primary text-primary-foreground" size="lg" data-testid="button-schedule-visit">
                    <Calendar className="w-4 h-4 mr-2" />
                    Schedule a Visit
                  </Button>
                  <Button variant="outline" className="w-full" size="lg" data-testid="button-call-now">
                    <Phone className="w-4 h-4 mr-2" />
                    Call Now
                  </Button>
                  <Button variant="outline" className="w-full" size="lg" data-testid="button-email-inquiry">
                    <Mail className="w-4 h-4 mr-2" />
                    Email Inquiry
                  </Button>
                </div>

                <div className="border-t pt-6">
                  <h3 className="font-semibold text-foreground mb-4">Contact Agent</h3>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                        <span className="text-primary font-bold">RR</span>
                      </div>
                      <div>
                        <div className="font-semibold">Rajshree Realty</div>
                        <div className="text-sm text-muted-foreground">Property Consultant</div>
                      </div>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      <div className="flex items-center gap-2 mb-2">
                        <Phone className="w-4 h-4" />
                        <span>+91 98765 43210</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Mail className="w-4 h-4" />
                        <span>info@rajshreerealty.com</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
