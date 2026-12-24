'use client';

import { useLanguage } from '@/app/providers';
import { prompts } from '@/lib/prompts';
import PromptCard from './prompts/PromptCard';
import SectionHeader from './ui/SectionHeader';

/**
 * Home-page entry point to the prompt library. Visitors arriving from a video
 * land on `/` first, and the header nav is hidden on small screens — so this
 * section is what makes the prompts findable on a phone.
 */
export default function Prompts() {
  const { t } = useLanguage();

  if (prompts.length === 0) return null;

  return (
    <section id="prompts" className="field-plain">
      <div className="container-page py-20 sm:py-28">
        <SectionHeader title={t.prompts.title} link={{ href: '/prompts', label: t.prompts.seeAll }} />

        <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
          {prompts.slice(0, 4).map((prompt) => (
            <li key={prompt.slug} className="md:only:col-span-2">
              <PromptCard prompt={prompt} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
