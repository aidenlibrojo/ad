import { Overture } from './sections/Overture';
import { Story } from './sections/Story';
import { Invitation } from './sections/Invitation';
import { Weekend } from './sections/Weekend';
import { Attire } from './sections/Attire';
import { Highlands } from './sections/Highlands';
import { Reply } from './sections/Reply';
import { Details } from './sections/Details';
import { Farewell } from './sections/Farewell';

export default function Page() {
  return (
    <>
      <Overture />
      <Story />
      <Invitation />
      <Weekend />
      <Attire />
      <Highlands />
      <Reply />
      <Details />
      <Farewell />
    </>
  );
}
