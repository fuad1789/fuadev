'use client';

import Image from 'next/image';
import { useLanguage } from '@/app/providers';
import SectionHeader from './ui/SectionHeader';

export default function Demos() {
  const { t } = useLanguage();

  if (t.demos.items.length === 0) return null;

  return (
    <section id="concepts" className="field-plain">
      <div className="container-page py-20 sm:py-28">
        <SectionHeader title={t.demos.title} subtitle={t.demos.subtitle} />

        {/* Phones swipe sideways, so nine concepts do not become nine screens. */}
        <ul className="-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto overflow-y-hidden px-5 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-x-8 sm:gap-y-12 sm:overflow-visible sm:px-0 lg:grid-cols-3 [&::-webkit-scrollbar]:hidden">
          {t.demos.items.map((demo) => (
            <li key={demo.name} className="w-[80vw] shrink-0 snap-start sm:w-auto">
              <a href={demo.linkUrl} target="_blank" rel="noopener noreferrer" className="group block">
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-muted-2">
                    <Image
                      src={`/screenshots${demo.image}`}
                      alt={`${demo.name} — ${demo.kind}`}
                      fill
                      sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 420px"
                      className="object-cover object-top"
                    />
                  </div>
                </div>
                <h3 className="display mt-5 text-[1.75rem]">
                  {demo.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-fg-3">{demo.kind}</p>
                <p className="mt-3 text-base leading-relaxed text-fg-2">{demo.description}</p>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
