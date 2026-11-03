import { site } from "@/data/site";
import { T } from "@/lib/i18n";
import { LocalTime } from "./LocalTime";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={`container ${styles.footer}`}>
      <span>
        © {new Date().getFullYear()} {site.name}
      </span>
      <span>
        <T en={`Working globally from ${site.location.en}`} my={`${site.location.my}မှ ကမ္ဘာအနှံ့ လုပ်ကိုင်နေသည်`} /> ·{" "}
        <LocalTime timeZone={site.timeZone} />
      </span>
      <a href="#main" className={styles.top}>
        <T en="Back to top" my="အပေါ်သို့" /> ↑
      </a>
    </footer>
  );
}
