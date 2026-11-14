import { PageTransition } from "@/components/shell/PageTransition";
import type { Metadata } from "next";
import { site } from "@/data/site";
import styles from "./page.module.css";

/** Change this whenever the page's content changes. */
const LAST_UPDATED = "13 November 2026";

export const metadata: Metadata = {
  title: `Privacy · ${site.name}`,
  description: `How ${site.name}'s portfolio handles your data: no cookies, no tracking, nothing sold.`,
};

/** Plain-language privacy and cookie notice. Keep it true to what the site actually does. */
export default function PrivacyPage() {
  return (
    <PageTransition>
      <article className={`container ${styles.page}`}>
        <header className={styles.head}>
          <p className="label">Privacy</p>
          <h1 className="mega">
            <span className="quiet">Your visit</span> stays yours.
          </h1>
          <p className={styles.lede}>
            This is a personal portfolio. It doesn&apos;t track you, show ads or sell anything, and here is exactly
            what that means.
          </p>
          <p className={styles.updated}>Last updated {LAST_UPDATED}</p>
        </header>

        <section className={styles.block} aria-labelledby="cookies">
          <h2 id="cookies">Cookies</h2>
          <p>
            This site sets <strong>no cookies</strong>. There are no analytics, advertising or social-media
            trackers, so there is nothing to accept or decline.
          </p>
          <p>
            If you switch between light and dark mode, or turn the click sounds on or off, that choice is saved
            in your own browser (local storage, under the names <code>theme</code> and <code>sound</code>) so the
            site remembers it next time. It never leaves your device, and clearing your browser&apos;s site data
            removes it.
          </p>
        </section>

        <section className={styles.block} aria-labelledby="contact">
          <h2 id="contact">When you get in touch</h2>
          <p>
            There is no contact form on this site. The email link opens a new message in your own email app,
            and nothing is sent until you press send there.
          </p>
          <p>
            If you email me, I use your name, address and message only to reply to you. I don&apos;t add you to a
            mailing list or share your details with anyone.
          </p>
        </section>

        <section className={styles.block} aria-labelledby="hosting">
          <h2 id="hosting">Hosting</h2>
          <p>
            The site is hosted by{" "}
            <a className="text-link" href="https://vercel.com/legal/privacy-policy" target="_blank" rel="noreferrer">
              Vercel
            </a>
            . Like any web host, its servers briefly keep standard request logs (such as IP address, browser
            type and the page asked for) to deliver the site and protect it from abuse. I don&apos;t use these
            logs to identify visitors.
          </p>
        </section>

        <section className={styles.block} aria-labelledby="links">
          <h2 id="links">Links to other sites</h2>
          <p>
            Some links lead to Behance, Dribbble, Instagram and other sites. They have their own privacy
            policies, which apply once you&apos;re there.
          </p>
        </section>

        <section className={styles.block} aria-labelledby="security">
          <h2 id="security">Security</h2>
          <p>
            The site is served only over HTTPS, loads nothing from other sites, can&apos;t be embedded in other
            sites, and has no logins or databases that could leak.
          </p>
        </section>

        <section className={styles.block} aria-labelledby="questions">
          <h2 id="questions">Questions</h2>
          <p>
            To ask about this page, or to have any email you sent me deleted, write to{" "}
            <a className="text-link" href={`mailto:${site.email}`}>
              {site.email}
            </a>
            .
          </p>
        </section>
      </article>
    </PageTransition>
  );
}
