import Image from "next/image";
import Link from "next/link";
import type { Destination } from "../../data/destinations";
import BookNowButton from "../BookNowButton";
import styles from "./DestinationCard.module.css";

export default function DestinationCard({ destination }: { destination: Destination }) {
  const { slug, name, tagline, image, summary, bestTime, duration } = destination;

  return (
    <article className={styles.card}>
      <div className={styles.imageWrap}>
        <Image src={image} alt={name} fill sizes="(min-width: 768px) 320px, 100vw" className={styles.image} />
      </div>
      <div className={styles.body}>
        <div>
          <h2 className={styles.name}>{name}</h2>
          <p className={styles.tagline}>{tagline}</p>
          <p className={styles.summary}>{summary}</p>
          <dl className={styles.facts}>
            <div>
              <dt>Ideal duration: </dt>
              <dd>{duration}</dd>
            </div>
            <div>
              <dt>Best time: </dt>
              <dd>{bestTime}</dd>
            </div>
          </dl>
        </div>
        <div className={styles.actions}>
          <Link href={`/destinations/${slug}`} className={styles.details}>
            View more details
          </Link>
          <BookNowButton destinationName={name} />
        </div>
      </div>
    </article>
  );
}
