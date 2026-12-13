import Image from "next/image";
import Link from "next/link";
import Reveal from "../Reveal";
import styles from "./Services.module.css";

export default function Services() {
  return (
    <section className={styles.section} id="services">
      <Reveal>
        <h2 className={styles.title}>
          <span className={styles.bold}>SERVICES</span>
          <span className={styles.light}>WE PROVIDE</span>
        </h2>

        <div className={styles.cardWrap}>
          <div className={styles.imageWrap}>
            <Image
              src="/images/service_card.png"
              alt="Traveller walking toward a Kerala village"
              fill
              sizes="(max-width: 1100px) 100vw, 981px"
              className={styles.image}
            />
          </div>

          <div className={styles.card}>
            <h3 className={styles.cardTitle}>TOUR PACKAGES</h3>
            <p className={styles.cardText}>
              Explore Our Domestic Tour Packages For You.
            </p>
            <Link href="/destinations" className={styles.cardButton}>
              Book Now
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
