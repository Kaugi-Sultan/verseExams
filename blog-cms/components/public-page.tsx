import Link from "next/link";
import type { ReactNode } from "react";

type PublicPageProps = {
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
};

export function PublicPage({ eyebrow, title, description, children }: PublicPageProps) {
  return (
    <article className="article-page">
      <div className="shell">
        <nav className="article-crumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link><span aria-hidden="true">/</span><span>{title}</span>
        </nav>
        <header className="article-header">
          <span className="eyebrow"><span className="eyebrow-line" /> {eyebrow}</span>
          <h1>{title}</h1>
          <p className="article-deck">{description}</p>
        </header>
        <div className="markdown-body public-content">{children}</div>
      </div>
    </article>
  );
}
