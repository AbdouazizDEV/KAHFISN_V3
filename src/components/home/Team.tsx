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
    <section className="py-12 md:py-16">
      <div className="mx-auto w-full max-w-[1200px] px-5 md:px-8">
        <h2 className="font-display text-3xl font-extrabold tracking-tight">{title}</h2>
        <p className="mt-3 max-w-xl text-muted">{lede}</p>
        <ul className="mt-10 border-t border-line">
          {people.map((person) => (
            <li
              key={person.id}
              className="grid grid-cols-[3rem_1fr] items-center gap-4 border-b border-line py-4 md:grid-cols-[3.5rem_1fr_1fr]"
            >
              <span className="flex h-12 w-12 items-center justify-center border border-line font-mono text-sm text-teal">
                {person.initials}
              </span>
              <span className="font-display text-lg font-semibold tracking-tight">{person.name}</span>
              <span className="col-start-2 text-muted md:col-start-3">{person.role}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
