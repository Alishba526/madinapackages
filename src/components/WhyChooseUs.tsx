import { motion } from "framer-motion";
import { Shield, Award, Heart, Clock } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Licensed & Certified",
    description: "Officially licensed by Saudi Ministry of Hajj with all certifications in place.",
  },
  {
    icon: Award,
    title: "15+ Years Experience",
    description: "Trusted by thousands of pilgrims with an impeccable track record.",
  },
  {
    icon: Heart,
    title: "Personalized Care",
    description: "Every pilgrim receives individual attention and care throughout their journey.",
  },
  {
    icon: Clock,
    title: "Best Price Guarantee",
    description: "Competitive pricing without compromising on quality or comfort.",
  },
];

const WhyChooseUs = () => {
  return (
    <section id="about" className="py-24 bg-gradient-emerald relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute inset-0 pattern-islamic opacity-20" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-gold font-medium text-sm uppercase tracking-wider">
              Why Choose Us
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-primary-foreground mt-3 mb-6">
              Your Trusted Partner for a{" "}
              <span className="text-gold">Blessed Journey</span>
            </h2>
            <p className="text-primary-foreground/80 text-lg mb-8 leading-relaxed">
              With over 15 years of experience in organizing Umrah and Hajj trips,
              we understand the spiritual significance of this journey. Our
              dedicated team ensures that every aspect of your pilgrimage is
              handled with care and professionalism.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-gold/20 flex items-center justify-center">
                  <span className="text-3xl font-serif font-bold text-gold">50K</span>
                </div>
                <div>
                  <p className="text-primary-foreground font-semibold">Happy Pilgrims</p>
                  <p className="text-primary-foreground/60 text-sm">Worldwide</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-gold/20 flex items-center justify-center">
                  <span className="text-3xl font-serif font-bold text-gold">4.9</span>
                </div>
                <div>
                  <p className="text-primary-foreground font-semibold">Average Rating</p>
                  <p className="text-primary-foreground/60 text-sm">From Reviews</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Content - Features Grid */}
          <div className="grid sm:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-primary-foreground/10 backdrop-blur-sm rounded-2xl p-6 border border-primary-foreground/20 hover:bg-primary-foreground/15 transition-colors"
              >
                <div className="w-12 h-12 bg-gold rounded-xl flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-foreground" />
                </div>
                <h3 className="font-serif text-lg font-bold text-primary-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-primary-foreground/70 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
