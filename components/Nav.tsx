import Link from "next/link";
import { site } from "@/data/site";
import { NavReveal } from "./NavReveal";
import styles from "./Nav.module.css";

const links = [
  { href: "/#work", label: "Work" },
  { href: "/playground", label: "Playground" },
  { href: "/about", label: "About" },
];

/** A plain top bar: the name on the left, the pages in the middle, contact on the right. */
export function Nav() {
  return (
    <NavReveal className={styles.wrap}>
      <nav className={styles.bar} aria-label="Primary">
        <Link href="/" className={styles.name} aria-label={`${site.name}, home`}>
          <span className={styles.fullName}>{site.name}</span>
          <span className={styles.shortName} aria-hidden="true">
            {site.shortName}
          </span>
        </Link>
        <ul className={styles.links}>
          {links.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className={styles.link}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/#contact" className={styles.link}>
          Contact
        </Link>
      </nav>
    </NavReveal>
  );
}
