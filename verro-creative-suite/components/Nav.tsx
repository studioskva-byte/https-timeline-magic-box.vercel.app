"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { clsx } from "clsx";

const links = [
  { href: "/", label: "Home" },
  { href: "/writing", label: "AI Writing" },
  { href: "/video", label: "Video Clips" },
  { href: "/thumbnails", label: "Thumbnails" },
  { href: "/scheduler", label: "Post Scheduler" },
  { href: "/blog", label: "Blog" }
];

export default function Nav() {
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 backdrop-blur bg-black/30">
      <nav className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <img src="/logo.svg" alt="Verro logo" className="h-8 w-8" />
          <span className="font-bold graffiti-title text-white">Verro Creative Suite</span>
        </Link>
        <ul className="flex items-center gap-5">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                className={clsx(
                  "nav-link",
                  pathname === l.href && "text-brand.aqua font-medium"
                )}
                href={l.href}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
