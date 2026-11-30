"use client";

import { isLeadMagnetLandingPath } from "@/lib/content/lead-magnet-landing-routes";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CopyrightLine } from "./CopyrightLine";
import { SocialLinks } from "./SocialLinks";
import { Wordmark } from "./Wordmark";
import { footerColumns, type NavItem } from "@/lib/content/nav";
import { isMikeBioPath } from "@/lib/routing/mike-bio";
import { isFunnelChromePath } from "@/lib/content/booking-funnel-routes";
import { isLegacyLeadPath } from "@/lib/content/legacy-routes";
import { cn } from "@/lib/utils";

export function Footer() {
  const pathname = usePathname();

  if (pathname === "/admin" || pathname.startsWith("/admin/")) return null;
  if (isLeadMagnetLandingPath(pathname)) return null;
  // The booking funnels and everything after the form render bare (Adam,
  // 2026-09-17): every link in the site footer is a way off a page whose only
  // job is the form, or the calendar that follows it.
  if (isFunnelChromePath(pathname) || isMikeBioPath(pathname)) return null;
  // Legacy lead pages are paid-traffic booking pages too (UI cohesion 9a).
  // Kept out of isFunnelChromePath on purpose: that also sets the analytics
  // page group, and these stay "legacy_lead" there.
  if (isLegacyLeadPath(pathname)) return null;

  return (
    <footer className="border-t-2 border-[#111111] bg-[#f5fbff] px-5 py-14 lg:px-10">
      <div className="mx-auto grid max-w-[1500px] gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-20">
        <div className="grid gap-5">
          <Wordmark />
          <SocialLinks />
        </div>

        <nav
          aria-label="Footer"
          className="grid grid-cols-2 gap-8 sm:grid-cols-4"
        >
          {footerColumns.map((col) => (
            <ul
              key={col.items[0]?.label ?? "footer-column"}
              className="-space-y-1.5"
            >
              {col.items.map((item) => (
                <FooterItem
                  key={item.label}
                  item={item}
                  highlighted={
                    col.items[0]?.label ===
                    footerColumns[footerColumns.length - 1]?.items[0]?.label
                  }
                />
              ))}
            </ul>
          ))}
        </nav>
      </div>
      <CopyrightLine className="mx-auto mt-10 max-w-[1500px] text-sm font-semibold text-slate-600" />
    </footer>
  );
}

function FooterItem({
  item,
  highlighted,
}: {
  item: NavItem;
  highlighted: boolean;
}) {
  const className = cn(
    "block py-3 text-sm font-black text-[#111111] uppercase transition hover:text-[#066a99] focus-visible:rounded-[6px] focus-visible:ring-2 focus-visible:ring-[#066a99] focus-visible:ring-offset-2 focus-visible:outline-none",
    highlighted && "text-[#066a99]",
  );

  if (item.external) {
    return (
      <li>
        <a
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          className={className}
        >
          {item.label}
        </a>
      </li>
    );
  }

  return (
    <li>
      <Link href={item.href} className={className}>
        {item.label}
      </Link>
    </li>
  );
}
