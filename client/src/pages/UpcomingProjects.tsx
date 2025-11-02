import { motion } from "framer-motion";
import UpcomingProjectCard from "@/components/UpcomingProjectCard";
import { Sparkles, Video } from "lucide-react";
import { Button } from "@/components/ui/button";
import villaImage from "@assets/generated_images/luxury_villa_with_pool_1dfc93a0.png";
import apartmentImage from "@assets/generated_images/modern_apartment_building_8d8ae933.png";
import penthouseImage from "@assets/generated_images/penthouse_terrace_view_b7b9f176.png";
import interiorImage from "@assets/generated_images/luxury_apartment_interior_6c5ced8e.png";
import heroImage from "@assets/generated_images/luxury_villa_hero_background_244210db.png";

export default function UpcomingProjects() {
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
      images: [villaImage, heroImage, penthouseImage],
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

  return (
    <div className="min-h-screen pt-16">
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-primary/50" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center justify-center gap-2 mb-4">
              <Sparkles className="w-8 h-8 text-gold animate-pulse" />
              <h1 className="text-4xl md:text-6xl font-bold">
                Upcoming <span className="text-gold">Projects</span>
              </h1>
              <Sparkles className="w-8 h-8 text-gold animate-pulse" />
            </div>
            <p className="text-xl text-white/90 mb-6 max-w-2xl mx-auto">
              Be the first to discover our newest luxury developments
            </p>
            <p className="text-lg text-white/80">
              Register your interest early and get exclusive pre-launch offers
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-12 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-primary to-primary/80 rounded-lg p-8 text-white text-center mb-12"
          >
            <Video className="w-12 h-12 mx-auto mb-4 text-gold" />
            <h2 className="text-2xl font-bold mb-2">Virtual Project Tours Coming Soon</h2>
            <p className="text-white/90 mb-4">
              Experience our upcoming projects through immersive video walkthroughs
            </p>
            <Button variant="outline" className="bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white hover:text-primary" data-testid="button-notify-videos">
              Notify Me When Available
            </Button>
          </motion.div>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center bg-gradient-to-br from-gold/10 to-primary/10 rounded-lg p-12"
          >
            <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
              Want to know more about our upcoming projects?
            </h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Register your interest now and get exclusive updates, floor plans, and early bird discounts
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-gold text-white hover:bg-gold-dark" data-testid="button-register-interest">
                Register Your Interest
              </Button>
              <Button size="lg" variant="outline" data-testid="button-schedule-visit">
                Schedule a Site Visit
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
