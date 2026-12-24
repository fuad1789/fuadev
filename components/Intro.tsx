'use client';

import { useLanguage } from '@/app/providers';
import HeroWork from './hero/HeroWork';

/** Opening section, then the background and the figures. */
export default function Intro() {
  const { t } = useLanguage();

  return (
    <>
      <HeroWork />

      <section className="field-plain">
        <div className="container-page grid gap-12 py-16 sm:py-20 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xl leading-relaxed">{t.intro.body}</p>
            <p className="mt-6 text-base font-semibold text-accent">{t.intro.availability}</p>
          </div>

          <dl className="grid grid-cols-2 gap-x-6 gap-y-10 lg:col-span-6 lg:col-start-7">
            {t.intro.stats.map((stat) => (
              /* col-reverse keeps dt-before-dd semantics while printing the figure on top */
              <div key={stat.label} className="flex flex-col-reverse justify-end">
                <dt className="mt-2 text-base text-fg-2">{stat.label}</dt>
                <dd className="display whitespace-nowrap text-[clamp(2.25rem,4.6vw,4.5rem)] tabular-nums">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
