import { launchOf, type Project } from "@/data/projects";
import { Cover } from "./Cover";
import styles from "./Folder.module.css";

const pad = (n: number) => String(n).padStart(2, "0");

type FolderProps = {
  project: Project;
  index: number;
  sizes?: string;
  priority?: boolean;
};

/**
 * A kraft file folder holding the project like a print slipped inside: the cover peeks out
 * between the back panel (with its numbered tab) and the front, which carries a filled-in label.
 */
export function Folder({ project, index, sizes, priority }: FolderProps) {
  return (
    <div className={styles.folder}>
      <div className={styles.back}>
        <span className={styles.tab}>{pad(index + 1)}</span>
      </div>
      <Cover project={project} image={project.image} className={styles.sheet} sizes={sizes} priority={priority} />
      <div className={styles.front}>
        <dl className={styles.label}>
          <div>
            <dt>Project</dt>
            <dd>{project.title}</dd>
          </div>
          <div>
            <dt>Date</dt>
            <dd>{launchOf(project)}</dd>
          </div>
          <div>
            <dt>Role</dt>
            <dd>{project.role}</dd>
          </div>
        </dl>
        <span className={styles.lines} />
        <span className={styles.brand}>LMP</span>
        <span className={styles.code}>No. {pad(index + 1)}</span>
      </div>
    </div>
  );
}
