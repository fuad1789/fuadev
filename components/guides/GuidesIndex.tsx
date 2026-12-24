'use client';

import { useLanguage } from '@/app/providers';
import type { LoadedGuide } from '@/lib/guides';
import GuideCard from './GuideCard';

export default function GuidesIndex({ guides }: { guides: LoadedGuide[] }) {
  const { t } = useLanguage();

  return (
    <div className="container-page py-16 sm:py-24">
      <div className="max-w-3xl">
        <h1 className="display title-section">
          {t.guides.title}
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-fg-2">{t.guides.subtitle}</p>
        <p className="mt-3 text-base leading-relaxed text-fg-3">{t.guides.lede}</p>
      </div>

      <ul className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
        {guides.map((guide) => (
          <li key={guide.slug}>
            <GuideCard guide={guide} stats={guide.stats} />
          </li>
        ))}
      </ul>
    </div>
  );
}
