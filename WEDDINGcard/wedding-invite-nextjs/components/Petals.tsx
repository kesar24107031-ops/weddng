"use client";

export default function Petals() {
  const petals = Array.from({ length: 22 });
  return (
    <div className="ambient-petals" aria-hidden="true">
      {petals.map((_, index) => (
        <span
          key={index}
          className={index % 3 === 0 ? "petal petal-rose" : "petal"}
          style={{
            left: `${(index * 37) % 100}%`,
            animationDelay: `${(index * 0.73) % 12}s`,
            animationDuration: `${10 + (index % 7)}s`,
          }}
        />
      ))}
    </div>
  );
}
