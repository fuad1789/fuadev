'use client';

import Image from 'next/image';
import { useLanguage } from '@/app/providers';
import type { ProjectItem } from '@/lib/translations';
import SectionHeader from './ui/SectionHeader';

const GITHUB_URL = 'https://github.com/fuad1789';

/** The whole card is one link: picture, name, and what it is. */
function ProjectCard({ project }: { project: ProjectItem }) {
  return (
    <a href={project.linkUrl} target="_blank" rel="noopener noreferrer" className="group block">
      <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-muted">
        <Image
          src={`/screenshots${project.image}`}
          alt=""
          fill
          sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 430px"
          className="object-cover object-top transition-opacity group-hover:opacity-90"
        />
      </div>
      <div className="mt-4 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h3 className="display text-[1.5rem] md:text-[1.75rem]">{project.name}</h3>
          <p className="mt-1 text-base text-fg-3">{project.kind}</p>
          {project.award ? (
            <p className="mt-1 text-base font-semibold">
              {project.award.label}, {project.award.value}
            </p>
          ) : null}
        </div>
        <svg
          aria-hidden
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="mt-1 h-6 w-6 shrink-0"
        >
          <path d="M7 17 17 7M8 7h9v9" />
        </svg>
      </div>
    </a>
  );
}

export default function Projects() {
  const { t } = useLanguage();

  return (
    <section id="work" className="field-white">
      <div className="container-page py-20 sm:py-28">
        <SectionHeader
          title={t.projects.title}
          link={{ href: GITHUB_URL, label: t.projects.seeAll }}
        />

        <ul className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 sm:gap-y-14 lg:grid-cols-3">
          {t.projects.items.map((project) => (
            <li key={project.name}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
