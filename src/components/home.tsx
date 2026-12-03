"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  BadgeCheck, Clock, Fish, MapPin, Menu, MessageCircle, Minus, Phone, Plus, Search,
  ShieldCheck, ShoppingCart, Sparkles, Trash2, Truck, Users, X,
} from "lucide-react";
import Image from "next/image";
import { useEffect, useMemo, useState, type ReactNode } from "react";

import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import {
  PRODUCT_CATEGORIES, PRODUCTS, formatPrice, productWhatsAppMessage,
  type Product, type ProductCategory,
} from "@/data/products";
import {
  CART_STORAGE_KEY, addToCart, getCartTotals, readCart, removeFromCart, setCartQuantity,
  type CartLine,
} from "@/lib/cart";
import { cn } from "@/lib/utils";

const PHONE = "9312243735";
const SECOND_PHONE = "9599298979";
const WA_NUMBER = "919312243735";
const BUSINESS_HOURS = [{ days: "Business hours", time: "Call or WhatsApp to confirm today’s timings" }];
const productIds = new Set(PRODUCTS.map((p) => p.id));
const prices = new Map(PRODUCTS.map((p) => [p.id, p.price]));
const productById = new Map(PRODUCTS.map((p) => [p.id, p]));
const waUrl = (message?: string) => `https://wa.me/${WA_NUMBER}${message ? `?text=${encodeURIComponent(message)}` : ""}`;
const nav: [string, string][] = [["Home", "home"], ["Our Menu", "menu"], ["About Us", "about"], ["Why Choose Us", "why"], ["Contact", "contact"]];

function CallNowButton({ className, label = "Call Now" }: { className?: string; label?: string }) {
  return <a href={`tel:${PHONE}`} className={cn("action-call inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-4 text-sm font-bold transition", className)}><Phone className="size-4" />{label}</a>;
}
function WhatsAppButton({ message, className, label = "WhatsApp" }: { message?: string; className?: string; label?: string }) {
  return <a href={waUrl(message)} target="_blank" rel="noreferrer" className={cn("action-whatsapp inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-4 text-sm font-bold transition", className)}><MessageCircle className="size-4" />{label}</a>;
}

export default function Home() {
  const [category, setCategory] = useState<ProductCategory>("All Products");
  const [query, setQuery] = useState("");
  const [heroImageIndex, setHeroImageIndex] = useState(0);
  const reduceMotion = useReducedMotion();
  const [lines, setLines] = useState<CartLine[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileNav, setMobileNav] = useState(false);
  const [added, setAdded] = useState<string | null>(null);

  useEffect(() => { setLines(readCart(localStorage.getItem(CART_STORAGE_KEY), productIds)); setLoaded(true); }, []);
  useEffect(() => { if (loaded) localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(lines)); }, [lines, loaded]);
  useEffect(() => {
    const interval = window.setInterval(() => {
      setHeroImageIndex((index) => (index + 1) % PRODUCTS.length);
    }, 2000);
    return () => window.clearInterval(interval);
  }, []);
  const totals = getCartTotals(lines, prices);
  const visible = useMemo(() => PRODUCTS.filter((p) => (category === "All Products" || p.categories.includes(category)) && p.name.toLowerCase().includes(query.trim().toLowerCase())), [category, query]);
  const heroImage = PRODUCTS[heroImageIndex]?.image.src ?? "";

  const add = (p: Product) => { setLines((c) => addToCart(c, p.id)); setAdded(p.id); setTimeout(() => setAdded(null), 1300); };
  const orderMessage = ["Hello MeatMe, I want to place an order.", "", ...lines.map((line, i) => { const p = productById.get(line.productId)!; return `${i + 1}. ${p.name} – ${p.weight} × ${line.quantity} – ${formatPrice(p.price)} each = ${formatPrice(p.price * line.quantity)}`; }), "", `Total: ${formatPrice(totals.subtotal)}`, "", "Please confirm my order."].join("\n");

  return <div className="min-h-screen overflow-x-hidden bg-background pb-20 md:pb-0">
    <header className="fixed inset-x-0 top-0 z-40 border-b bg-background/95 backdrop-blur">
      <div className="mx-auto w-[95%] flex h-18 max-w-none items-center justify-between gap-4">
        <a href="#home" className="brand-lockup min-w-0"><Image src="/logo-mark.png" alt="MEATME logo" width={44} height={44} priority className="brand-mark" /><span className="min-w-0"><span className="block font-display text-2xl font-bold tracking-[.16em] text-gold">MEATME</span><span className="hidden text-[11px] uppercase tracking-[.16em] text-muted-foreground sm:block">Exceptional Meats, Delivered Fresh.</span></span></a>
        <nav aria-label="Main navigation" className="hidden items-center gap-6 lg:flex">{nav.map(([l, id]) => <a key={id} href={`#${id}`} className="text-sm text-muted-foreground transition hover:text-gold">{l}</a>)}</nav>
        <div className="flex items-center gap-2">
          <CallNowButton className="hidden xl:inline-flex" /><WhatsAppButton className="hidden xl:inline-flex" />
          <button aria-label={`Open cart, ${totals.itemCount} items`} onClick={() => setCartOpen(true)} className="relative grid size-11 place-items-center rounded-md border hover:border-gold"><ShoppingCart className="size-5" />{totals.itemCount > 0 && <span className="absolute -right-2 -top-2 grid min-w-6 place-items-center rounded-full bg-burgundy px-1 text-xs font-bold">{totals.itemCount}</span>}</button>
          <button aria-label="Open navigation" onClick={() => setMobileNav(!mobileNav)} className="grid size-11 place-items-center rounded-md border lg:hidden">{mobileNav ? <X /> : <Menu />}</button>
        </div>
      </div>
      {mobileNav && <nav className="border-t px-4 py-3 lg:hidden">{nav.map(([l, id]) => <a key={id} onClick={() => setMobileNav(false)} href={`#${id}`} className="block py-3 text-foreground">{l}</a>)}</nav>}
    </header>

    <main className="pt-18">
      <section id="home" className="hero-photo relative flex min-h-[650px] items-center overflow-hidden border-b">
        <AnimatePresence initial={false}>
          <motion.img
            key={heroImage}
            src={heroImage}
            alt=""
            aria-hidden="true"
            className="hero-image"
            initial={reduceMotion ? false : { x: "100%" }}
            animate={{ x: 0 }}
            {...(reduceMotion ? {} : { exit: { x: "-100%" } })}
            transition={{ duration: reduceMotion ? 0 : 0.8, ease: [0.22, 1, 0.36, 1] }}
          />
        </AnimatePresence>

        <div aria-hidden="true" className="hero-image-shade absolute inset-0 z-0" />

        <div className="relative z-10 mx-auto w-[95%] max-w-none py-20">
          {/* Width increased from max-w-2xl to max-w-4xl */}
          <div className="max-w-4xl animate-in fade-in slide-in-from-bottom-4 duration-700">
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-gold/50 bg-background/50 px-4 py-2 text-xs font-bold uppercase tracking-[.18em] text-gold">
              <Sparkles className="size-4" />
              Exceptional Meats, Delivered Fresh
            </p>

            <h1 className="font-display text-5xl font-bold leading-[.95] tracking-tight sm:text-7xl lg:text-[5rem]">
              YOUR SOURCE FOR <span className="text-gold">FRESH CUTS</span>
            </h1>

            {/* Width increased from max-w-xl to max-w-2xl */}
            <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
              Premium Quality Meat, Hygienically Processed &amp; Delivered Fresh to Your Doorstep.
            </p>

            {/* Width increased from max-w-xl to max-w-2xl */}
            <div className="mt-7 grid max-w-2xl grid-cols-2 gap-3.5 text-sm sm:text-base">
              {["Premium Quality", "Hygienic & Fresh", "Home Delivery Available", "Trusted Value"].map((x) => (
                <span key={x} className="flex items-center gap-2">
                  <BadgeCheck className="size-4 shrink-0 text-gold" />
                  {x}
                </span>
              ))}
            </div>

            <div className="mt-7 border-l-2 border-burgundy pl-4 text-sm font-bold tracking-wider text-gold">
              FREE HOME DELIVERY &middot; WITHIN 3KM RADIUS &middot; SERVING NOIDA SECTOR 150
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#menu"
                className="action-cart inline-flex min-h-11 items-center gap-2 rounded-md px-5 font-bold"
              >
                Explore Our Menu
              </a>
              <CallNowButton />
              <WhatsAppButton label="Order on WhatsApp" message="Hello MeatMe, I want to place an order." />
            </div>
          </div>
        </div>
      </section>

      <section id="menu" className="mx-auto w-[95%] max-w-none scroll-mt-20 py-20">
        <SectionTitle kicker="Fresh & ready to order" title="Our Menu" text="Choose your cuts, call us directly, order on WhatsApp, or build a basket." />
        <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex gap-2 overflow-x-auto pb-2">{PRODUCT_CATEGORIES.map((c) => <button key={c} onClick={() => setCategory(c)} className={cn("shrink-0 rounded-full border px-4 py-2 text-sm transition", category === c ? "border-gold bg-gold text-primary-foreground" : "text-muted-foreground hover:border-gold")}>{c}</button>)}</div>
          <label className="flex min-h-11 items-center gap-2 rounded-md border bg-card px-3 lg:w-72"><Search className="size-4 text-muted-foreground" /><span className="sr-only">Search menu</span><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search menu" className="w-full bg-transparent outline-none placeholder:text-muted-foreground" /></label>
        </div>
        {visible.length ? <div className="mt-8 grid gap-5 min-[520px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{visible.map((p) => <ProductCard key={p.id} product={p} added={added === p.id} onAdd={() => add(p)} />)}</div> : <p className="mt-10 rounded-lg border p-10 text-center text-muted-foreground">No products match your search.</p>}
      </section>

      <section id="why" className="border-y bg-card/40 py-20"><div className="mx-auto w-[95%] max-w-none"><SectionTitle kicker="The MeatMe promise" title="Why Choose MeatMe" />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{[[BadgeCheck, "Premium Quality Meats", "Carefully selected fresh meat."], [ShieldCheck, "Hygienically Processed", "Clean and safe for your family."], [Truck, "On-Time Delivery", "Freshness at your doorstep."], [Users, "Trusted by Families", "Quality you can rely on."]].map(([Icon, t, d]) => { const I = Icon as typeof Truck; return <article key={t as string} className="rounded-lg border bg-card p-6"><I className="size-9 text-gold" /><h3 className="mt-5 font-display text-xl font-bold">{t as string}</h3><p className="mt-2 text-muted-foreground">{d as string}</p></article>; })}</div>
      </div></section>

      <section className="mx-auto w-[95%] grid max-w-none gap-10 py-20 lg:grid-cols-2 lg:items-center">
        <div className="relative grid min-h-80 place-items-center rounded-lg border bg-burgundy/30"><div className="grid size-44 place-items-center rounded-full border border-gold/40 bg-background/60"><Truck className="size-24 text-gold" /></div><span className="absolute right-[25%] top-[20%] rounded-full bg-gold p-3 text-primary-foreground"><MapPin /></span></div>
        <div><SectionTitle kicker="Delivery" title="Fresh Meat Delivered to Your Doorstep" align="left" /><ul className="mt-7 space-y-4 text-lg">{["Free Home Delivery", "3KM Delivery Radius", "Serving Noida Sector 150"].map((x) => <li key={x} className="flex gap-3"><MapPin className="text-gold" />{x}</li>)}</ul><p className="mt-6 text-sm text-muted-foreground">Delivery availability is subject to the service area.</p></div>
      </section>

      <section id="about" className="logo-bg border-y bg-card/40 py-24"><div className="mx-auto max-w-4xl px-4 text-center"><SectionTitle kicker="Our story" title="About MeatMe" /><p className="mt-7 text-lg leading-8 text-muted-foreground">At MeatMe, we believe in delivering exceptional quality meats with freshness, hygiene, and convenience. From premium chicken and mutton cuts to delicious ready-to-cook options, we make ordering fresh meat simple and convenient for your family.</p></div></section>

      <section id="contact" className="logo-bg logo-bg-side mx-auto w-[95%] max-w-none py-20"><div className="grid gap-8 rounded-lg border bg-card p-6 md:p-10 lg:grid-cols-[1.2fr_.8fr]">
        <div><SectionTitle kicker="Contact" title="MEATME – Exceptional Meats, Delivered Fresh." align="left" /><div className="mt-8 grid gap-5 sm:grid-cols-2"><Info icon={<Phone />} title="Phone numbers"><a href={`tel:${PHONE}`}>{PHONE}</a><br /><a href={`tel:${SECOND_PHONE}`}>{SECOND_PHONE}</a></Info><Info icon={<MapPin />} title="Location">Noida Sector 150</Info><Info icon={<Truck />} title="Delivery">Free Home Delivery Within 3KM Radius</Info><Info icon={<Clock />} title="Business hours">{BUSINESS_HOURS.map((h) => <span key={h.days}>{h.time}</span>)}</Info></div></div>
        <div className="flex flex-col justify-center gap-3"><CallNowButton /><WhatsAppButton message="Hello MeatMe, I want to place an order." /></div>
      </div></section>
    </main>

    <footer className="logo-bg logo-bg-side border-t bg-card/50 py-12"><div className="mx-auto w-[95%] grid max-w-none grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-2"><div><Image src="/logo.png" alt="MEATME – Exceptional Meats, Delivered Fresh" width={120} height={120} className="mb-3 rounded-md" /><p className="font-display text-2xl font-bold tracking-[.16em] text-gold">MEATME</p><p className="mt-2 text-sm text-muted-foreground">Exceptional Meats, Delivered Fresh.</p></div><FooterLinks title="Quick links" items={nav.map(([l, id]) => [l, `#${id}`])} /><FooterLinks title="Menu" items={[...PRODUCT_CATEGORIES.slice(1).map((c): [string, string] => [c, `/menu/${c.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-")}`]), ["Delivery areas", "/delivery"], ["Meat guides", "/guides"], ["FAQ", "/faq"]]} /><div className="space-y-2 text-sm text-muted-foreground"><p className="font-bold text-foreground">Contact</p><p>{PHONE} · {SECOND_PHONE}</p><p>Noida Sector 150</p><p>Free delivery within 3KM radius</p><div className="flex flex-col gap-2 pt-2 sm:flex-row"><CallNowButton className="px-3" /><WhatsAppButton label="WhatsApp Order" className="px-3" /></div></div></div><p className="mx-auto w-[95%] mt-10 max-w-none border-t pt-6 text-sm text-muted-foreground">© {new Date().getFullYear()} MEATME. All rights reserved.</p></footer>

    <div className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 gap-2 border-t bg-background/95 p-2 backdrop-blur md:hidden"><CallNowButton /><WhatsAppButton /></div>
    <CartDrawer open={cartOpen} setOpen={setCartOpen} lines={lines} setLines={setLines} totals={totals} message={orderMessage} loaded={loaded} />
  </div>;
}

function ProductCard({ product, onAdd, added }: { product: Product; onAdd: () => void; added: boolean }) {
  return <article className="group overflow-hidden rounded-lg border bg-card transition hover:-translate-y-1 hover:border-gold/60">
    <Image src={product.image} alt={product.name} width={720} height={720} sizes="(min-width:1280px) 25vw, (min-width:1024px) 33vw, (min-width:520px) 50vw, 100vw" className="product-photo w-full transition duration-500 group-hover:scale-[1.03]" />
    <div className="p-4"><h3 className="min-h-12 font-display text-lg font-bold leading-tight">{product.name}</h3><div className="mt-3 flex items-end justify-between"><span className="text-sm text-muted-foreground">{product.weight}</span><span className="text-xl font-black text-gold">{formatPrice(product.price)}</span></div>
      <div className="mt-4 grid grid-cols-2 gap-2"><CallNowButton className="px-2" /><WhatsAppButton className="px-2" message={productWhatsAppMessage(product)} /></div>
      <button onClick={onAdd} className="action-cart mt-2 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-md text-sm font-bold"><ShoppingCart className="size-4" />{added ? "Added to Cart" : "Add to Cart"}</button>
    </div>
  </article>;
}

function CartDrawer({ open, setOpen, lines, setLines, totals, message, loaded }: { open: boolean; setOpen: (v: boolean) => void; lines: CartLine[]; setLines: React.Dispatch<React.SetStateAction<CartLine[]>>; totals: { itemCount: number; subtotal: number }; message: string; loaded: boolean }) {
  return <Sheet open={open} onOpenChange={setOpen}><SheetContent className="flex w-full flex-col p-0 sm:max-w-md"><SheetHeader className="border-b p-5 pr-12 text-left"><SheetTitle className="font-display text-2xl">Your Cart</SheetTitle><SheetDescription>{totals.itemCount} item{totals.itemCount === 1 ? "" : "s"}</SheetDescription></SheetHeader>
    <div className="flex-1 overflow-y-auto p-5">{!loaded ? <p className="text-muted-foreground">Loading your cart…</p> : !lines.length ? <div className="grid h-full place-items-center text-center"><div><ShoppingCart className="mx-auto size-14 text-gold" /><p className="mt-4 font-display text-xl">Your cart is empty</p><p className="mt-2 text-sm text-muted-foreground">Add fresh cuts from the menu to start your order.</p></div></div> : <ul className="space-y-4">{lines.map((line) => { const p = productById.get(line.productId)!; return <li key={p.id} className="flex gap-3 rounded-lg border p-3"><Image src={p.image} alt="" width={80} height={80} className="size-20 rounded object-cover" /><div className="min-w-0 flex-1"><p className="font-bold">{p.name}</p><p className="text-sm text-muted-foreground">{p.weight} · {formatPrice(p.price)}</p><div className="mt-2 flex items-center gap-2"><Qty label="Decrease" onClick={() => setLines((c) => setCartQuantity(c, p.id, line.quantity - 1))}><Minus className="size-3" /></Qty><span className="w-6 text-center">{line.quantity}</span><Qty label="Increase" onClick={() => setLines((c) => setCartQuantity(c, p.id, line.quantity + 1))}><Plus className="size-3" /></Qty><button aria-label={`Remove ${p.name}`} onClick={() => setLines((c) => removeFromCart(c, p.id))} className="ml-auto p-2 text-muted-foreground hover:text-destructive"><Trash2 className="size-4" /></button></div></div></li>; })}</ul>}</div>
    <div className="border-t p-5"><div className="mb-4 flex justify-between text-lg font-bold"><span>Total</span><span className="text-gold">{formatPrice(totals.subtotal)}</span></div><div className="grid gap-2"><WhatsAppButton label="Order on WhatsApp" message={lines.length ? message : ""} className={!lines.length ? "pointer-events-none opacity-50" : ""} /><CallNowButton label="Call to Place Order" /></div></div>
  </SheetContent></Sheet>;
}

function Qty({ children, label, onClick }: { children: ReactNode; label: string; onClick: () => void }) { return <button aria-label={label} onClick={onClick} className="grid size-8 place-items-center rounded border hover:border-gold">{children}</button>; }
function SectionTitle({ kicker, title, text, align = "center" }: { kicker: string; title: string; text?: string; align?: "center" | "left" }) { return <div className={align === "center" ? "mx-auto max-w-2xl text-center" : ""}><p className="text-xs font-bold uppercase tracking-[.22em] text-gold">{kicker}</p><h2 className="mt-3 font-display text-4xl font-bold tracking-tight md:text-5xl">{title}</h2>{text && <p className="mt-4 text-muted-foreground">{text}</p>}<div className={cn("gold-rule mt-5 w-24", align === "center" && "mx-auto")} /></div>; }
function Info({ icon, title, children }: { icon: ReactNode; title: string; children: ReactNode }) { return <div className="flex gap-3"><span className="text-gold">{icon}</span><div><p className="font-bold">{title}</p><div className="mt-1 text-sm text-muted-foreground">{children}</div></div></div>; }
function FooterLinks({ title, items }: { title: string; items: [string, string][] }) { return <div><p className="font-bold">{title}</p><ul className="mt-3 space-y-2 text-sm text-muted-foreground">{items.map(([l, h]) => <li key={l}><a href={h} className="hover:text-gold">{l}</a></li>)}</ul></div>; }
