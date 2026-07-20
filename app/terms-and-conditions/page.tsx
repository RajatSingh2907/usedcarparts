import type { Metadata } from "next";

import PolicyPage from "@/components/sections/policies/PolicyPage";

export const metadata: Metadata = {
  title: "Terms and Conditions | Parts Central of Texas",
  description:
    "Read the website, order, fitment, payment, shipping, warranty, and liability terms for Parts Central of Texas.",
};

const sections = [
  {
    title: "Agreement To Terms",
    body: [
      "By accessing this website, requesting a quote, placing an order, or purchasing from Parts Central of Texas, you agree to these Terms and Conditions. If you do not agree, please do not use the site or submit an order.",
    ],
  },
  {
    title: "Use Of Website",
    body: [
      "You must be at least 18 years old to use this site or purchase parts. You agree not to misuse the site, interfere with site operations, attempt unauthorized access, or use the site in violation of applicable laws.",
    ],
  },
  {
    title: "Products And Fitment Accuracy",
    body: [
      "We supply used OEM auto parts sourced from licensed automotive recyclers and suppliers. Parts are inspected prior to shipment. Customers are responsible for confirming compatibility using vehicle information such as VIN, make, model, and year before completing a purchase. Our support team is available to assist with compatibility verification.",
    ],
  },
  {
    title: "Orders And Payments",
    bullets: [
      "Prices are listed in U.S. dollars and may change without notice.",
      "Orders must be paid in full before shipment unless otherwise stated in writing.",
      "Prices, availability, and specifications may change without notice.",
      "Customers will receive order confirmation and payment details prior to shipment.",
    ],
  },
  {
    title: "Shipping And Delivery",
    bullets: [
      "Orders are typically processed within 1–3 business days after payment confirmation.",
      "Estimated delivery time is generally 7–9 business days depending on location and availability.",
      "Delivery timelines are estimates and not guaranteed.",
      "Customers will be notified of significant shipping delays when applicable."
    ],
  },
  {
    title: "Returns, Refunds, And Warranty",
    bullets: [  
      "Engines and transmissions include a 90-day limited warranty from delivery.",
      "Returns may be requested within 15 days of delivery, subject to authorization and applicable conditions.",
      "Smaller parts may include a 30-day limited warranty depending on part type.",
      "Extended warranty options may be available for select products.",
      "Warranty applies only to the purchased part and does not include labor or installation costs."
    ],
  },
  {
    title: "Limitation Of Liability",
    body: [
      "To the fullest extent permitted by law, Parts Central of Texas is not liable for indirect, incidental, consequential, or labor-related costs arising from the purchase, installation, or use of any part.",
    ],
  },
  {
    title: "Intellectual Property",
    body: [
      "Text, images, layout, logos, and other site materials belong to Parts Central of Texas or its licensors and may not be copied, reproduced, or distributed without permission.",
    ],
  },
  {
    title: "Contact Us",
    body: [
      "For questions about these terms, email admin.tx@partscentral.us or call (888) 528-3657.",
    ],
  },
];

export default function TermsAndConditionsPage() {
  return (
    <PolicyPage
      eyebrow="Terms"
      title="Terms and Conditions"
      description="The terms that apply when you use this website, request a quote, place an order, or buy used OEM auto parts."
      sections={sections}
    />
  );
}
