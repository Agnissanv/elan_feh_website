export function DawnRibbon() {
  const bands = [
    "var(--color-ember)",
    "var(--color-peach)",
    "var(--color-almond)",
    "var(--color-lagoon)",
    "var(--color-ink)",
  ];

  return (
    <>
      <div className="dawn-ribbon is-top md:hidden" aria-hidden="true">
        {bands.map((c) => (
          <span key={c} style={{ background: c }} />
        ))}
      </div>
      <div className="dawn-ribbon is-side hidden md:flex" aria-hidden="true">
        {bands.map((c) => (
          <span key={c} style={{ background: c }} />
        ))}
      </div>
    </>
  );
}

export function DawnBar({ className = "" }: { className?: string }) {
  return (
    <div className={`flex h-1.5 overflow-hidden ${className}`} aria-hidden="true">
      <span className="flex-1 bg-ember" />
      <span className="flex-1 bg-peach" />
      <span className="flex-1 bg-almond" />
      <span className="flex-1 bg-lagoon" />
      <span className="flex-1 bg-ink" />
    </div>
  );
}
