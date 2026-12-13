import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import NavBar from "../../components/NavBar";
import Footer from "../../components/Footer";
import PageHero, { PageContent } from "../../components/PageHero";
import BookNowButton from "../../components/BookNowButton";
import { destinations, getDestination } from "../../data/destinations";
import styles from "./page.module.css";

export const instant = false;
type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return destinations.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const d = getDestination(slug);
  return d ? { title: `${d.name} | YANBU Travel`, description: d.summary } : {};
}

export default async function DestinationPage({ params }: Props) {
  const { slug } = await params;
  const d = getDestination(slug);
  if (!d) notFound();

  return (
    <>
      <NavBar />
      <PageHero title={d.name} subtitle={d.tagline} image={d.image} />
      <PageContent>
        <main className={styles.main}>
          <p className={styles.intro}>{d.intro}</p>

          <section className={styles.section}>
            <h2 className={styles.heading}>Must-visit attractions in {d.name}</h2>
            <ul className={styles.grid}>
              {d.attractions.map((a) => (
                <li key={a.name} className={styles.attraction}>
                  <h3>{a.name}</h3>
                  <p>{a.text}</p>
                </li>
              ))}
            </ul>
          </section>

          <section className={styles.snapshot}>
            <h2 className={styles.heading}>Travel snapshot</h2>
            <dl className={styles.facts}>
              <div>
                <dt>Best time to visit</dt>
                <dd>{d.bestTime}</dd>
              </div>
              <div>
                <dt>Ideal duration</dt>
                <dd>{d.duration}</dd>
              </div>
            </dl>
          </section>

          <section className={styles.closing}>
            <p>{d.closing}</p>
            <div className={styles.actions}>
              <BookNowButton destinationName={d.name} />
              <Link href="/destinations" className={styles.back}>
                All destinations
              </Link>
            </div>
          </section>
        </main>
        <Footer />
      </PageContent>
    </>
  );
}
