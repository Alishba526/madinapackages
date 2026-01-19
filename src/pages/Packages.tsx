import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Star, Clock, CheckCircle, Users, Calendar, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

const packages = [
  {
    id: "basic",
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
    id: "premium",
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
    id: "vip",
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

const Packages = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [selectedPackage, setSelectedPackage] = useState<typeof packages[0] | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  // Form state
  const [travelers, setTravelers] = useState(1);
  const [travelDate, setTravelDate] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [specialRequests, setSpecialRequests] = useState("");

  const handleBookNow = (pkg: typeof packages[0]) => {
    if (!user) {
      toast({
        title: "Login Required",
        description: "Please sign in to book a package.",
        variant: "destructive",
      });
      navigate("/auth");
      return;
    }
    
    setSelectedPackage(pkg);
    setContactEmail(user.email || "");
    setIsDialogOpen(true);
  };

  const handleSubmitBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPackage) return;
    
    setIsLoading(true);

    try {
      const { data, error } = await supabase.functions.invoke("create-checkout", {
        body: {
          packageType: selectedPackage.id,
          travelers,
          travelDate,
          contactEmail,
          contactPhone,
          specialRequests,
        },
      });

      if (error) throw error;
      
      if (data?.url) {
        window.location.href = data.url;
      }
    } catch (error) {
      console.error("Booking error:", error);
      toast({
        title: "Booking Failed",
        description: "There was an error processing your booking. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="py-20">
        <div className="container mx-auto px-4">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <span className="text-gold font-medium text-sm uppercase tracking-wider">
              Our Packages
            </span>
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mt-3 mb-4">
              Choose Your Perfect{" "}
              <span className="text-primary">Journey</span>
            </h1>
            <p className="text-muted-foreground text-lg">
              Select from our carefully curated packages designed to provide a
              spiritually enriching experience for every budget.
            </p>
          </motion.div>

          {/* Packages Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {packages.map((pkg, index) => (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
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
                        ${pkg.price.toLocaleString()}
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
                    <Button
                      variant={pkg.popular ? "gold" : "outline"}
                      className="w-full"
                      size="lg"
                      onClick={() => handleBookNow(pkg)}
                    >
                      Book This Package
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </main>

      {/* Booking Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="font-serif text-xl">
              Book {selectedPackage?.title}
            </DialogTitle>
            <DialogDescription>
              Complete your booking details below. You'll be redirected to secure payment.
            </DialogDescription>
          </DialogHeader>
          
          <form onSubmit={handleSubmitBooking} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="travelers">
                  <Users className="w-4 h-4 inline mr-1" />
                  Travelers
                </Label>
                <Input
                  id="travelers"
                  type="number"
                  min={1}
                  max={10}
                  value={travelers}
                  onChange={(e) => setTravelers(parseInt(e.target.value) || 1)}
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="travelDate">
                  <Calendar className="w-4 h-4 inline mr-1" />
                  Travel Date
                </Label>
                <Input
                  id="travelDate"
                  type="date"
                  value={travelDate}
                  onChange={(e) => setTravelDate(e.target.value)}
                  min={new Date().toISOString().split("T")[0]}
                  required
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="contactEmail">Contact Email</Label>
              <Input
                id="contactEmail"
                type="email"
                value={contactEmail}
                onChange={(e) => setContactEmail(e.target.value)}
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="contactPhone">Phone Number (Optional)</Label>
              <Input
                id="contactPhone"
                type="tel"
                value={contactPhone}
                onChange={(e) => setContactPhone(e.target.value)}
                placeholder="+1 (234) 567-8900"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="specialRequests">Special Requests (Optional)</Label>
              <Textarea
                id="specialRequests"
                value={specialRequests}
                onChange={(e) => setSpecialRequests(e.target.value)}
                placeholder="Dietary requirements, accessibility needs, etc."
                rows={3}
              />
            </div>
            
            <div className="bg-muted/50 rounded-lg p-4">
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Total Amount</span>
                <span className="text-2xl font-serif font-bold text-foreground">
                  ${((selectedPackage?.price || 0) * travelers).toLocaleString()}
                </span>
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                {travelers} traveler{travelers > 1 ? "s" : ""} × ${selectedPackage?.price.toLocaleString()}
              </p>
            </div>
            
            <Button
              type="submit"
              variant="gold"
              className="w-full"
              size="lg"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Processing...
                </>
              ) : (
                "Proceed to Payment"
              )}
            </Button>
          </form>
        </DialogContent>
      </Dialog>
      
      <Footer />
    </div>
  );
};

export default Packages;
