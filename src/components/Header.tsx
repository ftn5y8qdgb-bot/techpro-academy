import Link from "next/link";

const navItems = [
  { href: "/", label: "Start" },
  { href: "/kurse", label: "Kurse" },
  { href: "/kalender", label: "Kalender" },
  { href: "/kontakt", label: "Kontakt" }
];

export function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <Link href="/" className="text-xl font-bold text-slate-950">
          TechPro Academy
        </Link>
        <nav className="flex flex-wrap gap-3 text-sm font-medium text-slate-700">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-2 py-1 transition hover:bg-slate-100 hover:text-slate-950"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
