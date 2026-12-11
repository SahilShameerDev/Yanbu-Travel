import type { Metadata } from "next";
import PolicyPage from "../components/PolicyPage";
import type { PolicySection } from "../components/PolicyPage/placeholder";

export const metadata: Metadata = {
  title: "Refund & Cancellation Policy | Yanbu Travel",
  description:
    "Cancellation charges and refund timelines for Yanbu Travel bookings.",
};

const sections: PolicySection[] = [
  {
    heading: "Cancellation, No-Show & Early Departure",
    paragraphs: [
      "All cancellation requests must be submitted in writing via email or official WhatsApp from the primary booking contact. Cancellation charges apply from the date the written request is received:",
    ],
    list: [
      "30 days or more prior to arrival: 10% of the total package cost (or actual non-refundable supplier charges, whichever is higher)",
      "15 to 29 days prior to arrival: 25% of the total package cost",
      "7 to 14 days prior to arrival: 50% of the total package cost",
      "Less than 7 days prior to arrival: 100% cancellation charge (No Refund)",
      {
        label: "Peak Season Non-Refundable Window",
        text: "Bookings falling between 20th December and 5th January (or at select luxury/houseboat properties with strict no-refund policies) are strictly non-refundable once confirmed.",
      },
      {
        label: "No-Show & Early Departure",
        text: "No refund or credit will be provided for late arrivals, unused hotel nights, missed sightseeing/meals, no-shows, or early departure after the tour has commenced.",
      },
    ],
  },
  {
    heading: "Refund",
    list: [
      "Approved refunds are calculated after deducting applicable cancellation slabs, non-refundable hotel/vendor charges, and payment gateway/bank processing fees.",
      "Refunds will be credited strictly to the original payment source/account used during booking.",
      "Standard refund processing takes 10 to 15 working days depending on bank and partner hotel clearance timelines.",
    ],
  },
];

export default function Refund() {
  return (
    <PolicyPage
      title="Refund & Cancellation Policy"
      image="/images/refund_hero.jpg"
      alt="Refund and Cancellation Policy"
      sections={sections}
    />
  );
}
