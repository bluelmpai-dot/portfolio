import Link from "next/link";
import { site } from "@/data/site";
import { LocalTime } from "./LocalTime";
import styles from "./Footer.module.css";

const PAGES = [
  { href: "/work", label: "Work" },
  { href: "/playground", label: "Playground" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];
const SOCIALS = site.socials.flatMap((group) => group.links);

/**
 * A quiet footer, like Apple's: the name and what I do, the pages and where else to find me, then a
 * hairline over the copyright, my local time and a way back up.
 */
export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <p className={styles.name}>{site.name}</p>
            <p>
              {site.title} · {site.location}
            </p>
          </div>

          <nav className={styles.column} aria-labelledby="footer-pages">
            <h2 id="footer-pages" className={styles.heading}>
              Pages
            </h2>
            <ul>
              {PAGES.map((page) => (
                <li key={page.href}>
                  <Link href={page.href}>{page.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <section className={styles.column} aria-labelledby="footer-elsewhere">
            <h2 id="footer-elsewhere" className={styles.heading}>
              Elsewhere
            </h2>
            <ul>
              {SOCIALS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} target="_blank" rel="noreferrer">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className={styles.bottom}>
          <p>
            © {new Date().getFullYear()} {site.name} · {site.location} <LocalTime timeZone={site.timeZone} />
          </p>
          <a href="#main" className={styles.backLink}>
            <span className={styles.backUp}>Back to top ↑</span>
            <span className={styles.backAcross}>Back to start ←</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
