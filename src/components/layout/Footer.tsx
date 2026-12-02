import { navItems, profile } from "@/content";
import { BrandIcon } from "@/components/ui/BrandIcon";

export function Footer() {
  const socials = profile.socials.filter((s) => s.url);
  return (
    <footer className="relative border-t border-line">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-5 py-12 sm:px-8 md:flex-row md:items-start md:justify-between">
        <div className="max-w-sm">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary via-secondary to-highlight font-mono text-[13px] font-bold text-white">
              ZA
            </span>
            <span className="font-semibold">{profile.name}</span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-muted">{profile.headline}</p>
          <div className="mt-5 flex gap-2">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line text-muted transition hover:border-line-strong hover:text-fg"
              >
                <BrandIcon kind={s.kind} size={15} />
              </a>
            ))}
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line text-muted transition hover:border-line-strong hover:text-fg"
            >
              <BrandIcon kind="email" size={15} />
            </a>
          </div>
        </div>
        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-x-10 gap-y-2.5 text-sm sm:grid-cols-4">
            {navItems.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="text-muted transition hover:text-fg">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 text-xs text-subtle sm:flex-row sm:justify-between sm:px-8">
          <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
          <p className="font-mono">{profile.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
