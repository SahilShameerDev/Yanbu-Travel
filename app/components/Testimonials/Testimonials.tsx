"use client";

import { useEffect, useState } from "react";
import PlaneIcon from "./PlaneIcon";
import styles from "./Testimonials.module.css";

const testimonials = [
  {
    name: "Johnny",
    place: "Thrissur",
    text: "Yanbu Travel provided exceptional service for my family trip to Kerala.",
  },
  {
    name: "Kumar",
    place: "Kochi",
    text: "The team at Yanbu Travel made our vacation unforgettable with their excellent service and attention to detail. Highly recommend for all travel needs!",
  },
];

const INTERVAL_MS = 8000;

export default function Testimonials() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, INTERVAL_MS);
    return () => clearInterval(id);
  }, []);

  return (
    <section className={styles.section}>
      {/* Dotted path + plane, behind everything */}
      <div className={styles.pathWrap} aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/testimonial-path.svg"
          alt=""
          className={styles.path}
        />
        <PlaneIcon className={styles.pathPlane} size="100%" />
      </div>

      <h2 className={styles.title}>
        <PlaneIcon className={styles.titlePlane} size="100%" />
        <span className={styles.titleText}>
          <span className={styles.dark}>Don’t Take</span>
          <span className={styles.teal}>Our Word</span>
          <span className={styles.teal}>For It</span>
        </span>
      </h2>

      <div className={styles.card}>
        <div
          className={styles.track}
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {testimonials.map((t, i) => (
            <figure
              key={t.name}
              className={styles.slide}
              aria-hidden={i !== index}
            >
              <figcaption className={styles.author}>
                <span className={styles.name}>{t.name}</span>
                <span className={styles.place}>{t.place}</span>
              </figcaption>
              <blockquote className={styles.quote}>{t.text}</blockquote>
              <div className={styles.stars} aria-label="5 out of 5 stars">
                ★★★★★
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
