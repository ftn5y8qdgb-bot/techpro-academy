type SectionHeaderProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  level?: "h1" | "h2";
};

export function SectionHeader({ eyebrow, title, description, level = "h2" }: SectionHeaderProps) {
  const TitleTag = level;

  return (
    <div className="max-w-3xl">
      {eyebrow ? (
        <p className="text-sm font-semibold uppercase text-cyan-300">{eyebrow}</p>
      ) : null}
      <TitleTag className="mt-3 text-3xl font-bold text-white sm:text-4xl">{title}</TitleTag>
      {description ? (
        <p className="mt-4 text-base leading-7 text-slate-300 sm:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}
