'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { content } from '@/lib/content';

const schema = z
  .object({
    fullName: z.string().min(2, 'Kindly tell us your full name.'),
    email: z.string().email('A valid email, please.'),
    mobile: z.string().optional(),
    attending: z.enum(['yes', 'no'], { required_error: 'Please choose one.' }),
    partySize: z.coerce.number().min(1).max(6).optional(),
    guestNames: z.string().optional(),
    events: z.array(z.string()).optional(),
    dietary: z.string().optional(),
    song: z.string().optional(),
    room: z.enum(['yes', 'no', 'more']).optional(),
    note: z.string().max(500, 'Kindly keep it under five hundred characters.').optional(),
  })
  .refine((d) => d.attending === 'no' || (d.partySize && d.partySize >= 1), {
    path: ['partySize'],
    message: 'How many shall we expect?',
  });

type FormValues = z.infer<typeof schema>;

export function RSVPForm() {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema), defaultValues: { events: [] } });
  const [status, setStatus] = useState<'idle' | 'ok' | 'error'>('idle');
  const attending = watch('attending');

  const onSubmit = async (values: FormValues) => {
    try {
      const res = await fetch('/api/rsvp', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(values),
      });
      const json = await res.json();
      if (json.ok) setStatus('ok');
      else setStatus('error');
    } catch {
      setStatus('error');
    }
  };

  if (status === 'ok') {
    return (
      <div className="flex flex-col items-center gap-6 text-center">
        <p className="font-script text-script-md text-ember">With love</p>
        <p className="font-display italic text-display-md text-ink max-w-xl">
          Your reply has reached us. We will be counting the days.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
      <Field label="Full name" error={errors.fullName?.message}>
        <input type="text" autoComplete="name" className="field" {...register('fullName')} />
      </Field>
      <Field label="Email" error={errors.email?.message}>
        <input type="email" autoComplete="email" className="field" {...register('email')} />
      </Field>
      <Field label="Mobile (optional)" error={errors.mobile?.message}>
        <input type="tel" autoComplete="tel" className="field" {...register('mobile')} />
      </Field>

      <fieldset className="flex flex-col gap-3">
        <legend className="micro text-graphite">Will you be joining us?</legend>
        <div className="flex flex-col gap-2 sm:flex-row sm:gap-8">
          <label className="flex items-center gap-3">
            <input type="radio" value="yes" {...register('attending')} style={{ accentColor: 'var(--terracotta)' }} />
            <span className="font-display italic">Joyfully, yes</span>
          </label>
          <label className="flex items-center gap-3">
            <input type="radio" value="no" {...register('attending')} style={{ accentColor: 'var(--terracotta)' }} />
            <span className="font-display italic">Regretfully, no</span>
          </label>
        </div>
        {errors.attending && <p className="font-display italic text-ember text-sm">{errors.attending.message}</p>}
      </fieldset>

      {attending === 'yes' && (
        <div className="flex flex-col gap-6">
          <Field label="Party size (1–6)" error={errors.partySize?.message}>
            <input type="number" min={1} max={6} className="field" {...register('partySize')} />
          </Field>
          <Field label="Names of guests">
            <textarea className="field" rows={2} {...register('guestNames')} />
          </Field>
          <fieldset className="flex flex-col gap-2">
            <legend className="micro text-graphite">Which events will you join?</legend>
            {content.events.map((e) => (
              <label key={e.id} className="flex items-center gap-3">
                <input type="checkbox" value={e.id} {...register('events')} style={{ accentColor: 'var(--terracotta)' }} />
                <span className="font-display italic">{e.title}</span>
              </label>
            ))}
          </fieldset>
        </div>
      )}

      <Field label="Dietary needs, allergies, or kindnesses">
        <textarea className="field" rows={2} {...register('dietary')} />
      </Field>
      <Field label="A song for the dance floor">
        <input type="text" className="field" {...register('song')} />
      </Field>

      <fieldset className="flex flex-col gap-3">
        <legend className="micro text-graphite">Discounted room at Highland Bali?</legend>
        <div className="flex flex-col gap-2 sm:flex-row sm:gap-8">
          <label className="flex items-center gap-3"><input type="radio" value="yes" {...register('room')} style={{ accentColor: 'var(--terracotta)' }} /><span className="font-display italic">Yes, please</span></label>
          <label className="flex items-center gap-3"><input type="radio" value="no" {...register('room')} style={{ accentColor: 'var(--terracotta)' }} /><span className="font-display italic">No, thank you</span></label>
          <label className="flex items-center gap-3"><input type="radio" value="more" {...register('room')} style={{ accentColor: 'var(--terracotta)' }} /><span className="font-display italic">Tell me more</span></label>
        </div>
      </fieldset>

      <Field label="A wish, a memory, or simply a hello" error={errors.note?.message}>
        <textarea className="field" rows={4} maxLength={500} {...register('note')} />
      </Field>

      <div className="flex flex-col items-center gap-4 pt-3">
        <button
          type="submit"
          disabled={isSubmitting}
          className="pill-btn"
          aria-label={isSubmitting ? 'Sending' : 'Send with love'}
        >
          {isSubmitting ? 'Sending…' : 'Send with love'}
        </button>
        {status === 'error' && (
          <p className="font-display italic text-ember text-sm">
            Something stirred. Please try once more, or write to us at {content.rsvp.contactEmail}.
          </p>
        )}
      </div>
    </form>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="micro text-graphite">{label}</span>
      {children}
      {error && <span className="font-display italic text-ember text-sm">{error}</span>}
    </label>
  );
}
