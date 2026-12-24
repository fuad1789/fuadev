import { ImageResponse } from 'next/og';

export const runtime = 'edge';

export const size = { width: 64, height: 64 };
export const contentType = 'image/png';

/** The site's initial, drawn as a path so it needs no font. */
export default function Icon() {
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#101114"/><path d="M43 14h-5c-7 0-11 4-11 11v27M19 30h20" fill="none" stroke="#fff" stroke-width="8"/></svg>';
  return new ImageResponse(
    // eslint-disable-next-line @next/next/no-img-element
    <img alt="" src={`data:image/svg+xml,${encodeURIComponent(svg)}`} width={64} height={64} />,
    size,
  );
}
