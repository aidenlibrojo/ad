'use client';

import { content } from '@/lib/content';
import { RSVPForm } from '../RSVPForm';

export function ReplySheet() {
  return (
    <div className="flex flex-col gap-6">
      <p className="font-display italic text-body-lg text-forest text-center">
        {content.rsvp.deadlineLabel}
      </p>
      <RSVPForm />
    </div>
  );
}
