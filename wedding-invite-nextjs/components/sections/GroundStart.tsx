import Reveal from "../Reveal";
import { wedding as w } from "@/lib/wedding";

export default function GroundStart() {
  return (
    <section className="ground-start" aria-label="Ground-level palace courtyard">
      <Reveal>
        {w.images.groomCharacter ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="ground-start-image" src={w.images.groomCharacter} alt="Groom standing in the palace courtyard holding the floral climbing rope" />
            <div className="ground-peacock" aria-hidden="true">
              <span className="peacock-feathers" />
              <span className="peacock-body" />
            </div>
          </>
        ) : null}
      </Reveal>
    </section>
  );
}
