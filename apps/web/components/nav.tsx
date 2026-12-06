"use client";

import { ListMusic, Settings, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
  /** Pages reached from this one that are not in the nav themselves. */
  children?: readonly string[];
}

const NAV_ITEMS: readonly NavItem[] = [
  { href: "/playlists", label: "Playlists", icon: ListMusic },
  // Connect SoundCloud is opened from Settings, so Settings stays lit there.
  { href: "/settings", label: "Settings", icon: Settings, children: ["/connect"] },
];

/**
 * The logo, as in `app/icon.svg`: three gates with the orange line crashing through them,
 * on a tile like the app icon, drawn in the palette's own colours.
 */
function GatesMark() {
  return (
    <svg
      viewBox="0 0 40 40"
      role="img"
      aria-label="Gatecrusher"
      className="size-10 shrink-0 rounded-panel border border-border bg-surface-1"
      fill="none"
      strokeLinecap="round"
    >
      <path d="M12 10v20M20 10v20M28 10v20" strokeWidth="3" className="stroke-border-strong" />
      <path d="M7 20h26" strokeWidth="4" className="stroke-brand" />
    </svg>
  );
}

const under = (pathname: string, href: string) =>
  pathname === href || pathname.startsWith(`${href}/`);

/**
 * Bottom bar below 640px, narrow rail up to 1024px, labelled rail above that. Every
 * width shows the labels: an icon alone is not a name.
 * The Needs-you counter joins this in slice 4.
 */
export function Nav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Main"
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 flex h-14 border-t border-border bg-bg",
        "sm:sticky sm:inset-x-auto sm:top-0 sm:h-dvh sm:w-20 sm:shrink-0 sm:flex-col sm:border-t-0 sm:border-r",
        "lg:w-52",
      )}
    >
      <div className="hidden h-16 shrink-0 items-center justify-center sm:flex lg:justify-start lg:px-4">
        <GatesMark />
      </div>

      <ul className="flex flex-1 sm:flex-none sm:flex-col sm:gap-1 sm:px-1.5 lg:px-2">
        {NAV_ITEMS.map(({ href, label, icon: Icon, children = [] }) => {
          const active = [href, ...children].some((path) => under(pathname, path));
          return (
            <li key={href} className="flex flex-1 sm:flex-none">
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex flex-1 flex-col items-center justify-center gap-1 text-caption font-semibold tracking-label uppercase transition-colors duration-150 ease-out",
                  "sm:h-12 sm:w-full sm:flex-none sm:rounded-control",
                  "lg:h-9 lg:flex-row lg:justify-start lg:gap-3 lg:px-3 lg:text-13 lg:font-medium lg:tracking-normal lg:normal-case",
                  active ? "bg-text text-bg" : "text-text-muted hover:bg-surface-2 hover:text-text",
                )}
              >
                <Icon className="size-4 shrink-0" aria-hidden="true" />
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
