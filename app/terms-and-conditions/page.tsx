import type { Metadata } from "next";
import PolicyPage from "../components/PolicyPage";
import { loremSections } from "../components/PolicyPage/placeholder";

export const metadata: Metadata = {
  title: "Terms & Conditions | Yanbu Travel",
  description: "The terms and conditions for using Yanbu Travel services.",
};

export default function Terms() {
  return (
    <PolicyPage
      title="Terms & Conditions"
      image="/images/terms_hero.jpg"
      alt="Terms and Conditions"
      sections={loremSections}
    />
  );
}
