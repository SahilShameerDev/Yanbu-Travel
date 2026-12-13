import type { Metadata } from "next";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import PageHero, { PageContent } from "../components/PageHero";
import DestinationCard from "../components/DestinationCard";
import { destinations } from "../data/destinations";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Destinations | YANBU Travel",
  description: "Munnar, Alleppey and Wayanad packages from YANBU Travel.",
};

export default function DestinationsPage() {
  return (
    <>
      <NavBar />
      <PageHero title="Our destinations"  image="/images/destination_hero.jpg" />
      <PageContent>
        <main className={styles.list}>
          {destinations.map((d) => (
            <DestinationCard key={d.slug} destination={d} />
          ))}
        </main>
        <Footer />
      </PageContent>
    </>
  );
}
