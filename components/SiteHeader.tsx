"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Container } from "@/components/Container";
import { profile } from "@/data/profile";
import styles from "./SiteHeader.module.css";

const navigation = [
  { href: "/", label: "ホーム" },
  { href: "/profile", label: "このサイトについて" },
  { href: "/works", label: "作品" },
  { href: "/blog", label: "ブログ" },
] as const;

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className={styles.header}>
      <Container className={styles.inner}>
        <Link className={styles.brand} href="/" aria-label={`${profile.name}のホーム`}>
          <span aria-hidden="true" className={styles.mark} />
          <span>{profile.name}</span>
        </Link>
        <nav aria-label="メインナビゲーション">
          <ul className={styles.navigation}>
            {navigation.map(({ href, label }) => {
              const current = pathname === href;
              const active = current || (href !== "/" && pathname.startsWith(`${href}/`));
              return (
                <li key={href}>
                  <Link className={styles.navLink} href={href} data-active={active} aria-current={current ? "page" : undefined}>
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </Container>
    </header>
  );
}
