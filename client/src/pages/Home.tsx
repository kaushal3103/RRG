import { motion } from "framer-motion";
import { Link } from "wouter";
import Hero from "@/components/Hero";
import PropertyCard from "@/components/PropertyCard";
import LocationCard from "@/components/LocationCard";
import UpcomingProjectCard from "@/components/UpcomingProjectCard";
import { Button } from "@/components/ui/button";
import { Award, Users, Building2, TrendingUp, Sparkles } from "lucide-react";
import apartmentImage from "@assets/generated_images/modern_apartment_building_8d8ae933.png";
import villaImage from "@assets/generated_images/luxury_villa_with_pool_1dfc93a0.png";
import plotImage from "@assets/generated_images/residential_plot_land_0754f6ab.png";
import interiorImage from "@assets/generated_images/luxury_apartment_interior_6c5ced8e.png";
import penthouseImage from "@assets/generated_images/penthouse_terrace_view_b7b9f176.png";
import delhiImage from "@assets/generated_images/Delhi_cityscape_skyline_ad79c052.png";
import dehradunImage from "@assets/generated_images/Dehradun_mountain_landscape_551e1611.png";
import lucknowImage from "@assets/generated_images/Lucknow_heritage_cityscape_a7603ef7.png";

export default function Home() {
  // todo: remove mock functionality - replace with real API data
  const featuredProperties = [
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
  ];

  const locations = [
    { city: "Delhi", propertyCount: 150, priceRange: "₹1.2 Cr", image: delhiImage },
    { city: "Dehradun", propertyCount: 80, priceRange: "₹85 L", image: dehradunImage },
    { city: "Lucknow", propertyCount: 120, priceRange: "₹65 L", image: lucknowImage },
    { city: "Sultanpur", propertyCount: 45, priceRange: "₹35 L", image: plotImage },
  ];

  // todo: remove mock functionality - replace with real API data
  const upcomingProjects = [
    {
      id: "1",
      title: "Rajshree Heights - Premium Residential Township",
      location: "Sector 15, Greater Noida",
      launchDate: "March 2025",
      type: "Luxury Apartments",
      totalUnits: 250,
      priceStarting: "₹1.8 Cr",
      images: [apartmentImage, penthouseImage, interiorImage],
      status: "Pre-Launch" as const,
    },
    {
      id: "2",
      title: "Rajshree Ville - Luxury Villa Community",
      location: "Mussoorie Road, Dehradun",
      launchDate: "April 2025",
      type: "Premium Villas",
      totalUnits: 85,
      priceStarting: "₹3.2 Cr",
      images: [villaImage, apartmentImage, penthouseImage],
      status: "Coming Soon" as const,
    },
    {
      id: "3",
      title: "Rajshree Gardens - Eco-Friendly Residences",
      location: "Gomti Nagar Extension, Lucknow",
      launchDate: "May 2025",
      type: "Apartments & Villas",
      totalUnits: 180,
      priceStarting: "₹95 L",
      images: [interiorImage, apartmentImage, villaImage],
      status: "Launching Soon" as const,
    },
  ];

  const stats = [
    { icon: Users, value: "5000+", label: "Happy Families" },
    { icon: Building2, value: "500+", label: "Premium Properties" },
    { icon: Award, value: "30+", label: "Years Experience" },
    { icon: TrendingUp, value: "98%", label: "Client Satisfaction" },
  ];

  return (
    <div className="min-h-screen">
      <Hero />

      <section className="py-16 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <stat.icon className="w-8 h-8 mx-auto mb-3 text-gold" />
                <div className="text-3xl md:text-4xl font-bold mb-1">{stat.value}</div>
                <div className="text-sm text-white/80">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Featured <span className="text-gold">Properties</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Explore our handpicked selection of premium properties designed to match your lifestyle
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {featuredProperties.map((property) => (
              <PropertyCard key={property.id} {...property} />
            ))}
          </div>

          <div className="text-center">
            <Link href="/properties">
            <Button
              size="lg"
              className="bg-primary text-primary-foreground"
              data-testid="button-view-all-properties"
            >
              View All Properties
            </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-primary/5 to-gold/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <div className="flex items-center justify-center gap-2 mb-4">
              <Sparkles className="w-6 h-6 text-gold" />
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                Upcoming <span className="text-gold">Projects</span>
              </h2>
              <Sparkles className="w-6 h-6 text-gold" />
            </div>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Be the first to discover our newest luxury developments with exclusive pre-launch offers
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {upcomingProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <UpcomingProjectCard {...project} />
              </motion.div>
            ))}
          </div>

          <div className="text-center">
            <Link href="/upcoming-projects">
              <Button
                size="lg"
                className="bg-gold text-white hover:bg-gold-dark"
                data-testid="button-view-all-upcoming"
              >
                View All Upcoming Projects
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Explore Our <span className="text-gold">Locations</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Premium properties across major cities in North India
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {locations.map((location) => (
              <LocationCard key={location.city} {...location} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
