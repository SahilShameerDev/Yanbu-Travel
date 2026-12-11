import type { Metadata } from "next";
import PolicyPage from "../components/PolicyPage";
import type { PolicySection } from "../components/PolicyPage/placeholder";

export const metadata: Metadata = {
  title: "Privacy Policy | Yanbu Travel",
  description: "How Yanbu Travel collects, uses and protects your information.",
};

const intro = [
  "At YANBU Travel (yanbutravel.com), your privacy and peace of mind are just as important as your journey. Built on our core mission of guaranteed trust between YANBU Travel and our customers, we are committed to protecting your personal information and using it responsibly to deliver safe, hassle-free Kerala land packages.",
];

const sections: PolicySection[] = [
  {
    heading: "1. What personal information do we collect from website visitors?",
    paragraphs: [
      "When you browse yanbutravel.com, request a quote, or book a Kerala land package with us, we may collect the following information:",
    ],
    list: [
      {
        label: "Personal & Contact Details",
        text: "Full name, email address, phone/WhatsApp number, and residential address.",
      },
      {
        label: "Travel & Booking Preferences",
        text: "Travel dates, arrival/departure flight or train timings, number of travelers (including children’s ages), preferred hotel categories, dietary requirements, or special accessibility requests.",
      },
      {
        label: "Identification Documents (At Booking Confirmation)",
        text: "Government-issued photo IDs (such as Aadhaar, Voter ID, or Driving License for Indian nationals) or Passport and Indian Visa details (for international guests), as mandated by Kerala hotels, houseboats, and local authorities for check-in registration.",
      },
      {
        label: "Payment Information",
        text: "Transaction reference numbers and billing details required to confirm your booking and process invoices or refunds. (Note: We do not store your credit/debit card numbers or banking passwords on our website.)",
      },
      {
        label: "Technical Data",
        text: "Basic browser type, IP address, and cookie data to improve website performance and user experience.",
      },
    ],
  },
  {
    heading: "2. When do we collect information?",
    paragraphs: ["We collect information directly from you when you:"],
    list: [
      "Submit an inquiry or quote request form on yanbutravel.com.",
      "Contact our 24/7 support team via WhatsApp, phone call, or email.",
      "Confirm a hotel, houseboat, or Kerala land package booking with us.",
      "Subscribe to travel updates or respond to a customer feedback request.",
    ],
  },
  {
    heading: "3. How do we use your information?",
    paragraphs: [
      "We use your information strictly to plan, manage, and support your travel experience:",
    ],
    list: [
      {
        label: "Trip Planning & Bookings",
        text: "To prepare customized Kerala itineraries, reserve rooms with our partner hotels across Kerala, and arrange dedicated ground transportation.",
      },
      {
        label: "24/7 Customer Support",
        text: "To coordinate smooth airport/railway pickups, share driver and hotel vouchers, and assist you around the clock during your trip.",
      },
      {
        label: "Billing & Legal Compliance",
        text: "To generate invoices, process refunds, and fulfill mandatory guest registration rules required by hotels and tourism authorities.",
      },
      {
        label: "Service Improvement",
        text: "To respond promptly to inquiries and enhance our website and land package offerings.",
      },
    ],
  },
  {
    heading:
      "4. How can you opt out, remove or modify information you have provided to us?",
    paragraphs: ["You remain in full control of your personal data at all times:"],
    list: [
      {
        label: "Modify or Update Details",
        text: "If your travel dates, guest names, or contact details change, contact us via email or WhatsApp and we will promptly update your booking records.",
      },
      {
        label: "Opt Out of Communications",
        text: "You may opt out of receiving promotional messages or seasonal offers at any time by replying “STOP” on WhatsApp or emailing us directly.",
      },
      {
        label: "Request Data Deletion",
        text: "Once your trip is completed and statutory accounting or legal retention periods have passed, you may request that we permanently delete your personal contact records from our active database.",
      },
    ],
  },
  {
    heading: "5. Third Party Disclosures",
    paragraphs: [
      "We never sell, rent, or trade your personal information to outside marketers or unrelated third parties. We share your details strictly on a need-to-know basis with trusted partners involved in fulfilling your Kerala land package, including:",
    ],
    list: [
      {
        label: "Partner Hotels, Resorts & Houseboats",
        text: "To confirm room reservations and complete mandatory guest check-in records.",
      },
      {
        label: "Transport & Sightseeing Coordinators",
        text: "To arrange punctual pickups, transfers, and guided local tours.",
      },
      {
        label: "Payment Gateways & Banks",
        text: "To securely process your booking payments or refunds.",
      },
      {
        label: "Government or Law Enforcement Authorities",
        text: "Only when legally required under applicable Indian laws.",
      },
    ],
  },
  {
    heading: "6. Contact Us",
    paragraphs: [
      "If you have any questions regarding this Privacy Policy, or if you wish to access, update, or remove your personal data, please reach out to our 24/7 support team:",
    ],
    list: [
      { label: "Company Name", text: "YANBU Travel" },
      {
        label: "Website",
        links: [{ text: "www.yanbutravel.com", href: "https://www.yanbutravel.com" }],
      },
      {
        label: "Email",
        links: [{ text: "info@yanbutravel.com", href: "mailto:info@yanbutravel.com" }],
      },
      {
        label: "Phone / 24/7 WhatsApp",
        links: [
          { text: "+91 9496897798", href: "tel:+919496897798" },
          { text: "9496807798", href: "tel:+919496807798" },
        ],
      },
      {
        label: "Office Address",
        text: "Mathilakam, Thrissur District, Kerala, India - 680685",
      },
    ],
  },
];

export default function PrivacyPolicy() {
  return (
    <PolicyPage
      title="Privacy Policy"
      image="/images/privacy_hero.jpg"
      alt="Privacy Policy"
      intro={intro}
      sections={sections}
    />
  );
}
