import { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { CheckCircle, Calendar, Users, Mail, Loader2, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { supabase } from "@/integrations/supabase/client";

interface BookingDetails {
  packageName: string;
  travelers: string;
  travelDate: string;
  customerEmail: string;
}

const BookingSuccess = () => {
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get("session_id");
  
  const [isLoading, setIsLoading] = useState(true);
  const [isVerified, setIsVerified] = useState(false);
  const [bookingDetails, setBookingDetails] = useState<BookingDetails | null>(null);

  useEffect(() => {
    const verifyPayment = async () => {
      if (!sessionId) {
        setIsLoading(false);
        return;
      }

      try {
        const { data, error } = await supabase.functions.invoke("verify-payment", {
          body: { sessionId },
        });

        if (error) throw error;

        if (data?.success) {
          setIsVerified(true);
          setBookingDetails({
            packageName: data.packageName || "Umrah Package",
            travelers: data.travelers || "1",
            travelDate: data.travelDate || "TBD",
            customerEmail: data.customerEmail || "",
          });
        }
      } catch (error) {
        console.error("Payment verification error:", error);
      } finally {
        setIsLoading(false);
      }
    };

    verifyPayment();
  }, [sessionId]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="py-20">
          <div className="container mx-auto px-4 text-center">
            <Loader2 className="w-12 h-12 animate-spin text-primary mx-auto mb-4" />
            <p className="text-muted-foreground">Verifying your payment...</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="max-w-lg mx-auto"
          >
            <Card className="border-border shadow-card text-center">
              <CardHeader className="pb-4">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                  className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4"
                >
                  <CheckCircle className="w-10 h-10 text-primary" />
                </motion.div>
                <CardTitle className="font-serif text-2xl text-foreground">
                  {isVerified ? "Booking Confirmed!" : "Payment Processing"}
                </CardTitle>
              </CardHeader>
              
              <CardContent className="space-y-6">
                {isVerified && bookingDetails ? (
                  <>
                    <p className="text-muted-foreground">
                      JazakAllah Khair! Your pilgrimage booking has been confirmed.
                      A confirmation email will be sent to your inbox shortly.
                    </p>
                    
                    <div className="bg-muted/50 rounded-lg p-4 space-y-3 text-left">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                          <CheckCircle className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Package</p>
                          <p className="font-medium text-foreground">{bookingDetails.packageName}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                          <Users className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Travelers</p>
                          <p className="font-medium text-foreground">{bookingDetails.travelers} Person(s)</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                          <Calendar className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Travel Date</p>
                          <p className="font-medium text-foreground">
                            {new Date(bookingDetails.travelDate).toLocaleDateString("en-US", {
                              weekday: "long",
                              year: "numeric",
                              month: "long",
                              day: "numeric",
                            })}
                          </p>
                        </div>
                      </div>
                      
                      {bookingDetails.customerEmail && (
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                            <Mail className="w-5 h-5 text-primary" />
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground">Confirmation sent to</p>
                            <p className="font-medium text-foreground">{bookingDetails.customerEmail}</p>
                          </div>
                        </div>
                      )}
                    </div>
                    
                    <div className="pt-4 space-y-3">
                      <Link to="/my-bookings">
                        <Button variant="gold" className="w-full" size="lg">
                          View My Bookings
                        </Button>
                      </Link>
                      <Link to="/">
                        <Button variant="outline" className="w-full" size="lg">
                          <Home className="w-4 h-4 mr-2" />
                          Return Home
                        </Button>
                      </Link>
                    </div>
                  </>
                ) : (
                  <>
                    <p className="text-muted-foreground">
                      Your payment is being processed. Please wait a moment while we confirm your booking.
                    </p>
                    <Link to="/">
                      <Button variant="outline" className="w-full" size="lg">
                        <Home className="w-4 h-4 mr-2" />
                        Return Home
                      </Button>
                    </Link>
                  </>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default BookingSuccess;
