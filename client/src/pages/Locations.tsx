import { motion } from "framer-motion";
import LocationCard from "@/components/LocationCard";
import { MapPin, Building2, TrendingUp } from "lucide-react";
import delhiImage from "@assets/generated_images/Delhi_cityscape_skyline_ad79c052.png";
import dehradunImage from "@assets/generated_images/Dehradun_mountain_landscape_551e1611.png";
import lucknowImage from "@assets/generated_images/Lucknow_heritage_cityscape_a7603ef7.png";
import plotImage from "@assets/generated_images/residential_plot_land_0754f6ab.png";

export default function Locations() {
  const locations = [
    {
      city: "Delhi",
      propertyCount: 150,
      priceRange: "₹1.2 Cr",
      image: delhiImage,
      description: "The heart of India's capital with premium residential and commercial properties",
      highlights: ["Prime Central Locations", "Luxury Apartments", "Gated Communities"],
    },
    {
      city: "Dehradun",
      propertyCount: 80,
      priceRange: "₹85 L",
      image: dehradunImage,
      description: "Serene mountain city offering peaceful living with modern amenities",
      highlights: ["Hill Station Living", "Premium Villas", "Eco-Friendly Developments"],
    },
    {
      city: "Lucknow",
      propertyCount: 120,
      priceRange: "₹65 L",
      image: lucknowImage,
      description: "Cultural capital with rapidly growing real estate and infrastructure",
      highlights: ["Heritage Locations", "Modern Townships", "Strategic Connectivity"],
    },
    {
      city: "Sultanpur",
      propertyCount: 45,
      priceRange: "₹35 L",
      image: plotImage,
      description: "Emerging city with affordable properties and high growth potential",
      highlights: ["Affordable Housing", "Investment Opportunities", "Developing Infrastructure"],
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
              Our <span className="text-gold">Locations</span>
            </h1>
            <p className="text-lg text-white/90 max-w-2xl mx-auto">
              Premium properties across major cities in North India
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {locations.map((location) => (
              <LocationCard key={location.city} {...location} />
            ))}
          </div>

          <div className="space-y-16">
            {locations.map((location, index) => (
              <motion.div
                key={location.city}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card rounded-lg p-8"
              >
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                  <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                    <img
                      src={location.image}
                      alt={location.city}
                      className="rounded-lg w-full h-64 object-cover"
                    />
                  </div>
                  <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                    <div className="flex items-center gap-2 mb-4">
                      <MapPin className="w-6 h-6 text-gold" />
                      <h2 className="text-3xl font-bold text-foreground">{location.city}</h2>
                    </div>
                    <p className="text-muted-foreground mb-6">{location.description}</p>
                    
                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div className="flex items-center gap-2">
                        <Building2 className="w-5 h-5 text-primary" />
                        <div>
                          <div className="text-2xl font-bold text-foreground">
                            {location.propertyCount}+
                          </div>
                          <div className="text-sm text-muted-foreground">Properties</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <TrendingUp className="w-5 h-5 text-primary" />
                        <div>
                          <div className="text-2xl font-bold text-foreground">
                            {location.priceRange}
                          </div>
                          <div className="text-sm text-muted-foreground">Starting Price</div>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-semibold text-foreground">Key Highlights:</h3>
                      <ul className="space-y-1">
                        {location.highlights.map((highlight, i) => (
                          <li key={i} className="flex items-center gap-2 text-muted-foreground">
                            <span className="w-1.5 h-1.5 rounded-full bg-gold"></span>
                            {highlight}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
