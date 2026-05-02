type SolutionCardProps = {
  title: string;
  description: string;
  items: string[];
};

export function SolutionCard({ title, description, items }: SolutionCardProps) {
  return (
    <article className="rounded-lg border border-white/10 bg-white/[0.04] p-6">
      <h3 className="text-xl font-semibold text-white">{title}</h3>
      <p className="mt-3 leading-7 text-slate-300">{description}</p>
      <ul className="mt-5 space-y-2 text-sm text-slate-200">
        {items.map((item) => (
          <li key={item} className="flex gap-3">
            <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-cyan-300" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}
