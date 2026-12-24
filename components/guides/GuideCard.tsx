'use client';

import { useLanguage } from '@/app/providers';
import LinkCard from '@/components/ui/LinkCard';
import type { Guide, GuideStats } from '@/lib/guides';

interface GuideCardProps {
  guide: Guide;
  /** Reading time for the current language; omitted on the home page teaser. */
  stats?: Record<'az' | 'en', GuideStats>;
}

export default function GuideCard({ guide, stats }: GuideCardProps) {
  const { t, language } = useLanguage();
  const minutes = stats?.[language].minutes;

  return (
    <LinkCard
      href={`/guides/${guide.slug}`}
      title={guide.title[language]}
      text={guide.short[language]}
      footer={
        minutes === undefined ? undefined : (
          <span className="text-sm text-fg-3">
            {minutes} {t.guides.minutes}
          </span>
        )
      }
    />
  );
}
