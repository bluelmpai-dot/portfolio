import Image from "next/image";
import Link from "next/link";
import { site } from "@/data/site";
import { NavReveal } from "./NavReveal";
import { ThemeToggle } from "./ThemeToggle";
import styles from "./Nav.module.css";

const links = [
  { href: "/#work", label: "Work" },
  { href: "/#playground", label: "Playground" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
];

export function Nav() {
  return (
    <NavReveal className={styles.wrap}>
      <nav className={styles.bar} aria-label="Primary">
        <Link href="/" className={styles.avatarLogo} aria-label={`${site.name}, home`}>
          <Image src="/avatar.png" alt="" width={72} height={72} className={styles.avatarImage} priority />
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
        <ThemeToggle />
      </nav>
    </NavReveal>
  );
}
