import type { StatusTone } from '@/lib/translations';

const DOT_CLASS: Record<StatusTone, string> = {
  live: 'bg-[#1f8a5b]',
  official: 'bg-[#2b5f9e]',
  dev: 'bg-[#d9831f]',
  oss: 'bg-fg-3',
};

/** Project status, marked with a indicator dot. */
export default function StatusBadge({ tone, label }: { tone: StatusTone; label: string }) {
  return (
    <span className="inline-flex items-center gap-2 font-semibold">
      <span aria-hidden className={`h-2.5 w-2.5 rounded-full ${DOT_CLASS[tone]}`} />
      {label}
    </span>
  );
}
