import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import Stripe from "https://esm.sh/stripe@18.5.0";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.57.2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

// Package price mapping
const PACKAGE_PRICES: Record<string, { priceId: string; name: string; amount: number }> = {
  "basic": { priceId: "price_1SqwWpDPo7POyYdTyr715lXA", name: "Umrah Basic Package", amount: 1499 },
  "premium": { priceId: "price_1SqwX8DPo7POyYdTOSGSVaYS", name: "Umrah Premium Package", amount: 2999 },
  "vip": { priceId: "price_1SqwXMDPo7POyYdTtm1D2kwO", name: "Umrah VIP Package", amount: 4999 },
};

const logStep = (step: string, details?: any) => {
  const detailsStr = details ? ` - ${JSON.stringify(details)}` : '';
  console.log(`[CREATE-CHECKOUT] ${step}${detailsStr}`);
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    logStep("Function started");

    const { packageType, travelers, travelDate, contactEmail, contactPhone, specialRequests } = await req.json();
    logStep("Request body parsed", { packageType, travelers, travelDate, contactEmail });

    if (!packageType || !PACKAGE_PRICES[packageType]) {
      throw new Error("Invalid package type");
    }

    const packageInfo = PACKAGE_PRICES[packageType];
    logStep("Package info retrieved", packageInfo);

    const supabaseClient = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_ANON_KEY") ?? ""
    );

    // Get authenticated user
    const authHeader = req.headers.get("Authorization");
    if (!authHeader) throw new Error("No authorization header provided");

    const token = authHeader.replace("Bearer ", "");
    const { data: userData, error: userError } = await supabaseClient.auth.getUser(token);
    
    if (userError || !userData.user) {
      throw new Error("User not authenticated");
    }
    
    const user = userData.user;
    logStep("User authenticated", { userId: user.id, email: user.email });

    const stripe = new Stripe(Deno.env.get("STRIPE_SECRET_KEY") || "", {
      apiVersion: "2025-08-27.basil",
    });

    // Check if customer exists
    const customers = await stripe.customers.list({ email: user.email!, limit: 1 });
    let customerId;
    if (customers.data.length > 0) {
      customerId = customers.data[0].id;
      logStep("Found existing customer", { customerId });
    }

    const origin = req.headers.get("origin") || "http://localhost:8080";

    // Create Stripe Checkout session
    const session = await stripe.checkout.sessions.create({
      customer: customerId,
      customer_email: customerId ? undefined : user.email!,
      line_items: [
        {
          price: packageInfo.priceId,
          quantity: travelers || 1,
        },
      ],
      mode: "payment",
      success_url: `${origin}/booking-success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/packages`,
      metadata: {
        user_id: user.id,
        package_type: packageType,
        package_name: packageInfo.name,
        travelers: String(travelers || 1),
        travel_date: travelDate,
        contact_email: contactEmail,
        contact_phone: contactPhone || "",
        special_requests: specialRequests || "",
      },
    });

    logStep("Checkout session created", { sessionId: session.id, url: session.url });

    // Create pending booking in database
    const adminClient = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? ""
    );

    const { error: bookingError } = await adminClient.from("bookings").insert({
      user_id: user.id,
      package_name: packageInfo.name,
      package_price: packageInfo.amount,
      traveler_count: travelers || 1,
      travel_date: travelDate,
      status: "pending",
      stripe_session_id: session.id,
      contact_email: contactEmail,
      contact_phone: contactPhone || null,
      special_requests: specialRequests || null,
    });

    if (bookingError) {
      logStep("Error creating booking", { error: bookingError });
    } else {
      logStep("Pending booking created");
    }

    return new Response(JSON.stringify({ url: session.url }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 200,
    });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    logStep("ERROR", { message: errorMessage });
    return new Response(JSON.stringify({ error: errorMessage }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 500,
    });
  }
});
