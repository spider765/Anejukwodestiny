import emailjs from "@emailjs/browser";

// =========================
// ✅ UPDATE THESE — get them from emailjs.com dashboard
// =========================
const SERVICE_ID = "service_iozb0cb";
const TEMPLATE_ID = "template_tpkthf7";
const PUBLIC_KEY = "4wW_PbgXj0s7A72FC";

export const sendEmail = async (data) => {
  // Basic validation before firing the request
  if (!data?.name?.trim() || !data?.email?.trim() || !data?.message?.trim()) {
    throw new Error("Please fill in all fields before transmitting.");
  }

  try {
    const response = await emailjs.send(
      SERVICE_ID,
      TEMPLATE_ID,
      {
        name: data.name,
        email: data.email,
        message: data.message,
      },
      { publicKey: PUBLIC_KEY }
    );

    if (response.status === 200) {
      return { status: 200, message: "Signal received. Expect a response soon." };
    }

    throw new Error("Unexpected response from transmission server.");
  } catch (err) {
    console.error("Email transmission failed:", err);
    throw new Error(
      err?.text || err?.message || "Transmission failed. Try again or use a direct channel."
    );
  }
};
