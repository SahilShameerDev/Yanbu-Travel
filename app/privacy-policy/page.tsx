import type { Metadata } from "next";
import PolicyPage from "../components/PolicyPage";
import { loremSections } from "../components/PolicyPage/placeholder";

export const metadata: Metadata = {
  title: "Privacy Policy | Yanbu Travel",
  description: "How Yanbu Travel collects and uses your information.",
};

export default function PrivacyPolicy() {
  return (
    <PolicyPage
      title="Privacy Policy"
      image="/images/privacy_hero.jpg"
      alt="Privacy Policy"
      sections={loremSections}
    />
  );
}
