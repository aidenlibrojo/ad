import { NextResponse } from 'next/server';
import { z } from 'zod';
import { content } from '@/lib/content';

const schema = z.object({
  fullName: z.string().min(2),
  email: z.string().email(),
  mobile: z.string().optional(),
  attending: z.enum(['yes', 'no']),
  partySize: z.coerce.number().min(1).max(6).optional(),
  guestNames: z.string().optional(),
  events: z.array(z.string()).optional(),
  dietary: z.string().optional(),
  song: z.string().optional(),
  room: z.enum(['yes', 'no', 'more']).optional(),
  note: z.string().max(500).optional(),
});

export const runtime = 'nodejs';

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'invalid json' }, { status: 400 });
  }
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: 'validation', issues: parsed.error.issues }, { status: 400 });
  }

  const url = content.rsvp.webhookUrl;
  const isConfigured = url && url.startsWith('https://') && !url.includes('PASTE_');

  if (!isConfigured) {
    // Dev / pre-config: validate, log, return ok.
    console.log('[rsvp] (no webhook configured) received:', parsed.data);
    return NextResponse.json({ ok: true, mode: 'dev' });
  }

  try {
    const upstream = await fetch(url, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ ...parsed.data, _receivedAt: new Date().toISOString() }),
    });
    if (!upstream.ok) {
      return NextResponse.json({ ok: false, error: 'upstream' }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error('[rsvp] upstream error', e);
    return NextResponse.json({ ok: false, error: 'network' }, { status: 502 });
  }
}
