import Image from "next/image";
import Link from "next/link";
import { site } from "@/data/site";
import { T, type Localized } from "@/lib/i18n";
import { LanguageToggle } from "./LanguageToggle";
import { NavReveal } from "./NavReveal";
import { ThemeToggle } from "./ThemeToggle";
import styles from "./Nav.module.css";

const links: { href: string; label: Localized }[] = [
  { href: "/#work", label: { en: "Work", my: "လက်ရာ" } },
  { href: "/playground", label: { en: "Playground", my: "ကစားကွင်း" } },
  { href: "/about", label: { en: "About", my: "အကြောင်း" } },
  { href: "/#contact", label: { en: "Contact", my: "ဆက်သွယ်" } },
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
                <T {...link.label} />
              </Link>
            </li>
          ))}
        </ul>
        <LanguageToggle />
        <ThemeToggle />
      </nav>
    </NavReveal>
  );
}
