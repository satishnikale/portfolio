import { ImageResponse } from 'next/og';
import { site } from '@/content/site';

export const alt = `${site.name} — ${site.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#09090b',
          color: '#f4f4f0',
          padding: '64px 76px',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            fontSize: 22,
            color: '#9b9ba4',
            borderBottom: '1px solid rgba(244,244,240,0.12)',
            paddingBottom: 24,
          }}
        >
          <div style={{ display: 'flex', color: '#f4f4f0', fontWeight: 600 }}>{site.name}</div>
          <div style={{ display: 'flex' }}>{site.shortLocation}</div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', fontSize: 88, fontWeight: 600, lineHeight: 0.96, letterSpacing: -3 }}>
            {site.name}
          </div>
          <div style={{ display: 'flex', marginTop: 22, fontSize: 32, color: '#e8a838', fontWeight: 500 }}>
            {`${site.title} · ${site.role} at ${site.company}`}
          </div>
          <div style={{ display: 'flex', marginTop: 18, fontSize: 24, color: '#9b9ba4', maxWidth: 920, lineHeight: 1.45 }}>
            Production web applications, centralized Node.js APIs, Kafka &amp; Redis pipelines, and AWS infrastructure.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid rgba(244,244,240,0.12)',
            paddingTop: 24,
            fontSize: 20,
            color: '#9b9ba4',
          }}
        >
          <div style={{ display: 'flex' }}>200+ queries centralized · ~60% faster battery-swap Edge Functions · &lt;200ms WebSocket sync</div>
        </div>
      </div>
    ),
    size,
  );
}
