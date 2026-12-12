export function Team({
  title,
  lede,
  people,
}: {
  title: string;
  lede: string;
  people: { id: string; initials: string; name: string; role: string }[];
}) {
  return (
    <section className="border-t border-line bg-white">
      <div className="mx-auto w-full max-w-[1200px] px-5 py-14 md:px-8 md:py-20">
        <h2 className="font-display text-[clamp(1.8rem,3vw,2.6rem)] font-extrabold tracking-tight">{title}</h2>
        <p className="mt-3 max-w-xl text-pretty text-muted">{lede}</p>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {people.map((person) => (
            <li key={person.id} className="border border-line p-6">
              <span className="flex h-12 w-12 items-center justify-center bg-ink font-mono text-sm text-green">
                {person.initials}
              </span>
              <p className="mt-5 font-display text-xl font-extrabold tracking-tight">{person.name}</p>
              <p className="mt-2 text-pretty text-sm text-muted">{person.role}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
