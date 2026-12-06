import type { Metadata } from "next";
import PolicyPage from "../components/PolicyPage";
import { loremSections } from "../components/PolicyPage/placeholder";

export const metadata: Metadata = {
  title: "Refund Policy | Yanbu Travel",
  description: "Yanbu Travel's refund and cancellation policy.",
};

export default function Refund() {
  return (
    <PolicyPage
      title="Refund Policy"
      image="/images/refund_hero.jpg"
      alt="Refund Policy"
      sections={loremSections}
    />
  );
}
