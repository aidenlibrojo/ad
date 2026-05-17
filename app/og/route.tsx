import { ImageResponse } from 'next/og';

export const runtime = 'edge';

export async function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          background: '#FAF4E6',
          color: '#2A2520',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'serif',
          position: 'relative',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 60,
            border: '1px solid #C26A3E',
            borderRadius: 8,
          }}
        />
        <div style={{ fontSize: 32, color: '#8E3A1C', letterSpacing: 6, textTransform: 'uppercase', marginBottom: 24, display: 'flex' }}>
          The Wedding Of
        </div>
        <div style={{ fontSize: 160, color: '#2A2520', fontStyle: 'italic', letterSpacing: 4, display: 'flex', opacity: 0.88 }}>
          Aj &amp; Dior
        </div>
        <div style={{ width: 160, height: 1, background: '#C26A3E', marginTop: 24, marginBottom: 24 }} />
        <div style={{ fontSize: 38, color: '#4A3F36', fontStyle: 'italic', display: 'flex' }}>
          17 · 18 · 19 April 2026
        </div>
        <div style={{ fontSize: 22, color: '#B5532A', letterSpacing: 6, textTransform: 'uppercase', marginTop: 24, display: 'flex' }}>
          Highland Bali · Pantabangan · Nueva Ecija
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
