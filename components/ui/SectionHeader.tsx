import Link from 'next/link';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  link?: { href: string; label: string };
}

/** Section title with, at most, one line under it and one link beside it. */
export default function SectionHeader({ title, subtitle, link }: SectionHeaderProps) {
  const isExternal = link?.href.startsWith('http');

  return (
    <div className="mb-8 sm:mb-12">
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-1">
        <h2 className="display title-section">{title}</h2>
        {link ? (
          <Link
            href={link.href}
            {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            className="flex min-h-11 items-center text-base font-semibold underline decoration-2 underline-offset-4"
          >
            {link.label}
          </Link>
        ) : null}
      </div>
      {subtitle ? <p className="mt-4 max-w-prose text-lg leading-relaxed text-fg-2">{subtitle}</p> : null}
    </div>
  );
}
