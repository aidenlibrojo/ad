// Generate a minimal .ics file for an event and trigger a download.

function pad(n: number) {
  return n.toString().padStart(2, '0');
}

function toICSDate(iso: string): string {
  // iso like "2026-04-18T17:00:00+08:00" or "2026-04-18"
  const d = new Date(iso);
  return (
    d.getUTCFullYear().toString() +
    pad(d.getUTCMonth() + 1) +
    pad(d.getUTCDate()) +
    'T' +
    pad(d.getUTCHours()) +
    pad(d.getUTCMinutes()) +
    pad(d.getUTCSeconds()) +
    'Z'
  );
}

export function downloadICS(opts: {
  title: string;
  description: string;
  location: string;
  startISO?: string;
  endISO?: string;
  dateFallbackISO: string; // YYYY-MM-DD
}) {
  const uid = `${Date.now()}-${Math.random().toString(36).slice(2)}@ajanddior.com`;
  const dtstamp = toICSDate(new Date().toISOString());
  let dtstart: string;
  let dtend: string;

  if (opts.startISO && opts.endISO) {
    dtstart = `DTSTART:${toICSDate(opts.startISO)}`;
    dtend = `DTEND:${toICSDate(opts.endISO)}`;
  } else if (opts.startISO) {
    const s = new Date(opts.startISO);
    const e = new Date(s.getTime() + 2 * 60 * 60 * 1000);
    dtstart = `DTSTART:${toICSDate(opts.startISO)}`;
    dtend = `DTEND:${toICSDate(e.toISOString())}`;
  } else {
    const ymd = opts.dateFallbackISO.replace(/-/g, '');
    dtstart = `DTSTART;VALUE=DATE:${ymd}`;
    dtend = `DTEND;VALUE=DATE:${ymd}`;
  }

  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//ajanddior//EN',
    'BEGIN:VEVENT',
    `UID:${uid}`,
    `DTSTAMP:${dtstamp}`,
    dtstart,
    dtend,
    `SUMMARY:${escapeICS(opts.title)}`,
    `DESCRIPTION:${escapeICS(opts.description)}`,
    `LOCATION:${escapeICS(opts.location)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${opts.title.replace(/[^a-z0-9]+/gi, '-').toLowerCase()}.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function escapeICS(s: string) {
  return s.replace(/\\/g, '\\\\').replace(/,/g, '\\,').replace(/;/g, '\\;').replace(/\n/g, '\\n');
}
