'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion, AnimatePresence } from 'framer-motion';
import { content } from '@/lib/content';
import { Sprig } from './Sprig';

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
        transition={{ duration: 0.5 }}
        className="flex flex-col items-center gap-6 text-center"
      >
        <span className="block h-20 w-20 text-olive">
          <Sprig variant="olive" width="100%" height="100%" />
        </span>
        <p className="font-display italic text-display-md text-ink max-w-xl">
          Your reply has reached us. We will be counting the days.
        </p>
      </motion.div>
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
        <legend className="micro text-sage">Will you be joining us?</legend>
        <div className="flex flex-col gap-2 sm:flex-row sm:gap-8">
          <label className="flex items-center gap-3">
            <input type="radio" value="yes" {...register('attending')} className="accent-olive" />
            <span className="font-display italic">Joyfully, yes</span>
          </label>
          <label className="flex items-center gap-3">
            <input type="radio" value="no" {...register('attending')} className="accent-olive" />
            <span className="font-display italic">Regretfully, no</span>
          </label>
        </div>
        {errors.attending && <p className="font-display italic text-seal-red text-sm">{errors.attending.message}</p>}
      </fieldset>

      <AnimatePresence>
        {attending === 'yes' && (
          <motion.div
            key="yes"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-6 overflow-hidden"
          >
            <Field label="Party size (1–6)" error={errors.partySize?.message}>
              <input type="number" min={1} max={6} className="field" {...register('partySize')} />
            </Field>
            <Field label="Names of guests">
              <textarea className="field" rows={2} {...register('guestNames')} />
            </Field>
            <fieldset className="flex flex-col gap-2">
              <legend className="micro text-sage">Which events will you join?</legend>
              {content.events.map((e) => (
                <label key={e.id} className="flex items-center gap-3">
                  <input type="checkbox" value={e.id} {...register('events')} className="accent-olive" />
                  <span className="font-display italic">{e.title}</span>
                </label>
              ))}
            </fieldset>
          </motion.div>
        )}
      </AnimatePresence>

      <Field label="Dietary needs, allergies, or kindnesses">
        <textarea className="field" rows={2} {...register('dietary')} />
      </Field>
      <Field label="A song for the dance floor">
        <input type="text" className="field" {...register('song')} />
      </Field>

      <fieldset className="flex flex-col gap-3">
        <legend className="micro text-sage">Discounted room at Highland Bali?</legend>
        <div className="flex flex-col gap-2 sm:flex-row sm:gap-8">
          <label className="flex items-center gap-3"><input type="radio" value="yes" {...register('room')} className="accent-olive" /><span className="font-display italic">Yes, please</span></label>
          <label className="flex items-center gap-3"><input type="radio" value="no" {...register('room')} className="accent-olive" /><span className="font-display italic">No, thank you</span></label>
          <label className="flex items-center gap-3"><input type="radio" value="more" {...register('room')} className="accent-olive" /><span className="font-display italic">Tell me more</span></label>
        </div>
      </fieldset>

      <Field label="A wish, a memory, or simply a hello" error={errors.note?.message}>
        <textarea className="field" rows={4} maxLength={500} {...register('note')} />
      </Field>

      <div className="flex flex-col items-center gap-4 pt-2">
        <button
          type="submit"
          disabled={isSubmitting}
          aria-label={isSubmitting ? 'Sending' : 'Send with love'}
          className="wax-seal"
          style={{ width: 132, height: 132, fontSize: 22 }}
        >
          <span className="px-3 leading-[1.05]">
            {isSubmitting ? (
              <>send<br/>ing…</>
            ) : (
              <>send<br/>with<br/>love</>
            )}
          </span>
        </button>
        {status === 'error' && (
          <p className="font-display italic text-seal-red text-sm">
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
      <span className="micro text-sage">{label}</span>
      {children}
      {error && <span className="font-display italic text-seal-red text-sm">{error}</span>}
    </label>
  );
}
