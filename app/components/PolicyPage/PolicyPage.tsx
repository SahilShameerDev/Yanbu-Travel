import NavBar from "../NavBar";
import Hero from "../Hero";
import Footer from "../Footer";
import type { PolicySection } from "./placeholder";
import styles from "./PolicyPage.module.css";

type Props = {
  title: string;
  image: string;
  alt: string;
  sections: PolicySection[];
};

export default function PolicyPage({ title, image, alt, sections }: Props) {
  return (
    <main>
      <NavBar />
      <Hero image={image} alt={alt} title={title} compact />

      {/* Slides up over the pinned hero, like the homepage */}
      <div className={styles.wrapper}>
        <article className={styles.content}>
          {sections.map((section) => (
            <section key={section.heading} className={styles.block}>
              <h2 className={styles.heading}>{section.heading}</h2>
              {section.paragraphs?.map((text, i) => (
                <p key={i} className={styles.para}>
                  {text}
                </p>
              ))}
              {section.list && (
                <ul className={styles.list}>
                  {section.list.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </article>
        <Footer />
      </div>
    </main>
  );
}
