'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion, AnimatePresence } from 'framer-motion';
import { content } from '@/lib/content';
import { AnahawFrond } from './Botanicals';
// AnahawFrond retained for the success state
void AnahawFrond;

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
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="flex flex-col items-center gap-6 text-center"
      >
        <span className="block h-24 w-24 text-moss">
          <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
            <path className="draw-loop" d="M50 95 V52 M50 52 C 38 40, 22 32, 12 22 M50 52 C 50 36, 50 22, 50 8 M50 52 C 62 40, 78 32, 88 22 M50 52 C 46 40, 42 28, 36 18 M50 52 C 54 40, 58 28, 64 18" />
          </svg>
        </span>
        <p className="font-display italic text-display-md text-forest max-w-xl">
          Your reply has reached us. We will be counting the days.
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-7">
      <Field label="Full name" error={errors.fullName?.message}>
        <input type="text" autoComplete="name" className="brass-field" {...register('fullName')} />
      </Field>
      <Field label="Email" error={errors.email?.message}>
        <input type="email" autoComplete="email" className="brass-field" {...register('email')} />
      </Field>
      <Field label="Mobile (optional)" error={errors.mobile?.message}>
        <input type="tel" autoComplete="tel" className="brass-field" {...register('mobile')} />
      </Field>

      <fieldset className="flex flex-col gap-3">
        <legend className="micro text-brass-dark">Will you be joining us?</legend>
        <div className="flex flex-col gap-2 sm:flex-row sm:gap-8">
          <label className="flex items-center gap-3">
            <input type="radio" value="yes" {...register('attending')} className="accent-moss" />
            <span className="font-display italic">Joyfully, yes</span>
          </label>
          <label className="flex items-center gap-3">
            <input type="radio" value="no" {...register('attending')} className="accent-moss" />
            <span className="font-display italic">Regretfully, no</span>
          </label>
        </div>
        {errors.attending && <p className="font-display italic text-ember text-sm">{errors.attending.message}</p>}
      </fieldset>

      <AnimatePresence>
        {attending === 'yes' && (
          <motion.div
            key="yes"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-7 overflow-hidden"
          >
            <Field label="Party size (1–6)" error={errors.partySize?.message}>
              <input type="number" min={1} max={6} className="brass-field" {...register('partySize')} />
            </Field>
            <Field label="Names of guests">
              <textarea className="brass-field" rows={2} {...register('guestNames')} />
            </Field>
            <fieldset className="flex flex-col gap-2">
              <legend className="micro text-brass-dark">Which events will you join?</legend>
              {content.events.map((e) => (
                <label key={e.id} className="flex items-center gap-3">
                  <input type="checkbox" value={e.id} {...register('events')} className="accent-moss" />
                  <span className="font-display italic">{e.title}</span>
                </label>
              ))}
            </fieldset>
          </motion.div>
        )}
      </AnimatePresence>

      <Field label="Dietary needs, allergies, or kindnesses">
        <textarea className="brass-field" rows={2} {...register('dietary')} />
      </Field>
      <Field label="A song for the dance floor">
        <input type="text" className="brass-field" {...register('song')} />
      </Field>

      <fieldset className="flex flex-col gap-3">
        <legend className="micro text-brass-dark">Discounted room at Highland Bali?</legend>
        <div className="flex flex-col gap-2 sm:flex-row sm:gap-8">
          <label className="flex items-center gap-3"><input type="radio" value="yes" {...register('room')} className="accent-moss" /><span className="font-display italic">Yes, please</span></label>
          <label className="flex items-center gap-3"><input type="radio" value="no" {...register('room')} className="accent-moss" /><span className="font-display italic">No, thank you</span></label>
          <label className="flex items-center gap-3"><input type="radio" value="more" {...register('room')} className="accent-moss" /><span className="font-display italic">Tell me more</span></label>
        </div>
      </fieldset>

      <Field label="A wish, a memory, or simply a hello" error={errors.note?.message}>
        <textarea className="brass-field" rows={4} maxLength={500} {...register('note')} />
      </Field>

      <div className="flex flex-col items-center gap-4">
        <button
          type="submit"
          disabled={isSubmitting}
          aria-label={isSubmitting ? 'Sending' : 'Send with love'}
          className="wax-seal"
        >
          <span className="px-4 text-[0.95rem]">
            {isSubmitting ? (
              <>send<br/>ing…</>
            ) : (
              <>send<br/>with<br/>love</>
            )}
          </span>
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
      <span className="micro text-brass-dark">{label}</span>
      {children}
      {error && <span className="font-display italic text-ember text-sm">{error}</span>}
    </label>
  );
}
