import Image from "next/image";
import Reveal from "../Reveal";
import styles from "./About.module.css";

export default function About() {
  return (
    <section className={styles.section} id="about">
      {/* Row 1: image left, text right. Slides in from the left */}
      <Reveal direction="left">
        <div className={styles.row}>
          <div className={styles.imageWrap}>
            <Image
              src="/images/about_img1.png"
              alt="Yanbu Travel office interior"
              fill
              sizes="(max-width: 768px) 100vw, 640px"
              className={styles.image}
            />
          </div>
          <div className={styles.text}>
            <h2 className={styles.title}>
              <span className={styles.dark}>Experience Unmatched </span>
              <span className={styles.teal}>Travel Services</span>
            </h2>
            <p className={styles.para}>
              At Yanbu Travel, we offer exceptional travel solutions with over
              17 years of experience. Our services include domestic hotel
              bookings, tour packages and passport assistance tailored to your
              needs.
            </p>
          </div>
        </div>
      </Reveal>

      {/* Row 2: text left, image right. Slides in from the right */}
      <Reveal direction="right">
        <div className={`${styles.row} ${styles.reverse}`}>
          <div className={styles.imageWrap}>
            <Image
              src="/images/about_img2.png"
              alt="Street in Kerala with local shops"
              fill
              sizes="(max-width: 768px) 100vw, 640px"
              className={styles.image}
            />
          </div>
          <div className={styles.text}>
            <h2 className={styles.title}>
              <span className={styles.dark}>Your Trusted </span>
              <span className={styles.teal}>Travel Partner</span>
            </h2>
            <p className={styles.para}>
              Located in Mathilakam, Thrissur, Kerala, our dedicated team
              guarantees quality service. Contact us for personalized travel
              solutions that ensure a memorable journey for every traveler
              seeking adventure and exploration.
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
