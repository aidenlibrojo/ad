import { TopNav } from '@/components/TopNav';
import { Hero } from './sections/Hero';
import { Welcome } from './sections/Welcome';
import { RSVPTeaser } from './sections/RSVPTeaser';
import { Countdown } from './sections/Countdown';
import { DetailsHero } from './sections/DetailsHero';
import { OurStory } from './sections/OurStory';
import { Weekend } from './sections/Weekend';
import { Attire } from './sections/Attire';
import { Highlands } from './sections/Highlands';
import { ReplyForm } from './sections/ReplyForm';
import { Faq } from './sections/Faq';
import { Footer } from './sections/Footer';

export default function Page() {
  return (
    <>
      <TopNav />
      <main id="main" className="relative overflow-x-hidden">
        <Hero />
        <Welcome />
        <RSVPTeaser />
        <Countdown />
        <DetailsHero />
        <OurStory />
        <Weekend />
        <Attire />
        <Highlands />
        <ReplyForm />
        <Faq />
        <Footer />
      </main>
    </>
  );
}
