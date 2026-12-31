import React, { useState } from "react";
import SEO from "../../components/common/SEO.jsx";
import { trackPixelEvent } from "../../services/metaPixel.js";

const BUSINESS_EMAIL = "support@pariwesh.in";
const BUSINESS_PHONE = "+91 82099 03441";
const BUSINESS_WHATSAPP = "918209903441";
const BUSINESS_ADDRESS = "Ajmer Road, Jaipur, Rajasthan - 302021";

// Reusable Layout wrapper for static pages to ensure visual cohesion
const PageWrapper = ({ title, children }) => (
  <div className="max-w-4xl mx-auto px-6 py-16 sm:py-24 text-slate-800 text-left font-sans">
    <h1 className="text-3xl sm:text-5xl font-display font-medium text-textPrimary text-center mb-12 uppercase tracking-wide">
      {title}
    </h1>
    <div className="prose prose-slate max-w-full text-sm leading-relaxed text-textSecondary space-y-6">
      {children}
    </div>
  </div>
);

// 1. ABOUT US PAGE
export const About = () => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "About Pariwesh",
    description:
      "Handcrafted ethnic suit sets, cotton kurtis, and designer wear for women from Jaipur at PARIWESH.",
    publisher: {
      "@type": "Organization",
      name: "Pariwesh",
      url: "https://pariwesh.in",
    },
  };

  return (
    <PageWrapper title="Our Story">
      <SEO
        title="Our Story & Craftsmanship"
        description="Discover PARIWESH, based in Jaipur. We create comfortable, thoughtfully finished cotton suit sets, kurtis, and ethnic wear for everyday grace and festive celebrations."
        keywords="About Pariwesh, Jaipur ethnic wear, cotton suit sets, Indian kurtis, women ethnic boutique"
        structuredData={schema}
      />
      <div className="space-y-6">
        <p className="text-base text-textPrimary italic text-center font-serif max-w-2xl mx-auto mb-8 leading-relaxed">
          "PARIWESH was born in Jaipur out of love for breathable fabrics, clean
          finishing, and the timeless grace of Indian silhouettes."
        </p>
        <h3 className="text-lg font-serif font-bold text-textPrimary tracking-wide uppercase pt-4 border-b border-slate-100 pb-2">
          Our Philosophy
        </h3>
        <p>
          We believe traditional wear should feel as comfortable as it looks
          elegant. Every suit set, kurti, and co-ord set at PARIWESH is crafted
          from carefully selected fabrics—such as Pure Cotton 60x60, rayon
          blends, and festive silk weaves—and checked piece by piece before
          dispatch.
        </p>
        <h3 className="text-lg font-serif font-bold text-textPrimary tracking-wide uppercase pt-4 border-b border-slate-100 pb-2">
          From Jaipur to Your Wardrobe
        </h3>
        <p>
          Operating from {BUSINESS_ADDRESS}, we work closely with skilled
          tailors and craft communities to bring honest quality, fair pricing,
          and reliable pan-India delivery straight to your doorstep.
        </p>
      </div>
    </PageWrapper>
  );
};

// 2. CONTACT US PAGE
export const Contact = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const schema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact Pariwesh",
    description: "Reach PARIWESH customer support via WhatsApp, phone, or email.",
    mainEntity: {
      "@type": "Organization",
      name: "Pariwesh",
      telephone: "+918209903441",
      email: BUSINESS_EMAIL,
      address: {
        "@type": "PostalAddress",
        streetAddress: "Ajmer Road",
        addressLocality: "Jaipur",
        addressRegion: "Rajasthan",
        postalCode: "302021",
        addressCountry: "IN",
      },
    },
  };

  const handleInquirySubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      alert("Please enter your name and message before sending.");
      return;
    }
    trackPixelEvent("Contact", { content_name: "Customer Inquiry" });
    const text = `Hello PARIWESH!\nName: ${name.trim()}\nEmail: ${email.trim() || "Not provided"}\nMessage: ${message.trim()}`;
    window.open(
      `https://wa.me/${BUSINESS_WHATSAPP}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer",
    );
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <PageWrapper title="Contact Us">
      <SEO
        title="Contact Us - Customer Care & Support"
        description="Have sizing questions or need help with an order? Contact PARIWESH Jaipur on WhatsApp, phone, or email."
        keywords="Contact Pariwesh, support email, WhatsApp sizing help, Jaipur ethnic store"
        structuredData={schema}
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
        <div className="space-y-4">
          <h3 className="text-lg font-serif font-bold text-textPrimary tracking-wide uppercase">
            Customer Care
          </h3>
          <p className="text-sm">
            For size guidance, order updates, exchange requests, or bulk
            enquiries, please reach out to us directly.
          </p>
          <div className="text-xs space-y-2.5 pt-2 text-textSecondary tracking-wide">
            <p className="text-textPrimary font-sans">
              <strong>Email:</strong>{" "}
              <a
                href={`mailto:${BUSINESS_EMAIL}`}
                className="underline hover:text-[#8a1c14]"
              >
                {BUSINESS_EMAIL}
              </a>
            </p>
            <p className="text-textPrimary font-sans">
              <strong>Phone / WhatsApp:</strong>{" "}
              <a
                href={`https://wa.me/${BUSINESS_WHATSAPP}`}
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-[#8a1c14]"
              >
                {BUSINESS_PHONE}
              </a>
            </p>
            <p className="text-textPrimary font-sans">
              <strong>Address:</strong> {BUSINESS_ADDRESS}
            </p>
            <p>Hours: Mon – Sat | 10:00 AM – 7:00 PM IST</p>
          </div>
        </div>
        <form
          onSubmit={handleInquirySubmit}
          className="bg-slate-50 border border-slate-200/50 p-6 rounded-xl space-y-4 font-sans text-xs"
        >
          <h4 className="text-sm font-bold text-textPrimary uppercase tracking-wider">
            Message Us on WhatsApp
          </h4>
          <div className="space-y-3">
            <div>
              <label className="block font-bold text-textSecondary mb-1">
                NAME *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
                className="w-full border border-slate-200 p-2 rounded bg-white focus:outline-none focus:border-accent-gold"
              />
            </div>
            <div>
              <label className="block font-bold text-textSecondary mb-1">
                EMAIL (Optional)
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full border border-slate-200 p-2 rounded bg-white focus:outline-none focus:border-accent-gold"
              />
            </div>
            <div>
              <label className="block font-bold text-textSecondary mb-1">
                MESSAGE *
              </label>
              <textarea
                rows="3"
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Ask about sizes, fabric, delivery, or your order ID..."
                className="w-full border border-slate-200 p-2 rounded bg-white focus:outline-none focus:border-accent-gold"
              ></textarea>
            </div>
            <button
              type="submit"
              className="bg-[#8a1c14] text-white hover:bg-neutral-900 px-4 py-2.5 rounded font-bold uppercase tracking-widest text-[10px] w-full transition cursor-pointer"
            >
              Send on WhatsApp
            </button>
          </div>
        </form>
      </div>
    </PageWrapper>
  );
};

// 3. PRIVACY POLICY PAGE
export const PrivacyPolicy = () => (
  <PageWrapper title="Privacy Policy">
    <SEO
      title="Privacy Policy"
      description="Read PARIWESH's Privacy Policy to understand how we collect, use, and protect your personal information."
    />
    <div className="space-y-4 text-xs sm:text-sm">
      <p className="text-slate-500">Last updated: December 2026</p>
      <p>
        At PARIWESH (pariwesh.in), we respect your privacy and are committed to
        protecting your personal details.
      </p>
      <h3 className="text-sm font-serif font-bold text-textPrimary uppercase pt-2">
        Information We Collect
      </h3>
      <p>
        When you place an order or contact us, we collect only the details
        needed to fulfil your order: your name, phone number, email address, and
        shipping address. Online payments are processed securely through
        encrypted payment gateways (Razorpay); we never store your card or UPI
        PIN details.
      </p>
      <h3 className="text-sm font-serif font-bold text-textPrimary uppercase pt-2">
        How We Use Your Information
      </h3>
      <p>
        We use your information strictly to process orders, arrange courier
        delivery, send order/tracking updates, and assist with exchanges or
        returns. We do not sell or rent your personal data to third parties.
      </p>
      <h3 className="text-sm font-serif font-bold text-textPrimary uppercase pt-2">
        Contact for Privacy Requests
      </h3>
      <p>
        Address: {BUSINESS_ADDRESS} • Email: {BUSINESS_EMAIL} • Phone:{" "}
        {BUSINESS_PHONE}
      </p>
    </div>
  </PageWrapper>
);

// 4. TERMS & CONDITIONS
export const Terms = () => (
  <PageWrapper title="Terms & Conditions">
    <SEO
      title="Terms & Conditions"
      description="Read the Terms and Conditions for shopping on PARIWESH (pariwesh.in)."
    />
    <div className="space-y-4 text-xs sm:text-sm">
      <p className="text-slate-500">Last updated: December 2026</p>
      <p>
        By browsing or placing an order on <strong>pariwesh.in</strong>, you
        agree to the following terms and conditions.
      </p>
      <h3 className="text-sm font-serif font-bold text-textPrimary uppercase pt-2">
        Product Descriptions & Colours
      </h3>
      <p>
        We strive to photograph and describe every garment accurately. Minor
        variations in colour may occur due to studio lighting or screen
        brightness settings. Handcrafted and hand-printed pieces may carry
        subtle artisan variations.
      </p>
      <h3 className="text-sm font-serif font-bold text-textPrimary uppercase pt-2">
        Pricing & Orders
      </h3>
      <p>
        All prices are listed in Indian Rupees (INR). We reserve the right to
        cancel or refund an order in rare cases of stock unavailability or
        pricing errors.
      </p>
      <h3 className="text-sm font-serif font-bold text-textPrimary uppercase pt-2">
        Business Details
      </h3>
      <p>
        PARIWESH, {BUSINESS_ADDRESS} • Support: {BUSINESS_PHONE} •{" "}
        {BUSINESS_EMAIL}
      </p>
    </div>
  </PageWrapper>
);

// 5. SHIPPING POLICY
export const ShippingPolicy = () => (
  <PageWrapper title="Shipping Policy">
    <SEO
      title="Shipping & Delivery Policy"
      description="Check dispatch timelines, delivery times, and pan-India courier details at PARIWESH."
    />
    <div className="space-y-4 text-xs sm:text-sm">
      <p>
        We ship across India from our Jaipur studio ({BUSINESS_ADDRESS}) using
        trusted courier partners.
      </p>
      <h3 className="text-sm font-serif font-bold text-textPrimary uppercase pt-2">
        Dispatch & Delivery Timeline
      </h3>
      <p>
        Orders are dispatched within <strong>24 to 48 business hours</strong>{" "}
        after confirmation. Standard delivery takes{" "}
        <strong>3–7 business days</strong> depending on your city and pincode.
      </p>
      <h3 className="text-sm font-serif font-bold text-textPrimary uppercase pt-2">
        Shipping Charges & Tracking
      </h3>
      <p>
        Applicable shipping charges (if any) and free-shipping eligibility are
        clearly displayed at checkout before you place the order. Once
        dispatched, you will receive your tracking details via SMS/WhatsApp or
        email.
      </p>
    </div>
  </PageWrapper>
);

// 6. RETURN POLICY
export const ReturnPolicy = () => (
  <PageWrapper title="Return & Exchange Policy">
    <SEO
      title="Return, Exchange & Refund Policy"
      description="Read our 7-day easy exchange and return policy, eligibility rules, and refund timeline at PARIWESH."
    />
    <div className="space-y-4 text-xs sm:text-sm">
      <p>
        We want you to love your outfit! You can request a{" "}
        <strong>size exchange or return within 7 days of delivery</strong>.
      </p>
      <h3 className="text-sm font-serif font-bold text-textPrimary uppercase pt-2">
        Eligibility Conditions
      </h3>
      <p>
        Items must be unused, unwashed, with all original tags and packaging
        intact. For damaged or wrong items received, please share a short
        unboxing video on WhatsApp ({BUSINESS_PHONE}) within 24 hours of
        delivery.
      </p>
      <h3 className="text-sm font-serif font-bold text-textPrimary uppercase pt-2">
        Refund Process & Timeline
      </h3>
      <p>
        Once the returned item passes our quality check, prepaid order refunds
        are processed to the original payment method within{" "}
        <strong>3–5 business days</strong>. For Cash on Delivery (COD) orders,
        refunds are transferred via UPI or bank account after confirmation.
      </p>
    </div>
  </PageWrapper>
);

// 7. CANCELLATION POLICY
export const CancellationPolicy = () => (
  <PageWrapper title="Cancellation Policy">
    <SEO
      title="Order Cancellation Policy"
      description="How to cancel or modify your order before dispatch at PARIWESH."
    />
    <div className="space-y-4 text-xs sm:text-sm">
      <p>
        Orders can be cancelled before they are dispatched from our Jaipur
        warehouse. Once an order is shipped, cancellation is not possible,
        though you can request a return or exchange after delivery as per our
        Return Policy.
      </p>
      <h3 className="text-sm font-serif font-bold text-textPrimary uppercase pt-2">
        How to Cancel
      </h3>
      <p>
        Message us on WhatsApp at <strong>{BUSINESS_PHONE}</strong> or email{" "}
        <strong>{BUSINESS_EMAIL}</strong> with your Order ID to cancel quickly.
        Prepaid cancelled orders are refunded within 3–5 business days.
      </p>
    </div>
  </PageWrapper>
);
