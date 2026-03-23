import { serve } from "https://deno.land/std@0.190.0/http/server.ts";

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

interface DonationNotificationRequest {
  donorName: string;
  donorEmail: string;
  donorPhone: string;
  amount: string;
  donationType: string;
  message?: string;
}

const handler = async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { donorName, donorEmail, donorPhone, amount, donationType, message } = await req.json() as Omit<DonationNotificationRequest, 'adminEmail'>;
    const adminEmail = Deno.env.get("ADMIN_EMAIL");
    if (!adminEmail) throw new Error("ADMIN_EMAIL not configured");

    // Send email to admin
    const adminEmailRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: "Helping Hearts <onboarding@resend.dev>",
        to: [adminEmail],
        subject: `புதிய நன்கொடை - ${donorName} அவர்களிடமிருந்து ₹${amount || "N/A"}`,
        html: `
          <h1>புதிய நன்கொடை பெறப்பட்டது!</h1>
          <h2>நன்கொடையாளர் விவரங்கள்:</h2>
          <ul>
            <li><strong>பெயர்:</strong> ${donorName}</li>
            <li><strong>மின்னஞ்சல்:</strong> ${donorEmail || "N/A"}</li>
            <li><strong>தொலைபேசி:</strong> ${donorPhone}</li>
            <li><strong>தொகை:</strong> ₹${amount || "N/A"}</li>
            <li><strong>நன்கொடை வகை:</strong> ${donationType}</li>
            ${message ? `<li><strong>செய்தி:</strong> ${message}</li>` : ""}
          </ul>
          <p>நன்கொடையை உறுதிப்படுத்தவும்.</p>
        `,
      }),
    });

    const adminEmailData = await adminEmailRes.json();
    console.log("Admin email sent:", adminEmailData);

    // Send confirmation email to donor (only if email provided)
    let donorEmailData = null;
    if (donorEmail) {
      const donorEmailRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${RESEND_API_KEY}`,
        },
        body: JSON.stringify({
          from: "Helping Hearts <onboarding@resend.dev>",
          to: [donorEmail],
          subject: "நன்றி! உங்கள் நன்கொடை பெறப்பட்டது",
          html: `
            <h1>அன்புள்ள ${donorName},</h1>
            <p>உங்கள் நன்கொடைக்கு மிக்க நன்றி!</p>
            <h2>நன்கொடை விவரங்கள்:</h2>
            <ul>
              <li><strong>தொகை:</strong> ₹${amount || "N/A"}</li>
              <li><strong>நன்கொடை வகை:</strong> ${donationType}</li>
            </ul>
            <p>உங்கள் பெருந்தன்மையான நன்கொடை நமது குழந்தைகளுக்கும் முதியோர்களுக்கும் சிறந்த எதிர்காலத்தை அளிக்கும்.</p>
            <p>அன்புடன்,<br>Helping Hearts குழு</p>
          `,
        }),
      });
      donorEmailData = await donorEmailRes.json();
      console.log("Donor email sent:", donorEmailData);
    }

    return new Response(
      JSON.stringify({ 
        success: true, 
        adminEmail: adminEmailData, 
        donorEmail: donorEmailData 
      }),
      {
        status: 200,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  } catch (error: any) {
    console.error("Error sending donation notification:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
};

serve(handler);
