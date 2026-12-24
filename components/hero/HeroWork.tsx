'use client';

import { useCallback, useEffect, useRef, useState, type CSSProperties, type MouseEvent } from 'react';
import { useLanguage } from '@/app/providers';
import { toDisplayHost } from '@/lib/format';
import { useDragScroll } from '@/lib/use-drag-scroll';

/** Both sets are saved small and ready to use, so nothing waits for resizing. */
const PHONE_IMAGE_WIDTH = 780;
/** Starts one in, so there is work on both sides of the first card. */
const FIRST = 1;
/** How fast the card in front scrolls through its site, in image pixels. */
const PIXELS_PER_SECOND = 190;
/** Screens that show the desktop picture of a site. Same query as in globals.css. */
const WIDE = '(min-width: 768px) and (orientation: landscape)';
/**
 * Only these turn the cards. A finger scrolls the rail outside of JavaScript, so
 * a turn worked out here would trail behind it and make the cards shake.
 */
const TURNS = `${WIDE} and (hover: hover)`;
/** With no scrolling for this long, the rail counts as at rest. */
const REST_MS = 160;

/**
 * Runs while the page is still being read, before React is there: without it
 * the rail would show its first card until the scripts have loaded.
 */
const CENTRE_FIRST = `(function(r){var c=r.children[${FIRST}];r.scrollLeft=c.offsetLeft+c.offsetWidth/2-r.clientWidth/2})(document.currentScript.previousElementSibling)`;

/** The turn each card has when the rail rests on the first one. */
const restingTurn = (index: number) => {
  const turn = Math.max(-1, Math.min(1, index - FIRST));
  return { '--turn': turn, '--away': Math.abs(turn) } as CSSProperties;
};

const Arrow = ({ className = '' }: { className?: string }) => (
  <svg
    aria-hidden
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`h-6 w-6 ${className}`}
  >
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

/**
 * The opening is the work itself: a rail of real sites to swipe through. The one
 * in front scrolls by itself, its name and link sit within reach of the thumb.
 */
export default function HeroWork() {
  const { t } = useLanguage();
  const railRef = useRef<HTMLUListElement>(null);
  const [front, setFront] = useState(FIRST);
  const works = t.intro.made;
  const current = works[front];

  const centreOn = useCallback((index: number, behavior: ScrollBehavior) => {
    const rail = railRef.current;
    const card = rail?.children[index] as HTMLElement | undefined;
    if (!rail || !card) return;
    rail.scrollTo({ left: card.offsetLeft + card.offsetWidth / 2 - rail.clientWidth / 2, behavior });
  }, []);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    const turns = window.matchMedia(TURNS);
    let frame = 0;
    let restTimer = 0;
    let nearest = FIRST;

    const update = () => {
      frame = 0;
      const middle = rail.scrollLeft + rail.clientWidth / 2;
      const distances = Array.from(rail.children, (child) => {
        const card = child as HTMLElement;
        return (card.offsetLeft + card.offsetWidth / 2 - middle) / card.offsetWidth;
      });
      if (turns.matches) distances.forEach((distance, i) => {
        const card = rail.children[i] as HTMLElement;
        const turn = Math.max(-1, Math.min(1, distance));
        card.style.setProperty('--turn', turn.toFixed(4));
        card.style.setProperty('--away', Math.abs(turn).toFixed(4));
      });
      const gaps = distances.map(Math.abs);
      nearest = gaps.indexOf(Math.min(...gaps));
      setFront(nearest);
    };
    const onScroll = () => {
      rail.dataset.moving = 'true';
      window.clearTimeout(restTimer);
      restTimer = window.setTimeout(() => delete rail.dataset.moving, REST_MS);
      if (frame === 0) frame = requestAnimationFrame(update);
    };
    // Turning the phone resizes the cards; keep the same one in front.
    const resize = new ResizeObserver(() => {
      centreOn(nearest, 'instant');
      onScroll();
    });
    centreOn(nearest, 'instant');
    resize.observe(rail);
    rail.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      resize.disconnect();
      rail.removeEventListener('scroll', onScroll);
      window.clearTimeout(restTimer);
      cancelAnimationFrame(frame);
    };
  }, [centreOn]);

  const settle = useCallback(
    (direction: -1 | 0 | 1) => {
      const rail = railRef.current;
      if (!rail) return;
      // A long pull may already have passed several cards; go on from the nearest.
      const middle = rail.scrollLeft + rail.clientWidth / 2;
      const offsets = Array.from(rail.children, (child) => {
        const card = child as HTMLElement;
        return card.offsetLeft + card.offsetWidth / 2 - middle;
      });
      const nearest = offsets.reduce(
        (best, offset, i) => (Math.abs(offset) < Math.abs(offsets[best]) ? i : best),
        0,
      );
      const isBehind = direction !== 0 && Math.sign(offsets[nearest]) !== direction;
      const index = nearest + (isBehind ? direction : 0);
      centreOn(Math.max(0, Math.min(offsets.length - 1, index)), 'smooth');
    },
    [centreOn],
  );
  const hasDraggedRef = useDragScroll(railRef, settle);

  const openOrCentre = (event: MouseEvent, index: number) => {
    if (index === front && !hasDraggedRef.current) return;
    event.preventDefault();
    if (hasDraggedRef.current) return;
    centreOn(index, 'smooth');
  };

  const stepButton = (direction: -1 | 1) => (
    <button
      type="button"
      onClick={() => centreOn(front + direction, 'smooth')}
      disabled={!works[front + direction]}
      aria-label={direction < 0 ? t.intro.previous : t.intro.next}
      className="hidden h-14 w-14 items-center justify-center rounded-full border border-line-strong transition-opacity disabled:opacity-30 md:flex"
    >
      <Arrow className={direction < 0 ? 'rotate-180' : ''} />
    </button>
  );

  return (
    <section id="top" className="field-dark flex h-svh min-h-[30rem] flex-col overflow-hidden">
      <div className="container-page flex items-baseline justify-between gap-4 pb-3 pt-4 md:pb-5 md:pt-8">
        <h1 className="display whitespace-nowrap text-[1.25rem] md:text-[2rem]">{t.intro.name}</h1>
        <p className="whitespace-nowrap text-[0.9375rem] text-fg-2 md:text-lg">{t.intro.role}</p>
      </div>

      <div className="rail-stage min-h-0 flex-1">
        <ul ref={railRef} aria-label={t.intro.works} className="rail relative">
          {works.map((work, index) => (
            <li key={work.url} data-front={index === front} style={restingTurn(index)}>
              <a
                href={work.url}
                target="_blank"
                rel="noopener noreferrer"
                draggable={false}
                onClick={(event) => openOrCentre(event, index)}
                onFocus={(event) => {
                  // Keyboard only: a mouse press focuses too, and must not move the rail.
                  if (event.currentTarget.matches(':focus-visible')) centreOn(index, 'smooth');
                }}
                className="work-card"
              >
                {/* One picture, so a phone never fetches the wide set, and not lazy, so
                    the next card is never empty when it is swiped in. */}
                <picture>
                  <source media={WIDE} srcSet={`/screenshots/wide/${work.image}.webp`} />
                  <img
                    src={`/screenshots/phone/${work.image}.webp`}
                    alt={`${work.name}: ${work.what}`}
                    width={PHONE_IMAGE_WIDTH}
                    height={work.height}
                    decoding="async"
                    draggable={false}
                    className="work-shot"
                    style={{ '--length': `${Math.round(work.height / PIXELS_PER_SECOND)}s` } as CSSProperties}
                  />
                </picture>
              </a>
            </li>
          ))}
        </ul>
        <script dangerouslySetInnerHTML={{ __html: CENTRE_FIRST }} />
      </div>

      <div className="container-page flex items-center justify-between gap-5 pb-[calc(1rem+env(safe-area-inset-bottom))] pt-3 md:pb-28 md:pt-5">
        <div key={front} className="rise min-w-0">
          <h2 className="display text-[1.625rem] md:text-[2.75rem]">{current.name}</h2>
          <p className="mt-1 hidden text-lg text-fg-2 md:block">{current.what}</p>
        </div>
        <div className="flex shrink-0 gap-3">
          {stepButton(-1)}
          {stepButton(1)}
          <a
            href={current.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={toDisplayHost(current.url)}
            className="flex h-12 items-center justify-center gap-3 rounded-full bg-fg px-3 text-lg md:h-14 font-semibold text-bg md:px-6"
          >
            <span className="hidden md:inline">{toDisplayHost(current.url)}</span>
            <Arrow className="-rotate-45" />
          </a>
        </div>
      </div>
    </section>
  );
}
