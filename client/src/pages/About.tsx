import { motion } from "framer-motion";
import { Shield, Heart, Trophy, Target } from "lucide-react";
import teamImage from "@assets/generated_images/professional_real_estate_team_4fc64bbf.png";
import heroImage from "@assets/generated_images/luxury_villa_hero_background_244210db.png";

export default function About() {
  const values = [
    {
      icon: Shield,
      title: "Trust & Transparency",
      description: "We believe in honest dealings and transparent processes in every transaction.",
    },
    {
      icon: Heart,
      title: "Client-Centric",
      description: "Your satisfaction is our priority. We go the extra mile to meet your needs.",
    },
    {
      icon: Trophy,
      title: "Excellence",
      description: "We maintain the highest standards in property quality and service delivery.",
    },
    {
      icon: Target,
      title: "Innovation",
      description: "Leveraging technology and modern approaches to enhance your property journey.",
    },
  ];

  return (
    <div className="min-h-screen pt-16">
      <section className="relative h-[40vh] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-black/60" />
        </div>
        <div className="relative z-10 text-center text-white">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            About <span className="text-gold">Rajshree Realty Group</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-white/90"
          >
            Building Dreams, Creating Homes Since 1995
          </motion.p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Our <span className="text-gold">Story</span>
              </h2>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                Founded in 1995, Rajshree Realty Group has been at the forefront of premium real estate
                in North India. With over 30 years of excellence, we have helped more than 5,000 families
                find their dream homes across Delhi, Dehradun, Lucknow, and Sultanpur.
              </p>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                Our journey began with a simple vision: to make premium real estate accessible, transparent,
                and hassle-free. Today, we stand proud as one of the most trusted names in the industry,
                with a portfolio of over 500 premium properties.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                We don't just sell properties; we create lasting relationships and help you build your future.
                Every property in our portfolio is carefully selected to meet the highest standards of quality,
                location, and value.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="grid grid-cols-2 gap-4">
                <img
                  src={teamImage}
                  alt="Our Team"
                  className="rounded-md object-cover h-64 w-full"
                />
                <img
                  src={heroImage}
                  alt="Our Properties"
                  className="rounded-md object-cover h-64 w-full mt-8"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-gold text-white p-6 rounded-md shadow-lg">
                <div className="text-3xl font-bold">30+</div>
                <div className="text-sm">Years of Excellence</div>
              </div>
            </motion.div>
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
              Our <span className="text-gold">Values</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                  <value.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">{value.title}</h3>
                <p className="text-muted-foreground text-sm">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-primary rounded-lg p-12 text-center text-white">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Ready to Find Your Dream Home?
              </h2>
              <p className="text-lg text-white/90 mb-8">
                Let our experienced team help you discover the perfect property
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="/properties">
                  <button className="bg-gold hover:bg-gold-dark text-white px-8 py-3 rounded-md font-medium transition-colors" data-testid="button-browse-properties">
                    Browse Properties
                  </button>
                </a>
                <a href="/contact">
                  <button className="bg-white text-primary hover:bg-white/90 px-8 py-3 rounded-md font-medium transition-colors" data-testid="button-contact-team">
                    Contact Our Team
                  </button>
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
