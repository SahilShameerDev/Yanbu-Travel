import type { Metadata } from "next";
import PolicyPage from "../components/PolicyPage";
import AboutCards from "../components/AboutCards";

export const metadata: Metadata = {
  title: "About Us | Yanbu Travel",
  description:
    "Yanbu Travel is a specialist in curated Kerala land packages with hotel tie-ups across Kerala.",
};

const intro = [
  "Welcome to YANBU Travel, your dedicated specialist for curated Kerala land packages. With strong hotel tie-ups across all of Kerala, we craft seamless ground experiences—from misty hill stations to serene backwaters—tailored to your comfort and budget.",
];

export default function About() {
  return (
    <PolicyPage
      title="About YANBU Travel"
      image="/images/about_hero.jpg"
      alt="About YANBU Travel"
      intro={intro}
      leadIntro
    >
      <AboutCards
        vision="To deliver completely hassle-free, safe travel for every guest exploring God’s Own Country."
        mission="Guaranteed trust between YANBU Travel and our customers—backed by 24/7 support, transparent pricing, and curated Kerala hotel partnerships."
      />
    </PolicyPage>
  );
}
