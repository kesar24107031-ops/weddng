type SlideProps = {
  id?: string;
  className?: string;
  /** "light" = tan-beige paper, "dark" = deep navy (matches the courtyard footer). */
  tone?: "light" | "dark";
  /** Optional painted backdrop, shown softly behind the text. */
  backdrop?: string;
  children: React.ReactNode;
};

// One full "slide page": optional soft background image + a centred text column.
export default function Slide({ id, className = "", tone = "light", backdrop, children }: SlideProps) {
  return (
    <section id={id} className={`slide slide--${tone} ${className}`.trim()}>
      {backdrop && <div className="slide__bg" style={{ backgroundImage: `url(${backdrop})` }} aria-hidden="true" />}
      <div className="slide__inner">{children}</div>
    </section>
  );
}
