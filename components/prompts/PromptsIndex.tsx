'use client';

import { useLanguage } from '@/app/providers';
import type { LoadedPrompt } from '@/lib/prompts';
import PromptCard from './PromptCard';

export default function PromptsIndex({ prompts }: { prompts: LoadedPrompt[] }) {
  const { t } = useLanguage();

  return (
    <div className="container-page py-16 sm:py-24">
      <div className="max-w-3xl">
        <h1 className="display title-section">
          {t.prompts.title}
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-fg-2">{t.prompts.subtitle}</p>
        <p className="mt-3 text-base leading-relaxed text-fg-3">{t.prompts.lede}</p>
      </div>

      <ul className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
        {prompts.map((prompt) => (
          <li key={prompt.slug}>
            <PromptCard prompt={prompt} body={prompt.body} />
          </li>
        ))}
      </ul>
    </div>
  );
}
