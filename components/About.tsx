import { brand } from "../data/brand";
import AboutVideo from "./AboutVideo";
import ScrollReveal from "./ScrollReveal";
import styles from "./About.module.css";

export default function About() {
  const paragraphs = brand.about.split("\n");

  return (
    <section id="about" className={styles.aboutSection}>
      <div className={`container ${styles.container}`}>
        <div className={styles.videoColumn}>
          <ScrollReveal direction="right" className={styles.videoFrame}>
            <AboutVideo />
          </ScrollReveal>
        </div>
        <div className={styles.textContent}>
          <ScrollReveal direction="up" delay={0.1}>
            <p className={styles.eyebrow}>Our story</p>
            <h2 className="section-title text-gradient" style={{ textAlign: "left", margin: 0 }}>About Us</h2>
          </ScrollReveal>
          {paragraphs.map((paragraph, index) => (
            <ScrollReveal key={paragraph} direction="up" delay={0.2 + index * 0.1}>
              <p className={styles.paragraph}>{paragraph}</p>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
