import type { ReactNode } from "react";

export function Tags({ tags }: { tags: string[] }) {
  return <ul className="tags">{tags.map(t => <li key={t}>{t}</li>)}</ul>;
}

export function External({ url, children }: { url: string; children: ReactNode }) {
  return (
    <a className="external" href={url} target="_blank" rel="noreferrer">
      {children}
      <svg className="arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M5 19 19 5M6 5h13v13"/>
      </svg>
    </a>
  );
}
