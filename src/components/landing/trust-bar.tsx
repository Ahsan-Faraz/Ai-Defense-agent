/** Customer wordmarks (placeholder brands — swap for real logos). */
const brands: { name: string; className: string }[] = [
  { name: "Northwind Health", className: "font-serif text-xl italic" },
  { name: "FENWICK", className: "text-base font-semibold tracking-[0.28em]" },
  { name: "helix/labs", className: "font-mono text-lg" },
  { name: "Orbital Pay", className: "text-lg font-semibold tracking-tight" },
  { name: "Kestrel", className: "font-serif text-2xl" },
  { name: "LUMEN LEGAL", className: "text-sm font-medium tracking-[0.2em]" },
];

export function TrustBar() {
  return (
    <section aria-label="Customers" className="border-b border-border">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-8 px-6 py-12 lg:flex-row lg:gap-12">
        <p className="shrink-0 text-center text-sm text-subtle lg:max-w-44 lg:text-left">
          Protecting production AI at security-first teams
        </p>
        <ul className="grid w-full grid-cols-2 items-center gap-x-6 gap-y-8 sm:grid-cols-3 lg:flex lg:justify-between">
          {brands.map((b) => (
            <li key={b.name} className={`text-center whitespace-nowrap text-muted/70 transition-colors hover:text-fg ${b.className}`}>
              {b.name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
