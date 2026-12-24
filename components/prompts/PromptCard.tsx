'use client';

import { useLanguage } from '@/app/providers';
import LinkCard from '@/components/ui/LinkCard';
import type { Prompt } from '@/lib/prompts';
import PromptCopyButton from './PromptCopyButton';

interface PromptCardProps {
  prompt: Prompt;
  /** Pass the raw body to offer copying straight from the list. */
  body?: string;
}

export default function PromptCard({ prompt, body }: PromptCardProps) {
  const { t, language } = useLanguage();

  return (
    <LinkCard
      href={`/prompts/${prompt.slug}`}
      title={prompt.title}
      text={prompt.short[language]}
      footer={
        body ? (
          <PromptCopyButton
            slug={prompt.slug}
            text={body}
            variant="quiet"
            className="relative z-10"
            labels={{ copy: t.prompts.copy, copied: t.prompts.copied, failed: t.prompts.copyFailed }}
          />
        ) : undefined
      }
    />
  );
}
