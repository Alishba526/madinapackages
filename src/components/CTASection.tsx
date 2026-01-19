import { motion } from "framer-motion";
import { Phone, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const CTASection = () => {
  return (
    <section className="py-24 bg-secondary/50 relative overflow-hidden">
      <div className="absolute inset-0 pattern-islamic opacity-30" />
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center"
        >
          <span className="inline-block bg-gold/20 text-gold px-4 py-2 rounded-full text-sm font-medium mb-6">
            Limited Time Offer
          </span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
            Book Your Sacred Journey{" "}
            <span className="text-primary">Today</span>
          </h2>
          <p className="text-muted-foreground text-lg md:text-xl mb-10 max-w-2xl mx-auto">
            Get 15% off on all packages when you book before the end of this month.
            Limited slots available for Ramadan Umrah 2025.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="gold" size="xl" className="group">
              Book Your Package
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button variant="outline" size="xl" className="group">
              <Phone className="w-5 h-5 mr-2" />
              Call Us Now
            </Button>
          </div>

          {/* Trust Badges */}
          <div className="flex flex-wrap justify-center items-center gap-8 mt-12 pt-12 border-t border-border">
            <div className="text-center">
              <div className="text-2xl font-serif font-bold text-primary">IATA</div>
              <p className="text-xs text-muted-foreground">Certified Agent</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-serif font-bold text-primary">ATOL</div>
              <p className="text-xs text-muted-foreground">Protected</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-serif font-bold text-primary">ABTA</div>
              <p className="text-xs text-muted-foreground">Member</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-serif font-bold text-primary">5★</div>
              <p className="text-xs text-muted-foreground">Trustpilot</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
