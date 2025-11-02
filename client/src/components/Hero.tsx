import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { MapPin, Home, Users } from "lucide-react";
import heroImage from "@assets/generated_images/luxury_villa_hero_background_244210db.png";

export default function Hero() {
  return (
    <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6">
            Find Your <span className="relative inline-block">
              Dream Home
              <span className="absolute bottom-0 left-0 w-full h-1 bg-gold"></span>
            </span>
          </h1>
          <p className="text-xl sm:text-2xl text-white/90 mb-4">
            with Rajshree Realty Group
          </p>
          <p className="text-lg text-white/80 mb-8 max-w-2xl mx-auto">
            Premium properties across Delhi, Dehradun, Lucknow, and Sultanpur
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button
              size="lg"
              className="bg-primary text-primary-foreground text-lg px-8 py-6"
              data-testid="button-explore-properties"
            >
              Explore Properties
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="bg-white/10 backdrop-blur-sm text-white border-white/30 hover:bg-white/20 text-lg px-8 py-6"
              data-testid="button-contact-us"
            >
              Contact Us
            </Button>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="flex flex-wrap items-center justify-center gap-6 text-white/90"
          >
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-gold" />
              <span className="text-sm">Trusted by 5000+ Families</span>
            </div>
            <div className="flex items-center gap-2">
              <Home className="w-5 h-5 text-gold" />
              <span className="text-sm">500+ Premium Properties</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-gold" />
              <span className="text-sm">4 Major Cities</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
