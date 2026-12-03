import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { CATEGORY_PAGES } from "@/data/seo-content";
import { SITE, waLink } from "@/lib/site";

export function CtaButtons({ message, className = "" }: { message?: string; className?: string }) {
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      <a href={`tel:${SITE.phone}`} className="action-call inline-flex min-h-11 items-center rounded-md px-5 text-sm font-bold">Call Now</a>
      <a href={waLink(message)} target="_blank" rel="noreferrer" className="action-whatsapp inline-flex min-h-11 items-center rounded-md px-5 text-sm font-bold">Order on WhatsApp</a>
    </div>
  );
}

export function Crumbs({ items }: { items: { name: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
      <ol className="flex flex-wrap gap-2">
        <li><Link href="/" className="hover:text-gold">Home</Link></li>
        {items.map((i) => (
          <li key={i.name} className="flex gap-2"><span>/</span>{i.href ? <Link href={i.href} className="hover:text-gold">{i.name}</Link> : <span className="text-foreground">{i.name}</span>}</li>
        ))}
      </ol>
    </nav>
  );
}

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background pb-16 md:pb-0">
      <a href="#content" className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:rounded-md focus:bg-primary focus:px-3 focus:py-2 focus:text-primary-foreground">Skip to content</a>
      <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur">
        <div className="mx-auto w-[95%] flex h-16 max-w-none items-center justify-between gap-4">
          <Link href="/" className="brand-lockup font-display text-2xl font-bold tracking-[.16em] text-gold"><Image src="/logo-mark.png" alt="MEATME logo" width={44} height={44} priority className="brand-mark" />MEATME</Link>
          <nav aria-label="Main" className="flex items-center gap-4 text-sm text-muted-foreground">
            <Link href="/#menu" className="hover:text-gold">Menu</Link>
            <Link href="/delivery" className="hidden hover:text-gold sm:inline">Delivery</Link>
            <Link href="/guides" className="hidden hover:text-gold sm:inline">Guides</Link>
            <Link href="/faq" className="hover:text-gold">FAQ</Link>
            <Link href="/contact" className="hover:text-gold">Contact</Link>
          </nav>
        </div>
      </header>
      <main id="content" className="logo-bg logo-bg-side mx-auto w-[95%] max-w-none py-10">{children}</main>
      <footer className="border-t bg-card/50 py-10">
        <div className="mx-auto w-[95%] grid max-w-none gap-8 text-sm text-muted-foreground md:grid-cols-4">
          <div><p className="font-display text-xl font-bold tracking-[.16em] text-gold">MEATME</p><p className="mt-2">{SITE.tagline}</p><p className="mt-2">{SITE.locality}, {SITE.region}</p></div>
          <div><p className="font-bold text-foreground">Menu</p><ul className="mt-2 space-y-1">{CATEGORY_PAGES.map((c) => <li key={c.slug}><Link className="hover:text-gold" href={`/menu/${c.slug}`}>{c.name}</Link></li>)}</ul></div>
          <div><p className="font-bold text-foreground">Learn</p><ul className="mt-2 space-y-1"><li><Link className="hover:text-gold" href="/guides">Meat guides</Link></li><li><Link className="hover:text-gold" href="/faq">FAQ</Link></li><li><Link className="hover:text-gold" href="/delivery">Delivery areas</Link></li><li><Link className="hover:text-gold" href="/about">About</Link></li></ul></div>
          <div><p className="font-bold text-foreground">Contact</p><p className="mt-2">{SITE.phone} · {SITE.phone2}</p><p>Free delivery within {SITE.deliveryRadiusKm} km</p></div>
        </div>
        <p className="mx-auto w-[95%] mt-8 max-w-none border-t pt-4 text-xs text-muted-foreground">© {new Date().getFullYear()} MEATME. All rights reserved.</p>
      </footer>
      <div className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 gap-2 border-t bg-background/95 p-2 backdrop-blur md:hidden">
        <a href={`tel:${SITE.phone}`} className="action-call inline-flex min-h-11 items-center justify-center rounded-md text-sm font-bold">Call Now</a>
        <a href={waLink()} target="_blank" rel="noreferrer" className="action-whatsapp inline-flex min-h-11 items-center justify-center rounded-md text-sm font-bold">WhatsApp</a>
      </div>
    </div>
  );
}

export function PopularSearches({ keywords }: { keywords: string[] }) {
  if (!keywords.length) return null;
  return (
    <section className="mt-12 border-t pt-6">
      <h2 className="font-display text-xl font-bold">Popular searches</h2>
      <ul className="mt-3 flex flex-wrap gap-2 text-xs text-muted-foreground">
        {keywords.map((k) => <li key={k} className="rounded-full border px-3 py-1">{k}</li>)}
      </ul>
    </section>
  );
}
