import Image from "next/image";
import Link from "next/link";
import type { Work } from "@/types/work";
import styles from "./ContentListItem.module.css";

type WorkCardProps = { work: Work; headingLevel?: "h2" | "h3" };

export function WorkCard({ work, headingLevel: Heading = "h2" }: WorkCardProps) {
  return (
    <article className={styles.work}>
      <Link className={styles.workLink} href={`/works/${encodeURIComponent(work.slug)}`}>
        {work.thumbnail && (
          <Image
            className={styles.workImage}
            src={work.thumbnail.url}
            alt=""
            width={work.thumbnail.width}
            height={work.thumbnail.height}
            sizes="(max-width: 47.99rem) calc(100vw - 2.5rem), (max-width: 80rem) calc(50vw - 2.625rem), 37rem"
          />
        )}
        <div className={styles.workBody}>
          <Heading className={styles.title}>{work.title}</Heading>
          {work.description && <p className={styles.description}>{work.description}</p>}
        </div>
      </Link>
    </article>
  );
}
