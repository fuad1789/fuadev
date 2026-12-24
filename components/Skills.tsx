'use client';

import type { ElementType } from 'react';
import {
  SiFigma,
  SiGit,
  SiJavascript,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from 'react-icons/si';
import { useLanguage } from '@/app/providers';

const ICONS: Record<string, ElementType> = {
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiTailwindcss,
  SiMongodb,
  SiGit,
  SiFigma,
};

export default function Skills() {
  const { t } = useLanguage();

  return (
    <section id="skills" className="field-white">
      <div className="container-page grid gap-8 py-20 sm:py-28 lg:grid-cols-12">
        <h2 className="display title-section lg:col-span-5">{t.skills.title}</h2>

        <div className="lg:col-span-7">
          <ul className="flex flex-col gap-3 md:gap-4">
            {t.skills.services.map((service) => (
              <li key={service} className="display text-[1.75rem] md:text-[2.75rem]">
                {service}
              </li>
            ))}
          </ul>

          <ul aria-label={t.skills.technologiesTitle} className="mt-10 flex flex-wrap gap-x-6 gap-y-4 md:mt-14 md:gap-x-8">
            {t.skills.technologies.map((tech) => {
              const Icon = ICONS[tech.icon];
              return (
                <li key={tech.name} className="flex items-center gap-2.5 text-base text-fg-2 md:text-lg">
                  {Icon ? <Icon aria-hidden className="h-5 w-5 shrink-0" /> : null}
                  {tech.name}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
