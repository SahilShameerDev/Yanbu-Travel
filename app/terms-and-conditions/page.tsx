import type { Metadata } from "next";
import PolicyPage from "../components/PolicyPage";
import type { PolicySection } from "../components/PolicyPage/placeholder";

export const metadata: Metadata = {
  title: "Terms & Conditions | Yanbu Travel",
  description:
    "The terms and conditions for booking Kerala land packages with Yanbu Travel.",
};

const intro = [
  "Welcome to YANBU Travel (yanbutravel.com). By submitting a booking request, paying a deposit, or confirming a Kerala land package with us, you agree to the following Terms & Conditions.",
];

const outro = [
  "For any questions regarding these Terms & Conditions, our 24/7 support team is always available to assist you before and during your journey.",
];

const sections: PolicySection[] = [
  {
    heading: "1. Booking",
    list: [
      {
        label: "Scope of Service",
        text: "YANBU Travel specializes exclusively in Kerala land packages, including hotel accommodations, houseboats, ground transportation, and sightseeing arrangements.",
      },
      {
        label: "Confirmation",
        text: "A booking is considered confirmed only after we receive the required advance deposit and issue a written booking confirmation/voucher.",
      },
      {
        label: "Accuracy of Details",
        text: "Guests must provide accurate full names, ages, contact details, and valid government-issued photo IDs (or passport details for international travelers) at the time of booking. Any errors resulting in supplier penalties or denied check-in will be borne by the guest.",
      },
      {
        label: "Itinerary Adjustments",
        text: "While we strive to follow the finalized itinerary strictly, YANBU Travel reserves the right to modify routes, schedules, or hotels to a similar category in the event of roadblocks, weather conditions, strikes, or unforeseen circumstances to ensure guest safety.",
      },
    ],
  },
  {
    heading: "2. Payments",
    list: [
      {
        label: "Advance Deposit",
        text: "A minimum advance payment of 50% of the total package cost is required at the time of booking to hold hotel rooms and vehicles on a confirmed basis.",
      },
      {
        label: "Balance Payment",
        text: "The remaining balance must be settled in full at least 15 days prior to the arrival date (or upon arrival, only if explicitly agreed in writing on your confirmation voucher).",
      },
      {
        label: "Last-Minute & Peak Season Bookings",
        text: "Bookings made within 15 days of travel, or during peak festive periods (such as 15th December to 15th January and major holidays), require 100% full advance payment at the time of confirmation.",
      },
      {
        label: "Exclusions",
        text: "Unless specified in your package inclusions, prices do not cover airfare/train tickets, monument/park entry fees, camera charges, personal expenses, tips, or optional activities.",
      },
    ],
  },
  {
    heading: "3. Payment Options",
    paragraphs: [
      "Payments can be made via Bank Transfer (NEFT/RTGS/IMPS), UPI, Credit/Debit Card, or Cash (subject to applicable Indian statutory cash transaction limits).",
      "All payments must be remitted free and clear of any bank charges or currency conversion fees. Any transaction or intermediary bank fees must be borne by the payer.",
    ],
  },
  {
    heading: "4. Cancellation, No-Show & Early Departure",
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
    heading: "5. Refund",
    list: [
      "Approved refunds are calculated after deducting applicable cancellation slabs, non-refundable hotel/vendor charges, and payment gateway/bank processing fees.",
      "Refunds will be credited strictly to the original payment source/account used during booking.",
      "Standard refund processing takes 10 to 15 working days depending on bank and partner hotel clearance timelines.",
    ],
  },
  {
    heading: "6. Passport and Visa",
    list: [
      "Since YANBU Travel provides Kerala land packages only, guests are solely responsible for holding a valid passport, Indian visa (e-Visa or regular visa), OCI card, or valid Indian government photo ID (Aadhaar, Voter ID, Driving License, or Passport) required for travel and hotel check-in.",
      "All foreign nationals must carry their original passport with a valid Indian visa at all times, as hotels and houseboats in Kerala require mandatory Form-C registration upon check-in.",
      "YANBU Travel is not liable for denied boarding, immigration delays, or hotel check-in refusal due to incomplete or invalid travel documents, and standard cancellation rules will apply in such cases.",
    ],
  },
  {
    heading: "7. Health",
    list: [
      "Guests must ensure they are medically fit to undertake the booked itinerary, including travel to high-altitude hill stations (such as Munnar or Wayanad) or boat transfers.",
      "Any pre-existing medical conditions, allergies, mobility restrictions, or special dietary needs must be disclosed at the time of booking so we can coordinate appropriate arrangements with our hotel partners.",
      "We strongly recommend carrying personal medications and holding comprehensive travel and medical insurance covering trip cancellation, medical emergencies, and personal belongings.",
    ],
  },
  {
    heading: "8. Arrival and Departure Policy",
    list: [
      {
        label: "Hotel Check-In & Check-Out",
        text: "Standard check-in time across most Kerala hotels and resorts is 1:00 PM / 2:00 PM, and check-out time is 11:00 AM / 12:00 Noon (Houseboats typically follow a 12:00 Noon check-in and 9:00 AM check-out). Early check-in or late check-out is subject to room availability and may incur additional charges payable directly at the hotel.",
      },
      {
        label: "Airport & Railway Transfers",
        text: "Arrival and departure transfers are arranged strictly according to the flight or train timings shared prior to travel. Guests must inform our 24/7 support team immediately in case of flight/train delays or schedule changes.",
      },
      {
        label: "Vehicle Usage",
        text: "Dedicated vehicles provided for your land package are strictly at your disposal according to the agreed itinerary and local duty hours. Additional detours, late-night usage beyond standard hours, or extra mileage outside the confirmed itinerary will attract additional charges.",
      },
    ],
  },
];

export default function TermsAndConditions() {
  return (
    <PolicyPage
      title="Terms & Conditions"
      image="/images/terms_hero.jpg"
      alt="Terms and Conditions"
      intro={intro}
      outro={outro}
      sections={sections}
    />
  );
}
