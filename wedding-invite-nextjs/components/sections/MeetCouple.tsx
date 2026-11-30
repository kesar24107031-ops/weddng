import Reveal from "../Reveal";
import CharacterSlot from "../CharacterSlot";
import { wedding as w } from "@/lib/wedding";

export default function MeetCouple() {
  return (
    <section id="meet-couple" className="py-14">
      <Reveal className="text-center mb-6">
        <p className="eyebrow">Level 1</p>
        <p className="font-deva text-gold text-3xl">{w.invocation}</p><span className="orn" />
        <h2 className="font-display text-gold text-3xl">Meet the Bride &amp; Groom</h2>
      </Reveal>
      <Reveal><CharacterSlot label="INSERT_COUPLE_REAL_PHOTO_1" src={w.images.couplePhoto1} className="w-[78%] aspect-[3/4.2]" /></Reveal>
      <p className="eyebrow my-3">{w.couple.groom} &amp; {w.couple.bride}</p>
      <Reveal className="grid grid-cols-2 gap-3.5 my-5">
        <CharacterSlot label="INSERT_COUPLE_REAL_PHOTO_2" src={w.images.couplePhoto2} className="aspect-[3/4] w-full" />
        <CharacterSlot label="INSERT_COUPLE_REAL_PHOTO_3" className="aspect-[3/4] w-full" />
      </Reveal>
      <Reveal className="bg-cream/10 border-l-[3px] border-gold rounded-lg px-4 py-4 font-serif italic text-xl">
        {w.familyInvitation}<br /><span className="font-display not-italic text-xs text-gold">— {w.couple.groom} &amp; {w.couple.bride}</span>
      </Reveal>
    </section>
  );
}
