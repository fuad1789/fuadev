'use client';

import { useLanguage } from '@/app/providers';
import { guides } from '@/lib/guides';
import GuideCard from './guides/GuideCard';
import SectionHeader from './ui/SectionHeader';

/**
 * Home-page entry point to the guides. Visitors arriving from a video land on
 * `/` first, and the header nav is trimmed on small screens — so this section
 * is what makes the guides findable on a phone.
 */
export default function Guides() {
  const { t } = useLanguage();

  if (guides.length === 0) return null;

  return (
    <section id="guides" className="field-white">
      <div className="container-page py-20 sm:py-28">
        <SectionHeader title={t.guides.title} link={{ href: '/guides', label: t.guides.seeAll }} />

        <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
          {guides.slice(0, 4).map((guide) => (
            <li key={guide.slug} className="md:only:col-span-2">
              <GuideCard guide={guide} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
