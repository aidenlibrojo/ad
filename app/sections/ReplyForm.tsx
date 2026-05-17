import { content } from '@/lib/content';
import { RSVPForm } from '@/components/RSVPForm';
import { Reveal } from '@/components/Reveal';

export function ReplyForm() {
  return (
    <section id="rsvp" className="relative px-6 py-24 sm:py-32 bg-ivory/60">
      <div className="mx-auto max-w-2xl">
        <Reveal className="mb-12 text-center">
          <h2 className="font-script text-script-lg text-ember leading-none">
            Kindly Reply
          </h2>
          <p className="mt-4 font-display italic text-body-lg text-graphite">
            {content.rsvp.deadlineLabel}
          </p>
        </Reveal>
        <Reveal>
          <RSVPForm />
        </Reveal>
      </div>
    </section>
  );
}
