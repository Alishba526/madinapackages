import { motion } from "framer-motion";
import { Plane, Hotel, Bus, FileCheck, HeadphonesIcon, BookOpen } from "lucide-react";

const services = [
  {
    icon: Plane,
    title: "Flight Booking",
    description: "Premium airline partnerships ensuring comfortable travel with flexible booking options.",
  },
  {
    icon: Hotel,
    title: "Hotel Accommodation",
    description: "Handpicked hotels steps away from Haram, offering comfort and convenience.",
  },
  {
    icon: Bus,
    title: "Ground Transport",
    description: "Luxury coaches and private vehicles for all your transportation needs.",
  },
  {
    icon: FileCheck,
    title: "Visa Processing",
    description: "Hassle-free visa processing with our dedicated team handling all documentation.",
  },
  {
    icon: HeadphonesIcon,
    title: "24/7 Support",
    description: "Round-the-clock assistance from our experienced support team.",
  },
  {
    icon: BookOpen,
    title: "Spiritual Guidance",
    description: "Knowledgeable guides to help you perform rituals correctly and understand their significance.",
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-24 bg-secondary/50 pattern-islamic">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-gold font-medium text-sm uppercase tracking-wider">
            Our Services
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mt-3 mb-4">
            Complete <span className="text-primary">Care</span> for Your Journey
          </h2>
          <p className="text-muted-foreground text-lg">
            From the moment you book until you return home, we take care of
            every detail of your pilgrimage.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group"
            >
              <div className="bg-card rounded-2xl p-8 h-full shadow-soft hover:shadow-card transition-all duration-300 hover:-translate-y-2">
                <div className="w-16 h-16 bg-gradient-emerald rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <service.icon className="w-8 h-8 text-primary-foreground" />
                </div>
                <h3 className="font-serif text-xl font-bold text-foreground mb-3">
                  {service.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
