"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { isLeadMagnetLandingPath } from "@/lib/content/lead-magnet-landing-routes";
import { cn } from "@/lib/utils";
import { Wordmark } from "./Wordmark";
import { CohortBanner } from "./CohortBanner";
import { headerCta, primaryNav, type NavItem } from "@/lib/content/nav";
import { isMikeBioPath } from "@/lib/routing/mike-bio";
import { isFunnelChromePath } from "@/lib/content/booking-funnel-routes";
import { isLegacyLeadPath } from "@/lib/content/legacy-routes";

// fallow-ignore-next-line complexity
export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  if (pathname === "/admin" || pathname.startsWith("/admin/")) return null;
  // The booking funnels and everything after the form render bare (Adam,
  // 2026-09-17): every link in the site header is a way off a page whose only
  // job is the form, or the calendar that follows it.
  if (isFunnelChromePath(pathname) || isMikeBioPath(pathname)) return null;
  // Legacy lead pages are paid-traffic booking pages too (UI cohesion 9a).
  // Kept out of isFunnelChromePath on purpose: that also sets the analytics
  // page group, and these stay "legacy_lead" there.
  if (isLegacyLeadPath(pathname)) return null;

  if (isLeadMagnetLandingPath(pathname)) {
    return (
      <header className="border-b border-slate-200 bg-[#f5fbff]">
        <div className="mx-auto flex max-w-[1500px] items-center justify-between gap-4 px-5 py-4 lg:px-10">
          <Wordmark height={36} eager />
          <nav aria-label="Resource navigation">
            <Link
              href="/case-studies"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center rounded px-2 text-sm font-bold text-[#066a99] underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-[#066a99] focus-visible:ring-offset-2 focus-visible:outline-none"
            >
              Case Studies<span className="sr-only"> (opens in a new tab)</span>
            </Link>
          </nav>
        </div>
      </header>
    );
  }

  // Resources and News can share an href; only one item may be the current
  // page, so the last match (News on /news) wins.
  const activeLabel = primaryNav.findLast((item) =>
    navItemMatches(item, pathname),
  )?.label;

  return (
    <>
      <aside aria-label="Cohort availability">
        <CohortBanner />
      </aside>
      <header className="sticky inset-x-0 top-0 z-30 border-b-2 border-[#111111] bg-[#f5fbff]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1500px] items-center justify-between gap-8 px-5 py-4 lg:px-10">
          <Link
            href="/"
            aria-label="Vendingpreneurs home"
            onClick={() => setMenuOpen(false)}
          >
            <Wordmark height={48} eager />
          </Link>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-x-10 lg:flex"
          >
            {primaryNav.map((item) => (
              <HeaderNavLink
                key={item.label}
                item={item}
                isActive={item.label === activeLabel}
                className="-my-3 py-3 text-sm"
              />
            ))}
          </nav>

          <Link
            href={headerCta.href}
            className="bg-brand-700 hidden min-h-12 items-center rounded-[8px] border-2 border-[#111111] px-7 text-sm font-black text-white uppercase shadow-[5px_5px_0_#111111] transition hover:-translate-y-0.5 hover:shadow-[7px_7px_0_#111111] focus-visible:ring-2 focus-visible:ring-[#55b8e8] focus-visible:ring-offset-2 focus-visible:outline-none lg:inline-flex"
          >
            {headerCta.label}
          </Link>

          <button
            type="button"
            aria-label={
              menuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            className="flex size-11 items-center justify-center rounded-[8px] border-2 border-[#111111] bg-white text-[#111111] shadow-[4px_4px_0_#111111] transition hover:bg-[#eaf8ff] lg:hidden"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="sr-only">
              {menuOpen ? "Close navigation menu" : "Open navigation menu"}
            </span>
            <span aria-hidden className="flex w-5 flex-col gap-1.5">
              <span
                className={cn(
                  "h-0.5 rounded-full bg-current transition",
                  menuOpen && "translate-y-2 rotate-45",
                )}
              />
              <span
                className={cn(
                  "h-0.5 rounded-full bg-current transition",
                  menuOpen && "opacity-0",
                )}
              />
              <span
                className={cn(
                  "h-0.5 rounded-full bg-current transition",
                  menuOpen && "-translate-y-2 -rotate-45",
                )}
              />
            </span>
          </button>
        </div>

        <nav
          id="mobile-navigation"
          aria-label="Mobile primary"
          className={cn(
            "border-t-2 border-[#111111] bg-[#f5fbff] px-5 pb-5 shadow-sm backdrop-blur-md transition lg:hidden",
            menuOpen ? "block" : "hidden",
          )}
        >
          <div className="mx-auto flex max-w-[1400px] flex-col gap-1">
            {primaryNav.map((item) => (
              <HeaderNavLink
                key={item.label}
                item={item}
                isActive={item.label === activeLabel}
                className="rounded-[8px] px-2 py-3 text-base hover:bg-white"
                onClick={() => setMenuOpen(false)}
              />
            ))}
            <Link
              href={headerCta.href}
              className="bg-brand-700 mt-3 inline-flex min-h-12 items-center justify-center rounded-[8px] border-2 border-[#111111] px-6 text-sm font-black text-white uppercase shadow-[4px_4px_0_#111111] focus-visible:ring-2 focus-visible:ring-[#066a99] focus-visible:ring-offset-2 focus-visible:outline-none"
              onClick={() => setMenuOpen(false)}
            >
              {headerCta.label}
            </Link>
          </div>
        </nav>
      </header>
    </>
  );
}

function navItemMatches(item: NavItem, pathname: string) {
  if (item.external) return false;
  return item.href === "/"
    ? pathname === item.href
    : pathname === item.href || pathname.startsWith(`${item.href}/`);
}

function HeaderNavLink({
  item,
  isActive,
  className,
  onClick,
}: {
  item: NavItem;
  isActive: boolean;
  className?: string;
  onClick?: () => void;
}) {
  const classes = cn(
    "rounded-[6px] text-sm font-black text-[#111111] uppercase transition hover:text-[#066a99] focus-visible:ring-2 focus-visible:ring-[#066a99] focus-visible:ring-offset-2 focus-visible:outline-none",
    isActive && "text-[#066a99]",
    className,
  );

  if (item.external) {
    return (
      <a
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        onClick={onClick}
      >
        {item.label}
      </a>
    );
  }

  return (
    <Link
      href={item.href}
      aria-current={isActive ? "page" : undefined}
      className={classes}
      onClick={onClick}
    >
      {item.label}
    </Link>
  );
}
