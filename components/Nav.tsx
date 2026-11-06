import { NavBar } from "./NavBar";
import { NavReveal } from "./NavReveal";
import styles from "./Nav.module.css";

export function Nav() {
  return (
    <NavReveal className={styles.wrap}>
      <NavBar />
    </NavReveal>
  );
}
