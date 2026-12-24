'use client';

import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SiInstagram } from 'react-icons/si';
import { useLanguage } from '@/app/providers';
import { BRAND } from '@/lib/site';

const HOME = 'home';
const MENU = 'menu';
/** Home-page sections in page order, by element id. */
const SECTIONS = ['work', 'concepts', 'skills', 'prompts', 'guides', 'contact'];

/** The section under the middle of the screen, or home above the first one. */
function findCurrentSection(): string {
  const line = window.innerHeight * 0.5;
  return SECTIONS.reduce((current, id) => {
    const top = document.getElementById(id)?.getBoundingClientRect().top;
    return top !== undefined && top <= line ? id : current;
  }, HOME);
}

function useCurrentSection(pathname: string): string {
  const [section, setSection] = useState(HOME);

  useEffect(() => {
    if (pathname !== '/') return;
    let frame = 0;
    const update = () => {
      frame = 0;
      setSection(findCurrentSection());
    };
    const onScroll = () => {
      if (frame === 0) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(frame);
    };
  }, [pathname]);

  if (pathname.startsWith('/guides')) return 'guides';
  if (pathname.startsWith('/prompts')) return 'prompts';
  return pathname === '/' ? section : '';
}

/** How far down the page the visitor has to be before a phone shows the dock. */
const TUCK_UNTIL = 60;

/** True at the very top of the home page. The styles only act on it on phones. */
function useIsTucked(isHome: boolean): boolean {
  const [isAtTop, setIsAtTop] = useState(true);

  useEffect(() => {
    if (!isHome) return;
    const update = () => setIsAtTop(window.scrollY < TUCK_UNTIL);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [isHome]);

  return isHome && isAtTop;
}

/**
 * The site's only navigation, at the bottom where a thumb reaches it. A marker
 * slides to the current section; on phones the menu rises out of the dock.
 */
export default function Dock() {
  const { language, setLanguage, t } = useLanguage();
  const pathname = usePathname();
  const isHome = pathname === '/';
  const current = useCurrentSection(pathname);
  const isTucked = useIsTucked(isHome);
  const [isOpen, setIsOpen] = useState(false);
  const [marker, setMarker] = useState<{ key: string; x: number; width: number } | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => setIsOpen(false), []);
  const nextLanguage = language === 'az' ? 'en' : 'az';

  /** Section anchors only resolve on the home page; elsewhere they route back to it. */
  const section = (hash: string) => (isHome ? hash : `/${hash}`);
  const items = [
    { key: 'work', href: section('#work'), label: t.nav.work, isPrimary: false },
    { key: 'concepts', href: section('#concepts'), label: t.nav.demos, isPrimary: false },
    { key: 'skills', href: section('#skills'), label: t.nav.skills, isPrimary: false },
    { key: 'prompts', href: '/prompts', label: t.nav.prompts, isPrimary: true },
    { key: 'guides', href: '/guides', label: t.nav.guides, isPrimary: true },
    { key: 'contact', href: section('#contact'), label: t.nav.contact, isPrimary: false },
  ];
  // Buds rise from the dock, so the first in reading order is the highest.
  const buds = items.filter((item) => !item.isPrimary);
  const budStyle = (index: number) => ({ '--bud': buds.length + 1 - index }) as CSSProperties;

  // Both sit in the dock on wide screens and share the last bud on phones.
  const instagramLink = (className: string) => (
    <a
      href={t.instagram.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${t.instagram.label} ${t.instagram.handle}`}
      className={`dock-link ${className}`}
    >
      <SiInstagram aria-hidden className="h-[1.125rem] w-[1.125rem]" />
    </a>
  );
  const languageButton = (className: string) => (
    <button
      type="button"
      onClick={() => setLanguage(nextLanguage)}
      aria-label={t.nav.switchLanguage}
      className={`dock-link uppercase ${className}`}
    >
      {nextLanguage}
    </button>
  );

  // Place the marker. Items folded into the menu are represented by its button.
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const place = () => {
      const find = (key: string) => list.querySelector<HTMLElement>(`[data-key="${key}"]`);
      const wanted = isOpen ? find(MENU) : find(current);
      const target = wanted && wanted.offsetWidth > 0 ? wanted : find(MENU);
      if (!current || !target || target.offsetWidth === 0) {
        setMarker(null);
        return;
      }
      setMarker({ key: target.dataset.key ?? '', x: target.offsetLeft, width: target.offsetWidth });
    };
    place();
    const observer = new ResizeObserver(place);
    observer.observe(list);
    return () => observer.disconnect();
  }, [current, isOpen, language]);

  useEffect(() => {
    if (!isOpen) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!navRef.current?.contains(event.target as Node)) close();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      close();
      menuButtonRef.current?.focus();
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, close]);

  const markerStyle = marker
    ? { transform: `translateX(${marker.x}px)`, width: marker.width }
    : { opacity: 0 };

  return (
    <nav ref={navRef} aria-label={t.nav.label} data-open={isOpen} data-tucked={isTucked && !isOpen} className="dock">
      <div aria-hidden className="dock-glass absolute inset-0" />

      <span aria-hidden className="dock-marker" style={markerStyle} />

      <ul id="dock-menu" className="md:hidden">
        {buds.map((item, index) => (
          <li key={item.key} className="dock-bud dock-glass" style={budStyle(index)}>
            <Link
              href={item.href}
              onClick={close}
              aria-current={current === item.key ? 'true' : undefined}
              className="dock-link h-full w-full"
            >
              {item.label}
            </Link>
          </li>
        ))}
        <li className="dock-bud dock-glass flex" style={budStyle(buds.length)}>
          {instagramLink('h-full flex-1')}
          {languageButton('h-full flex-1')}
        </li>
      </ul>

      <ul ref={listRef} className="relative flex h-14 items-center px-1.5">
        <li data-key={HOME} data-active={marker?.key === HOME}>
          <Link
            href={isHome ? '#top' : '/'}
            onClick={close}
            aria-label={`${BRAND}, ${t.nav.home}`}
            className="dock-link w-11"
          >
            <span aria-hidden className="display text-[1.75rem] leading-none">f</span>
          </Link>
        </li>
        {items.map((item) => (
          <li
            key={item.key}
            data-key={item.key}
            data-active={marker?.key === item.key}
            className={item.isPrimary ? '' : 'hidden md:block'}
          >
            <Link
              href={item.href}
              onClick={close}
              aria-current={current === item.key ? 'true' : undefined}
              className="dock-link px-2.5 min-[360px]:px-3 lg:px-4"
            >
              {item.label}
            </Link>
          </li>
        ))}
        <li className="hidden md:block">
          {instagramLink('w-11')}
        </li>
        <li className="hidden md:block">{languageButton('w-11')}</li>
        <li data-key={MENU} data-active={marker?.key === MENU} className="md:hidden">
          <button
            ref={menuButtonRef}
            type="button"
            aria-expanded={isOpen}
            aria-controls="dock-menu"
            onClick={() => setIsOpen((open) => !open)}
            className="dock-link w-[4.25rem]"
          >
            {isOpen ? t.nav.close : t.nav.menu}
          </button>
        </li>
      </ul>
    </nav>
  );
}
