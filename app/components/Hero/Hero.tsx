import Image from "next/image";
import styles from "./Hero.module.css";

type Props = {
  image?: string;
  alt?: string;
  title?: string;
  compact?: boolean;
};

export default function Hero({
  image = "/images/hero.jpg",
  alt = "Tea plantation with houses in the hills",
  title,
  compact = false,
}: Props) {
  return (
    <section className={`${styles.hero} ${compact ? styles.compact : ""}`}>
      <Image
        src={image}
        alt={alt}
        fill
        priority
        sizes="100vw"
        className={styles.image}
      />
      <div className={styles.overlay} />
      {title && <h1 className={styles.title}>{title}</h1>}
    </section>
  );
}
