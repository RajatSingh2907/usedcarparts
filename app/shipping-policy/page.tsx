import type { Metadata } from "next";

import PolicyPage from "@/components/sections/policies/PolicyPage";

export const metadata: Metadata = {
  title: "Shipping Policy | Parts Central of Texas",
  description:
    "Review Parts Central of Texas shipping, delivery, freight, lift gate, and secure payment information.",
};

const sections = [
  {
    title: "Shipping Information",
    body: [
      "Parts Central of Texas ships used OEM auto parts with options depending on part size, weight, destination, carrier availability, and the delivery details confirmed during your quote.",
    ],
  },
  {
    title: "Continental United States",
    body: [
      "Orders within the 48 contiguous United States may qualify for included shipping when confirmed in your quote or invoice. Residential and commercial deliveries may have different carrier requirements.",
    ],
  },
  {
    title: "Freight, Core, And Lift Gate",
    body: [
      "Shipping may be handled by licensed freight carriers such as FedEx Freight, UPS Freight, or similar logistics providers depending on part size and destination.",
      "If a lift gate is needed for unloading, request it before checkout so our team can confirm the best delivery option.",
    ],
  },
  {
    title: "Delivery Timing",
    body: [
      "Estimated delivery is typically shared during quoting. Many orders arrive within seven to eight business days after processing, but timing may vary because of freight scheduling, carrier delays, distance, or special handling.",
    ],
  },
  {
    title: "Special Shipping Considerations",
    body: [
      "Some parts require special packaging or carrier handling because of size, weight, fragile materials, or delivery location. We will communicate important shipping details before processing your order.",
    ],
  },
  {
    title: "Secure Payment Options",
    bullets: [
      "Payments are processed using 256-bit SSL encryption and industry-standard security protocols to protect your payment information during transmission.",
      "Major credit and debit card options may be accepted through certified payment gateways.",
      "Additional verification may be required for customer protection such as 3D Secure authentication and fraud prevention.",
    ],
  },
  {
    title: "Need Help With Shipping Or Payment?",
    body: [
      "For shipping, freight, tracking, or payment questions, contact admin.tx@partscentral.us or call (888) 528-3657.",
    ],
  },
];

export default function ShippingPolicyPage() {
  return (
    <PolicyPage
      eyebrow="Shipping"
      title="Shipping Policy"
      description="Delivery guidance for used OEM parts, freight items, secure payment, and order support."
      sections={sections}
    />
  );
}
