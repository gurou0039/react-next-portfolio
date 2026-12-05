import Image from "next/image";
import Link from "next/link";
import { formatDate } from "@/lib/format-date";
import type { Post } from "@/types/post";
import styles from "./ContentListItem.module.css";

type PostCardProps = {
  post: Post;
  headingLevel?: "h2" | "h3";
  showThumbnail?: boolean;
};

export function PostCard({ post, headingLevel: Heading = "h2", showThumbnail = true }: PostCardProps) {
  return (
    <article className={styles.post}>
      <Link className={styles.postLink} href={`/blog/${encodeURIComponent(post.slug)}`}>
        <time className={styles.date} dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
        <div className={styles.postBody}>
          <Heading className={styles.title}>{post.title}</Heading>
          {post.description && <p className={styles.description}>{post.description}</p>}
        </div>
        {showThumbnail && post.thumbnail && (
          <Image
            className={styles.postImage}
            src={post.thumbnail.url}
            alt=""
            width={post.thumbnail.width}
            height={post.thumbnail.height}
            sizes="(max-width: 47.99rem) calc(100vw - 2.5rem), 13rem"
          />
        )}
      </Link>
    </article>
  );
}
