import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { LearningNote } from "@/components/LearningNote";
import { profile } from "@/data/profile";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "このサイトについて",
  description: profile.introduction,
};

export default function ProfilePage() {
  return (
    <Container className={styles.page}>
      <header className={styles.header}>
        <p className={styles.eyebrow}>このサイトについて</p>
        <h1>{profile.name}</h1>
        <p>{profile.introduction}</p>
      </header>

      <div className={styles.sections}>
        <section className={styles.section}>
          <h2>基本情報</h2>
          <dl className={styles.definitionList}>
            <div>
              <dt>サイト名</dt>
              <dd>{profile.name}</dd>
            </div>
            <div>
              <dt>テーマ</dt>
              <dd>{profile.role}</dd>
            </div>
          </dl>
        </section>

        <section className={styles.section}>
          <h2>学習中の技術</h2>
          <ul className={styles.skillList}>
            {profile.skills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </section>

        <section className={styles.section}>
          <h2>今後の目標</h2>
          <ul className={styles.simpleList}>
            {profile.learningGoals.map((goal) => (
              <li key={goal}>{goal}</li>
            ))}
          </ul>
        </section>

        <section className={styles.section}>
          <h2>学習メモ</h2>
          <LearningNote />
        </section>
      </div>
    </Container>
  );
}
