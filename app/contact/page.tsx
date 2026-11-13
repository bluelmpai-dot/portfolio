import { PageTransition } from "@/components/shell/PageTransition";
import type { Metadata } from "next";
import { LocalTime } from "@/components/LocalTime";
import { Scramble } from "@/components/shell/Scramble";
import { site } from "@/data/site";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Let's talk · Lwin Min Paing",
  description: "Get in touch with Lwin Min Paing about a logo, a brand or a screen.",
};

const SOCIALS = site.socials.flatMap((group) => group.links);

/** Let's talk: one screen of ink with the email as large as it will go. */
export default function ContactPage() {
  return (
    <PageTransition>
      <article className={styles.talk}>
        <p className="label">
          <Scramble text="Let's talk" />
        </p>

        <div className={styles.middle}>
          <h1 className={`mega ${styles.title}`}>
            <span>Got an</span>
            <span>
              idea<i>?</i> <i>⬏</i>
            </span>
          </h1>
          <a href={`mailto:${site.email}`} className={styles.email}>
            {site.email}
          </a>
          <p className={styles.note}>A logo, a brand or a screen: tell me what you have in mind and I&apos;ll write back.</p>
        </div>

        <dl className={styles.facts}>
          <div>
            <dt className="label">Based in</dt>
            <dd>
              {site.location} · <LocalTime timeZone={site.timeZone} />
            </dd>
          </div>
          <div>
            <dt className="label">Status</dt>
            <dd>{site.availability}</dd>
          </div>
          <div>
            <dt className="label">Elsewhere</dt>
            <dd className={styles.socials}>
              {SOCIALS.map((link) => (
                <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
                  {link.label} ↗
                </a>
              ))}
            </dd>
          </div>
        </dl>
      </article>
    </PageTransition>
  );
}
