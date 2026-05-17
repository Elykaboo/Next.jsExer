import styles from "./about.module.css";

export default function About() {
  return (
    <div className={styles.root}>
      <div className={styles.decoRule} />

      <header className={styles.header}>
        <a href="/" className={styles.logoMark}>Kyle Adrian Liwanag</a>
        <nav className={styles.nav}>
          <a href="/" className={styles.navLink}>Work</a>
          <a href="/about" className={`${styles.navLink} ${styles.navLinkActive}`}>About</a>
          <a href="#" className={styles.navLink}>Contact</a>
        </nav>
      </header>

      <main className={styles.main}>
        <div className={styles.left}>
          <p className={styles.eyebrow}>About</p>
          <h1 className={styles.heading}>
            The story<br />
            <span className={styles.headingEm}>so far.</span>
          </h1>
          <p className={styles.intro}>
            This project is built with Next.js — a framework for crafting fast,
            scalable web experiences. Every detail is considered, every pixel
            placed with purpose.
          </p>
          <a href="/" className={styles.backLink}>Back to Home</a>
        </div>

        <div className={styles.right}>
          <div className={styles.card}>
            <p className={styles.cardLabel}>Stack</p>
            <p className={styles.cardTitle}>Next.js & TypeScript</p>
            <p className={styles.cardText}>
              Built on the App Router with full TypeScript support for robust,
              maintainable code.
            </p>
          </div>
          <div className={styles.card}>
            <p className={styles.cardLabel}>Design</p>
            <p className={styles.cardTitle}>Editorial Aesthetic</p>
            <p className={styles.cardText}>
              Ink-and-gold palette, serif typography, and deliberate spacing
              for a refined, memorable experience.
            </p>
          </div>
          <div className={styles.card}>
            <p className={styles.cardLabel}>Author</p>
            <p className={styles.cardTitle}>Kyle Adrian Liwanag</p>
            <p className={styles.cardText}>
              Crafting digital experiences with attention to craft, clarity,
              and a love for the details.
            </p>
          </div>
        </div>
      </main>

      <footer className={styles.footer}>
        <span className={styles.footerCopy}>© {new Date().getFullYear()} Kyle Adrian Liwanag</span>
        <span className={styles.footerPage}>About — 02</span>
      </footer>
    </div>
  );
}
