import Image from "next/image";
import Link from "next/link";
import { Caveat } from "next/font/google";
import { site } from "@/data/site";
import { AsciiTotem } from "./AsciiTotem";
import { LocalTime } from "./LocalTime";
import styles from "./Footer.module.css";

const handwriting = Caveat({ subsets: ["latin"], weight: ["500"], display: "swap" });

const menu = [
  { href: "/", label: "Home" },
  { href: "/#work", label: "Work" },
  { href: "/playground", label: "Playground" },
  { href: "/about", label: "About me" },
];

const contact = [
  { href: `mailto:${site.email}`, label: "Email" },
  ...site.socials.flatMap((group) => group.links).filter((link) => link.label !== "Tinto"),
];

/**
 * Closing scene: a handwritten quote over the Inception totem spinning in text characters,
 * then the menu and contact columns, a credit line, and the name set huge and cropped.
 */
export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.stage}>
        <blockquote className={`${handwriting.className} ${styles.quote}`}>
          <p>
            &ldquo;Design is not just what it looks like and feels like.
            <br />
            Design is how it works.&rdquo;
          </p>
          <cite>— Steve Jobs</cite>
        </blockquote>
        <AsciiTotem className={styles.totem} />
      </div>

      {/* The "contact" links in the nav and hero land here. */}
      <div id="contact" className={`container ${styles.columns}`}>
        <Link href="/" className={styles.logo} aria-label={`${site.name}, home`}>
          <Image src="/avatar.png" alt="" width={96} height={96} className={styles.logoImage} />
        </Link>

        <nav className={styles.group} aria-labelledby="footer-menu">
          <h2 id="footer-menu" className={styles.caption}>
            Menu
          </h2>
          <ul>
            {menu.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={styles.link}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav className={styles.group} aria-labelledby="footer-contact">
          <h2 id="footer-contact" className={styles.caption}>
            Contact
          </h2>
          <ul>
            {contact.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={styles.link}
                  {...(item.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <p className={`container ${styles.credit}`}>
        <span>Designed and built by {site.name}</span>
        <span aria-hidden="true">·</span>
        <span>
          {site.location} <LocalTime timeZone={site.timeZone} />
        </span>
        <span aria-hidden="true">·</span>
        <a href="#main" className={styles.top}>
          Back to top ↑
        </a>
      </p>

      <p className={styles.wordmark} aria-hidden="true">
        lwinminpaing
      </p>
    </footer>
  );
}
