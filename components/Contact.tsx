'use client';

import { useLanguage } from '@/app/providers';
import { toWhatsAppLink } from '@/lib/format';

export default function Contact() {
  const { t } = useLanguage();

  const links = [
    {
      label: t.contact.whatsappLabel,
      value: t.contact.whatsappNumber,
      href: toWhatsAppLink(t.contact.whatsappNumber),
    },
    { label: t.instagram.label, value: t.instagram.handle, href: t.instagram.url },
    { label: t.contact.githubLabel, value: t.contact.githubHandle, href: t.contact.githubUrl },
    {
      label: t.contact.linkedinLabel,
      value: t.contact.linkedinHandle,
      href: t.contact.linkedinUrl,
    },
  ];

  return (
    <section id="contact" className="field-dark">
      <div className="container-page py-20 sm:py-32">
        <h2 className="display text-[clamp(3rem,10.5vw,10rem)]">{t.contact.title}</h2>
        <p className="mt-6 max-w-prose text-lg leading-relaxed text-fg-2 sm:text-xl sm:leading-relaxed">
          {t.contact.text}
        </p>

        <a
          href={`mailto:${t.contact.email}`}
          className="display mt-12 inline-block break-all text-[clamp(1.75rem,4.6vw,4.25rem)] text-accent transition-colors hover:text-fg"
        >
          {t.contact.email}
        </a>

        <ul className="mt-12 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-4">
          {links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="block border-t border-line-strong py-4 transition-colors hover:border-accent hover:text-accent"
              >
                <span className="block text-sm text-fg-3">{link.label}</span>
                <span className="mt-1 block text-lg font-semibold">{link.value}</span>
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-base text-fg-2">{t.instagram.pitch}</p>
      </div>
    </section>
  );
}
