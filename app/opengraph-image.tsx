import { ImageResponse } from 'next/og';
import { SITE_HOST } from '@/lib/site';

export const runtime = 'edge';

export const alt = 'Fuad Bagiyev — Full-stack developer';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

/**
 * Latin-only copy on purpose: ImageResponse falls back to a bundled font that
 * does not cover Azerbaijani glyphs (ə, ğ, ı), which would render as tofu.
 */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
          padding: 72,
          background: '#0e0f11',
          color: '#ffffff',
        }}
      >
        <div style={{ fontSize: 136, lineHeight: 1, letterSpacing: '-0.04em' }}>Fuad Bagiyev</div>
        <div style={{ marginTop: 32, display: 'flex', justifyContent: 'space-between', fontSize: 38, color: '#c4c8ce' }}>
          <div>Full-stack developer</div>
          <div>{SITE_HOST}</div>
        </div>
      </div>
    ),
    size,
  );
}
