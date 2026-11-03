import { site } from "@/data/site";
import { LocalTime } from "./LocalTime";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={`container ${styles.footer}`}>
      <span>
        © {new Date().getFullYear()} {site.name}
      </span>
      <span>
        Working globally from {site.location.split(",")[0]} · <LocalTime timeZone={site.timeZone} />
      </span>
      <a href="#main" className={styles.top}>
        Back to top ↑
      </a>
    </footer>
  );
}
