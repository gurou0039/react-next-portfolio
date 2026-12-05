import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { PostCard } from "@/components/PostCard";
import { getPosts } from "@/lib/posts";
import styles from "../list.module.css";

export const metadata: Metadata = {
  title: "ブログ",
  description: "Web制作やBlenderの学習を通して試したことを記録しています。",
};

export default async function BlogPage() {
  const posts = await getPosts();

  return (
    <Container className={styles.page}>
      <header className={styles.header}>
        <h1>ブログ</h1>
        <p>Web制作やBlenderの学習を通して試したことを記録しています。</p>
      </header>
      {posts.length > 0 ? (
        <div>
          {posts.map((post) => <PostCard key={post.id} post={post} />)}
        </div>
      ) : <p className="emptyState">公開中の記事はありません。</p>}
    </Container>
  );
}
