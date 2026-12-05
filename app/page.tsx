import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/Container";
import { PostCard } from "@/components/PostCard";
import { WorkCard } from "@/components/WorkCard";
import { profile } from "@/data/profile";
import { getPosts } from "@/lib/posts";
import { getWorks } from "@/lib/works";
import styles from "./page.module.css";

export default async function HomePage() {
  const [allWorks, allPosts] = await Promise.all([getWorks(), getPosts()]);
  const works = allWorks.slice(0, 2);
  const posts = allPosts.slice(0, 2);

  return (
    <Container>
      <section className={styles.hero} aria-labelledby="home-title">
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>Web & 3D Portfolio</p>
          <h1 id="home-title" className={styles.name} aria-label={profile.name}>
            {profile.name}<span className={styles.period} aria-hidden="true">.</span>
          </h1>
          <p className={styles.role}>{profile.role}</p>
          <p className={styles.introduction}>{profile.introduction}</p>
          <div className={styles.actions}>
            <Link className={styles.primaryLink} href="/works">作品を見る</Link>
            <Link className={styles.secondaryLink} href="/profile">このサイトについて</Link>
          </div>
        </div>
        <figure className={styles.visual}>
          <Image
            alt=""
            className={styles.heroImage}
            src="/images/bronze-ribbon.webp"
            width={1440}
            height={960}
            sizes="(max-width: 47.99rem) calc(100vw - 2.5rem), (max-width: 80rem) 56vw, 43rem"
            preload
          />
        </figure>
      </section>

      <section className={styles.section} aria-labelledby="works-title">
        <header className={styles.sectionHeader}>
          <h2 id="works-title">制作実績</h2>
          <Link href="/works">作品一覧</Link>
        </header>
        {works.length > 0 ? (
          <div className={styles.workGrid}>
            {works.map((work) => <WorkCard key={work.id} work={work} headingLevel="h3" />)}
          </div>
        ) : <p className="emptyState">公開中の作品はありません。</p>}
      </section>

      <section className={styles.section} aria-labelledby="posts-title">
        <header className={styles.sectionHeader}>
          <h2 id="posts-title">最近の学習記録</h2>
          <Link href="/blog">ブログ一覧</Link>
        </header>
        {posts.length > 0 ? (
          <div>
            {posts.map((post) => <PostCard key={post.id} post={post} headingLevel="h3" showThumbnail={false} />)}
          </div>
        ) : <p className="emptyState">公開中の記事はありません。</p>}
      </section>
    </Container>
  );
}
