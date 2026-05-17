import { ImageResponse } from 'next/og';

export const runtime = 'edge';

export async function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          background: '#F4EFE6',
          color: '#2A2E27',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'serif',
          position: 'relative',
        }}
      >
        {/* Wreath suggestion via simple ellipses */}
        <div
          style={{
            position: 'absolute',
            inset: 60,
            border: '1px solid #B89968',
            borderRadius: 8,
          }}
        />
        <div style={{ fontSize: 36, color: '#B89968', letterSpacing: 6, textTransform: 'uppercase', marginBottom: 24, display: 'flex' }}>
          The Wedding Of
        </div>
        <div style={{ fontSize: 180, color: '#3D4A3D', fontStyle: 'italic', letterSpacing: 4, display: 'flex' }}>
          A · D
        </div>
        <div style={{ width: 160, height: 1, background: '#B89968', marginTop: 24, marginBottom: 24 }} />
        <div style={{ fontSize: 38, color: '#5C6E5A', fontStyle: 'italic', display: 'flex' }}>
          17 · 18 · 19 April 2026
        </div>
        <div style={{ fontSize: 22, color: '#8C7449', letterSpacing: 6, textTransform: 'uppercase', marginTop: 24, display: 'flex' }}>
          Highland Bali · Pantabangan · Nueva Ecija
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
