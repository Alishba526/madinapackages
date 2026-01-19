import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Star, Clock, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";

const packages = [
  {
    title: "Basic Umrah",
    price: 1499,
    duration: "7 Days",
    rating: 4.7,
    popular: false,
    features: [
      "Return Flight Tickets",
      "3-Star Hotel in Makkah",
      "3-Star Hotel in Madinah",
      "Visa Processing",
      "Ground Transportation",
      "Guided Ziyarat Tours",
    ],
  },
  {
    title: "Premium Umrah",
    price: 2999,
    duration: "10 Days",
    rating: 4.9,
    popular: true,
    features: [
      "Business Class Flights",
      "4-Star Hotel in Makkah",
      "4-Star Hotel in Madinah",
      "Visa Processing",
      "Private Transportation",
      "Exclusive Ziyarat Tours",
      "24/7 Guide Assistance",
      "Laundry Service",
    ],
  },
  {
    title: "VIP Umrah",
    price: 4999,
    duration: "14 Days",
    rating: 5.0,
    popular: false,
    features: [
      "First Class Flights",
      "5-Star Luxury Hotel in Makkah",
      "5-Star Luxury Hotel in Madinah",
      "VIP Visa Processing",
      "Luxury Car Service",
      "Personal Guide",
      "Full Concierge Service",
      "All Meals Included",
    ],
  },
];

const PackagesSection = () => {
  return (
    <section id="packages" className="py-24 bg-background">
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
            Our Packages
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mt-3 mb-4">
            Choose Your Perfect{" "}
            <span className="text-primary">Journey</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Select from our carefully curated packages designed to provide a
            spiritually enriching experience for every budget.
          </p>
        </motion.div>

        {/* Packages Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {packages.map((pkg, index) => (
            <motion.div
              key={pkg.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card
                className={`relative h-full overflow-hidden transition-all duration-300 hover:shadow-card hover:-translate-y-2 ${
                  pkg.popular
                    ? "border-2 border-gold shadow-gold"
                    : "border border-border"
                }`}
              >
                {pkg.popular && (
                  <div className="absolute top-4 right-4 bg-gradient-gold text-foreground text-xs font-bold px-3 py-1 rounded-full">
                    Most Popular
                  </div>
                )}
                <CardHeader className="pb-4">
                  <div className="flex items-center gap-1 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < Math.floor(pkg.rating)
                            ? "text-gold fill-gold"
                            : "text-muted"
                        }`}
                      />
                    ))}
                    <span className="text-sm text-muted-foreground ml-2">
                      {pkg.rating}
                    </span>
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-foreground">
                    {pkg.title}
                  </h3>
                  <div className="flex items-center gap-4 text-muted-foreground text-sm mt-2">
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {pkg.duration}
                    </span>
                  </div>
                </CardHeader>
                <CardContent className="pb-6">
                  <div className="mb-6">
                    <span className="text-4xl font-serif font-bold text-foreground">
                      ${pkg.price}
                    </span>
                    <span className="text-muted-foreground">/person</span>
                  </div>
                  <ul className="space-y-3">
                    {pkg.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-3 text-foreground/80">
                        <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  <Link to="/packages" className="w-full">
                    <Button
                      variant={pkg.popular ? "gold" : "outline"}
                      className="w-full"
                      size="lg"
                    >
                      Book This Package
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PackagesSection;
