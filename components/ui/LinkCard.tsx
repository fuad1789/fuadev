import type { ReactNode } from 'react';
import Link from 'next/link';

interface LinkCardProps {
  href: string;
  title: string;
  text: string;
  /** Sits at the foot of the card, above the link that covers the rest of it. */
  footer?: ReactNode;
}

/** Title, one line, arrow. The title's link stretches over the whole card. */
export default function LinkCard({ href, title, text, footer }: LinkCardProps) {
  return (
    <article className="card card-interactive relative flex h-full flex-col p-6 sm:p-8">
      <div className="flex items-start justify-between gap-5">
        <h3 className="display text-[1.5rem] md:text-[1.75rem]">
          <Link href={href} className="after:absolute after:inset-0 after:rounded-2xl">
            {title}
          </Link>
        </h3>
        <svg
          aria-hidden
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="mt-0.5 h-6 w-6 shrink-0"
        >
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      </div>
      <p className="mt-3 max-w-[44ch] text-base leading-relaxed text-fg-2">{text}</p>
      {footer ? <div className="mt-auto pt-6">{footer}</div> : null}
    </article>
  );
}
