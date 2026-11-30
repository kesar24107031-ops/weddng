/* eslint-disable @next/next/no-img-element */
export default function CharacterSlot({
  label,
  src,
  className = "",
  display = "photo",
}: {
  label: string;
  src?: string;
  className?: string;
  display?: "photo" | "cutout";
}) {
  if (src) {
    return (
      <div className={`frame ${display === "cutout" ? "frame-cutout" : ""} ${className}`}>
        <img src={src} alt={label} className="block w-full h-full object-cover" />
      </div>
    );
  }

  const description = label.includes("BRIDE")
    ? "Decorative bride portrait illustration"
    : label.includes("COUPLE")
      ? "Decorative couple portrait illustration"
      : "Decorative wedding portrait illustration";

  return (
    <div className={`character-placeholder ${className}`} role="img" aria-label={description}>
      <svg className="character-placeholder__art" viewBox="0 0 160 200" aria-hidden="true">
        <circle cx="80" cy="58" r="31" fill="#E8C9A8" />
        <path d="M48 61c1-32 19-49 37-49 22 0 37 19 35 48-8-8-13-19-15-28-14 16-33 25-57 29Z" fill="#5C0A1E" />
        <path d="M56 96c7 9 15 14 24 14s18-5 24-14l15 11c17 12 27 35 29 70H12c2-35 12-58 29-70l15-11Z" fill="#C89D3C" />
        <path d="M58 103 80 128l22-25M80 128v49" fill="none" stroke="#FFF4DC" strokeWidth="3" opacity=".8" />
        <circle cx="80" cy="58" r="34" fill="none" stroke="#D4AF37" strokeWidth="2" opacity=".8" />
      </svg>
    </div>
  );
}
