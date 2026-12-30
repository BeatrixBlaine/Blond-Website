import { specialHoursNotice } from "@/lib/schedule";
import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Phone, Mail, ZoomIn } from "lucide-react";
import type { CartItem } from "@/pages/Cart";
import { PRODUCTS } from "@/data/products";
import { MENU_ITEMS } from "@/data/menu";
import { STORY_PARTS } from "@/data/story";
import { BRAND, BG, DEEP, CONTAINER, SECTION, H2, EYEBROW, r } from "@/lib/theme";
import { Reveal, RevealPhoto } from "@/app/components/Reveal";
import PhotoLightbox from "@/app/components/PhotoLightbox";
import {
  Menu,
  X,
  MapPin,
  Plus,
  Minus,
  ExternalLink,
  Instagram,
  ShoppingBag,
} from "lucide-react";
import { ChevronLeft, ChevronRight } from "lucide-react";

// Logo
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import { NightSky, Bow } from "@/app/components/Christmas";
import { CHRISTMAS_ON, NIGHT_BG, NIGHT_TEXT, NIGHT_BUTTON_TEXT, GOLD_LIGHT, BLOCK_FULL, BLOCK_CARD, RED_GRADIENT } from "@/lib/christmas";
import croissantIcon from "@/imports/IMG_1730.png";
import blondLogo from "@/imports/IMG_1732__1_-1.png";

// gallery pic
import danish1 from "@/imports/1.jpeg";
import danish2 from "@/imports/2.jpeg";
import danish3 from "@/imports/3.jpeg";
import danish4 from "@/imports/4.jpeg";
import danish5 from "@/imports/tomatoconfit.jpeg";
import danish6 from "@/imports/tomatoconfit2.jpeg";
import hazelnut2 from "@/imports/hazelnut2.jpeg";
import eggTart from "@/imports/eggTart.jpeg";
import beefSpecial from "@/imports/beefSpecial.jpeg";
import mixBerry from "@/imports/mixBerry.jpeg";
import spinach from "@/imports/spinach1.jpeg";

import storefront from "@/imports/storefront10.jpeg";

// Menu photos
import menuPainAuChocolat from "@/imports/painAu.jpeg";
import menuHazelnut from "@/imports/hazelnut1.jpeg";
import menuCookiesOriginal from "@/imports/cookiesOriginal.jpeg";

const NAV_LINKS = [
  { label: "Home", id: "home" },
  { label: "Our Story", id: "story" },
  { label: "Our Menu", id: "menu" },
  { label: "Pre-Order", id: "order" },
  { label: "Visit Us", id: "address" },
  { label: "FAQ", id: "faq" },
  { label: "Inquiries", id: "inquiries" },
];

// The three items shown on the home page. The full menu is on the Menu page.
const MENU_PHOTOS: Record<string, string> = {
  "c-02": menuPainAuChocolat,
  "c-07": menuHazelnut,
  "ck-01": menuCookiesOriginal,
};
const FEATURED = MENU_ITEMS.filter((item) => item.productId in MENU_PHOTOS);

// Pre-order steps
const ORDER_STEPS = [
  {
    n: "01",
    title: "Place your order",
    desc: "Choose your pastries, plus a pick-up date and time. Please order at least 1 day in advance.",
  },
  {
    n: "02",
    title: "Confirm on WhatsApp",
    desc: "Your order continues to WhatsApp, where we check everything with you and send the payment options.",
  },
  {
    n: "03",
    title: "Pay and pick up",
    desc: "Your order is confirmed once payment has been received. Then just come by and skip the queue.",
  },
];

const GALLERY_IMAGES = [
  { id: "1", src: hazelnut2, alt: "hazelnut2" },
  { id: "2", src: beefSpecial, alt: "beefSpecial" },
  { id: "3", src: danish3, alt: "danish3" },
  { id: "4", src: mixBerry, alt: "mixBerry" },
  { id: "5", src: eggTart, alt: "eggTart" },
  { id: "6", src: danish6, alt: "danish6" },
  { id: "7", src: spinach, alt: "spinach" },
];

const FAQS = [
  {
    q: "Do you offer pre-orders?",
    a: "Yes! We offer pre-orders on selected items so you never miss your favourites. Check the Order section for the link to place your request. Orders are confirmed once we have replied.",
  },
  {
    q: "Do I have to queue for both takeaway and dine-in?",
    a: "Yes, please. We have one cashier for both takeaway and dine-in, so everyone joins the same queue. If there's a wait, you're welcome to have a seat on the bench by the left side of the bakery while waiting your turn.",
  },
  {
    q: "When is the best time to visit?",
    a: "We open at 7.30 AM on weekdays and 7.00 AM on weekends. If you'd like to enjoy the widest pastry selection, we'd recommend visiting before 9:00 AM, as some pastries tend to sell out early.",
  },
  {
    q: "When is everything available?",
    a: "Every day is a little different. Most of our full selection is usually on the shelves by 9:00-10.00 AM, though some pastries arrive earlier and others later, depending on the day's bake. If there's something you've been looking forward to, we'd always recommend coming earlier in the day.",
  },
  {
    q: "What time do you usually sell out?",
    a: "It really depends on the day! We bake in small batches and keep baking throughout the day, especially on weekends, so there's no fixed sell-out time. Saturdays and Sundays are our busiest days, and we often sell out before 5:00 PM. On weekdays, we usually still have a selection available until closing. If you're hoping for a quieter visit, Thursday is usually our calmest day.",
  },
  {
    q: "Are you available on any delivery platforms?",
    a: "Not at the moment. We're currently an in-store bakery, but we do take pre-orders through WhatsApp. As we're a small team, replies may take a little longer, especially during busy mornings. There may also be times when we temporarily pause online orders so we can focus on serving everyone in the bakery.",
  },
  {
    q: "Are your pastries halal?",
    a: "Yes. We use ingredients that are considered halal throughout our menu. While we're not halal certified, we don't use pork, lard, or alcohol in our pastries.",
  },
  {
    q: "Are you pet-friendly?",
    a: "Yes, we'd love to meet your furry friends. Pets are welcome in our outdoor area. As our bakery is quite small, we kindly ask that they stay outside the shop.",
  },
];

interface HomeProps {
  cartItems: CartItem[];
  onAddItem: (productId: string) => void;
  onIncreaseQuantity: (productId: string) => void;
  onDecreaseQuantity: (productId: string) => void;
}

export default function Home({ cartItems, onAddItem, onIncreaseQuantity, onDecreaseQuantity }: HomeProps) {
  const navigate = useNavigate();
  const [zoomId, setZoomId] = useState<string | null>(null); // menu item shown in the large photo view
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const galleryRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollLeftRef = useRef(0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMobileOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const onGalleryMouseDown = (e: React.MouseEvent) => {
    if (!galleryRef.current) return;
    isDragging.current = true;
    startX.current = e.pageX - galleryRef.current.offsetLeft;
    scrollLeftRef.current = galleryRef.current.scrollLeft;
    galleryRef.current.style.cursor = "grabbing";
  };
  const onGalleryMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current || !galleryRef.current) return;
    e.preventDefault();
    const x = e.pageX - galleryRef.current.offsetLeft;
    galleryRef.current.scrollLeft = scrollLeftRef.current - (x - startX.current) * 2;
  };
  const onGalleryMouseUp = () => {
  isDragging.current = false;

  if (galleryRef.current) {
    galleryRef.current.style.cursor = "grab";
  }
  };

  const scrollGallery = (direction: "left" | "right") => {
  if (!galleryRef.current) return;

  const amount = galleryRef.current.clientWidth * 0.7;

  galleryRef.current.scrollBy({
    left: direction === "right" ? amount : -amount,
    behavior: "smooth",
  });
  };

  return (
    <div style={{ backgroundColor: BG, color: BRAND }}>

      {/* ── Navbar ── */}
      <header
        className="fixed top-0 left-0 right-0 z-50"
        style={{
          backgroundColor: CHRISTMAS_ON ? "rgba(31,53,42,0.94)" : `rgba(255,249,241,0.96)`,
          backdropFilter: "blur(8px)",
          borderBottom: CHRISTMAS_ON ? "1px solid rgba(201,162,75,0.35)" : `1px solid ${r(0.12)}`,
          boxShadow: CHRISTMAS_ON ? "none" : `0 1px 12px ${r(0.06)}`,
          opacity: scrolled ? 1 : 0,
          pointerEvents: scrolled ? "auto" : "none",
          transition: "opacity 0.5s ease",
        }}
      >
        <nav className={`${CONTAINER} flex items-center justify-between`} style={{ height: 68 }}>
          <button
            onClick={() => scrollTo("home")}
            className="flex items-center gap-2 hover:opacity-60 transition-opacity"
          >
            <ImageWithFallback
              src={croissantIcon}
              alt="BLOND"
              className="h-10 w-auto object-contain"
              style={CHRISTMAS_ON ? { filter: "brightness(0) invert(0.93)" } : { mixBlendMode: "multiply" }}
            />
          </button>

          <ul className="hidden md:flex items-center gap-9">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <button
                  onClick={() => scrollTo(link.id)}
                  className="text-sm tracking-[0.12em] uppercase transition-colors duration-200"
                  style={{ color: CHRISTMAS_ON ? "rgba(246,238,221,0.75)" : r(0.55) }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = CHRISTMAS_ON ? GOLD_LIGHT : BRAND)}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = CHRISTMAS_ON ? "rgba(246,238,221,0.75)" : r(0.55))}
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>

          <button
            className="md:hidden p-1 transition-opacity hover:opacity-60"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
            style={{ color: CHRISTMAS_ON ? NIGHT_TEXT : BRAND }}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>

        <div
          className={`fixed top-4 right-4 w-44
            bg-[#FFF9F1] z-[60] shadow-2xl
            rounded-2xl
            transform transition-transform duration-300 md:hidden
            ${mobileOpen ? "translate-x-0" : "translate-x-[120%]"}`}
        >
          {/* Close button */}
          <div className="flex justify-end px-5 pt-5">
            <button
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
              className="p-1 hover:opacity-60 transition-opacity"
              style={{ color: BRAND }}
            >
              <X size={21} />
            </button>
          </div>

          {/* Navigation */}
          <ul className="px-7 pt-5 pb-8 flex flex-col gap-5">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <button
                  onClick={() => scrollTo(link.id)}
                  className="text-sm tracking-[0.12em] uppercase
                            transition-opacity hover:opacity-60"
                  style={{ color: r(0.65) }}
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </header>

      {/* ── Hero — full-bleed photo, editorial spread layout ── */}
      <section
        id="home"
        className="relative min-h-[100svh] flex flex-col overflow-hidden"
        style={CHRISTMAS_ON ? { background: NIGHT_BG } : undefined}
      >
        {CHRISTMAS_ON && <NightSky />}
        {/* Background photo */}
        {/* <div className="absolute inset-0">
          <img
            // src="https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=1800&h=1200&fit=crop&auto=format"
            src={hero}
            alt="Golden butter croissants fresh from the oven"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a0c05]/55 via-[#1a0c05]/20 to-[#1a0c05]/75" />
        </div> */}

        {/* Top bar — label row */}
        <div className="relative flex items-center justify-between px-6 lg:px-12 pt-8">
          <p
            className="text-xs tracking-[0.4em] uppercase font-sans"
            style={{ color: "rgba(255,249,241,0.5)" }}
          >
            
          </p>
          <p
            className="text-xs tracking-[0.3em] uppercase font-sans hidden sm:block"
            style={{ color: "rgba(255,249,241,0.35)" }}
          >
            
          </p>
        </div>

        {/* Centre — BLOND logo, very large */}
        <Reveal variant="logo" className="absolute inset-0 flex items-center justify-center px-6 pointer-events-none">
          <div className="relative">
            <ImageWithFallback
              src={blondLogo}
              alt="BLOND"
              className="w-72 sm:w-96 md:w-[520px] lg:w-[640px] xl:w-[720px] object-contain"
              style={CHRISTMAS_ON ? { filter: "brightness(0) invert(0.93) sepia(0.25)" } : {}}
            />
            {CHRISTMAS_ON && (
              <span
                className="absolute inset-x-0 top-1/2 mt-[70px] block text-center font-display text-2xl italic md:mt-[90px] md:text-4xl lg:mt-[110px]"
                style={{ color: GOLD_LIGHT }}
              >
                Merry Christmas
              </span>
            )}
          </div>
        </Reveal>

        {/* Scroll indicator */}
        <div className="absolute bottom-[160px] sm:bottom-28 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 sm:gap-3">
          {/* <span
            className="text-[9px] sm:text-[10px] tracking-[0.35em] sm:tracking-[0.4em] uppercase font-sans whitespace-nowrap"
            style={{ fontWeight: 500, color: BRAND }}
          >
            Scroll Down
          </span>

          <span
            className="w-px h-8 sm:h-12 animate-scroll-line"
            style={{ backgroundColor: "rgba(12, 12, 12, 0.5)" }}
          /> */}
        </div>

        {/* Bottom bar */}
        <div className="relative mt-auto flex flex-col sm:flex-row items-center sm:items-end justify-between gap-5 sm:gap-6 px-6 lg:px-12 pb-8 sm:pb-12">

          {/* Subtitle */}
          <Reveal
            as="p"
            delay={3}
            className="text-center sm:text-left text-base md:text-lg font-sans font-light leading-snug max-w-xs"
            style={{ fontWeight: 500, color: CHRISTMAS_ON ? NIGHT_TEXT : BRAND }}
          >
            A small neighbourhood bakery.
          </Reveal>

          {/* CTAs */}
          <Reveal delay={4} className="flex w-full sm:w-auto gap-2 sm:gap-3">

          {/* Our Story */}
          <button
            onClick={() => scrollTo("story")}
            className="flex-1 rounded sm:flex-none px-3 sm:px-8 py-3 text-[9px] sm:text-sm tracking-[0.08em] sm:tracking-[0.15em] uppercase transition-all duration-300 font-sans whitespace-nowrap"
            style={CHRISTMAS_ON ? { backgroundColor: NIGHT_TEXT, color: NIGHT_BUTTON_TEXT } : { backgroundColor: BRAND, color: BG }}
            onMouseEnter={(e) =>
              ((e.currentTarget as HTMLElement).style.opacity = "0.85")
            }
            onMouseLeave={(e) =>
              ((e.currentTarget as HTMLElement).style.opacity = "1")
            }
          >
            Our Story
          </button>

          {/* View Menu */}
          <button
            onClick={() => scrollTo("menu")}
            className="flex-1 rounded sm:flex-none px-3 sm:px-8 py-3 text-[9px] sm:text-sm tracking-[0.08em] sm:tracking-[0.15em] uppercase transition-all duration-300 font-sans whitespace-nowrap"
            style={CHRISTMAS_ON ? { backgroundColor: NIGHT_TEXT, color: NIGHT_BUTTON_TEXT } : { backgroundColor: BRAND, color: BG }}
            onMouseEnter={(e) =>
              ((e.currentTarget as HTMLElement).style.opacity = "0.85")
            }
            onMouseLeave={(e) =>
              ((e.currentTarget as HTMLElement).style.opacity = "1")
            }
          >
            Our Menu
          </button>

          {/* Pre-order */}
          <button
            onClick={() => scrollTo("order")}
            className="flex-1 rounded sm:flex-none px-3 sm:px-8 py-3 text-[9px] sm:text-sm tracking-[0.08em] sm:tracking-[0.15em] uppercase transition-all duration-300 font-sans whitespace-nowrap"
            style={CHRISTMAS_ON ? { backgroundColor: NIGHT_TEXT, color: NIGHT_BUTTON_TEXT } : { backgroundColor: BRAND, color: BG }}
            onMouseEnter={(e) =>
              ((e.currentTarget as HTMLElement).style.opacity = "0.85")
            }
            onMouseLeave={(e) =>
              ((e.currentTarget as HTMLElement).style.opacity = "1")
            }
          >
            Pre-order
          </button>

        </Reveal>
        </div>
      </section>

      {/* ── Gallery (drag-to-scroll) — right after hero ── */}
      {/* <section className="py-20 overflow-hidden" style={{ borderTop: `1px solid ${r(0.1)}` }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-12 mb-10">
            <div
              className="mb-6 text-xs font-bold uppercase tracking-[0.3em] font-sans"
              style={{ color: r(0.45) }}
            >
              A Taste Of What We Make
            </div>
        </div>

        

        <div className="relative">

        {/* Left button */}
        {/*<button
          onClick={() => scrollGallery("left")}
          aria-label="Scroll gallery left"
          className="
            absolute left-2 sm:left-4 lg:left-6
            top-1/2 -translate-y-1/2
            z-10
            w-10 h-10 sm:w-12 sm:h-12
            rounded-full
            bg-transparent
            text-white
            flex items-center justify-center
            hover:bg-white/20
            transition
          "
        >
          <ChevronLeft size={22} />
        </button>

        {/* Gallery */}
        {/*<div
          ref={galleryRef}
          className="
            flex gap-4
            overflow-x-auto
            scrollbar-hide
            pl-2 sm:pl-4 lg:pl-6
            pr-6
          "
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          }}
        >
          {GALLERY_IMAGES.map((img) => (
            <div
              key={img.id}
              className="
                flex-shrink-0
                overflow-hidden
                w-[45vw]
                sm:w-[240px]
                lg:w-[320px]
              "
              style={{
                height: "clamp(200px, 52vw, 430px)",
                backgroundColor: r(0.08),
              }}
            >
              <img
                src={img.src}
                alt={img.alt}
                draggable={false}
                className="
                  w-full h-full
                  object-cover
                  pointer-events-none
                  hover:scale-105
                  transition-transform
                  duration-700
                "
                style={{
                  filter: "saturate(0.85) brightness(1.03)",
                }}
              />
            </div>
          ))}
        </div>

        {/* Right button */}
        {/*<button
          onClick={() => scrollGallery("right")}
          aria-label="Scroll gallery right"
          className="
            absolute right-2 sm:right-4 lg:right-6
            top-1/2 -translate-y-1/2
            z-10
            w-10 h-10 sm:w-12 sm:h-12
            rounded-full
            bg-transparent
            text-white
            hover:bg-white/20
            flex items-center justify-center
            transition
          "
        >
          <ChevronRight size={22} />
        </button>

      </div>
      </section> */}

      {/* ── Story (short version, the full story is on its own page) ── */}
      <section
        id="story"
        className={SECTION}
        style={{ backgroundColor: BG, borderTop: `1px solid ${r(0.1)}` }}
      >
        <div className={`${CONTAINER} grid grid-cols-1 items-center gap-10 lg:grid-cols-[5fr_6fr] lg:gap-16`}>
          <RevealPhoto
            className="aspect-[4/3] overflow-hidden rounded-2xl lg:aspect-[4/5]"
            style={{ backgroundColor: r(0.08) }}
          >
            <img
              src={storefront}
              alt="The front door of Blond bakery"
              loading="lazy"
              className="h-full w-full object-cover"
              style={{ filter: "saturate(0.9) brightness(1.03)" }}
            />
          </RevealPhoto>

          <div>
            <Reveal as="p" delay={1} className={`${EYEBROW} !font-sans`} style={{ color: r(0.65) }}>
              Our story
            </Reveal>
            <Reveal as="h2" delay={2} className="font-display text-3xl leading-tight md:text-4xl" style={{ color: BRAND }}>
              “{STORY_PARTS[0][0]}”
            </Reveal>
            <Reveal
              as="p"
              delay={3}
              className="mt-5 max-w-lg line-clamp-4 font-sans text-justify text-sm font-light leading-relaxed md:text-[15px]"
              style={{ color: r(0.9) }}
            >
              {STORY_PARTS[0][1]}
            </Reveal>
            <Reveal
              as="button"
              delay={4}
              onClick={() => navigate("/story")}
              className="mt-7 font-sans text-sm underline underline-offset-[6px] transition-opacity hover:opacity-60"
              style={{ color: BRAND }}
            >
              Read the full story
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── Menu (three favourites, the full menu is on its own page) ── */}
      <section
        id="menu"
        className={`${SECTION} relative overflow-hidden`}
        style={CHRISTMAS_ON ? { background: RED_GRADIENT } : { backgroundColor: DEEP, borderTop: `1px solid ${r(0.1)}` }}
      >
        {/* Croissant background */}
        <img
          src={croissantIcon}
          alt=""
          aria-hidden="true"
          className="absolute pointer-events-none select-none"
          style={{
            width: "550px",
            right: "-120px",
            top: "80px",
            opacity: CHRISTMAS_ON ? 0.05 : 0.06,
            filter: CHRISTMAS_ON ? "brightness(0) invert(1)" : undefined,
            transform: "rotate(-12deg)",
          }}
        />
        <div className={`${CONTAINER} relative z-10`}>
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <Reveal>
              <h2 className={H2} style={{ color: CHRISTMAS_ON ? NIGHT_TEXT : BRAND }}>
                Our Menu
              </h2>
            </Reveal>
            <Reveal
              as="button"
              delay={1}
              onClick={() => navigate("/menu")}
              className="font-sans text-sm underline underline-offset-[6px] transition-opacity hover:opacity-60"
              style={{ color: CHRISTMAS_ON ? GOLD_LIGHT : BRAND }}
            >
              See everything
            </Reveal>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 lg:gap-8">
            {FEATURED.map((item, i) => (
              <Reveal key={item.productId} delay={i}>
                <RevealPhoto delay={i} className="mb-4 aspect-[3/2] overflow-hidden rounded-2xl sm:aspect-[4/5]">
                  {/* Tap or click opens the large view, where the item can be added to the bag */}
                  <button
                    type="button"
                    onClick={() => setZoomId(item.productId)}
                    aria-label={`View a larger photo of ${item.name}`}
                    className="group relative block h-full w-full cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E8465]"
                  >
                    <img
                      src={MENU_PHOTOS[item.productId]}
                      alt=""
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full opacity-100 shadow-sm transition-opacity duration-300 sm:opacity-0 sm:group-hover:opacity-100"
                      style={{ backgroundColor: "rgba(255,249,241,0.92)", color: BRAND }}
                    >
                      <ZoomIn size={16} />
                    </span>
                  </button>
                </RevealPhoto>
                <div className="flex items-baseline justify-between gap-3">
                  <p className="!font-sans text-base font-medium leading-snug" style={{ color: CHRISTMAS_ON ? NIGHT_TEXT : BRAND }}>
                    {item.name}
                  </p>
                  <span
                    className="whitespace-nowrap font-serif text-sm font-medium"
                    style={{ color: CHRISTMAS_ON ? NIGHT_TEXT : BRAND, fontFamily: '"Times New Roman", Times, serif' }}
                  >
                    {(PRODUCTS.find((p) => p.id === item.productId)?.price ?? 0) / 1000}k
                  </span>
                </div>
                {item.desc && (
                  <p className="mt-1 line-clamp-3 font-sans text-sm font-light leading-relaxed" style={{ color: CHRISTMAS_ON ? "rgba(246,238,221,0.85)" : r(0.82) }}>
                    {item.desc}
                  </p>
                )}
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Order ── */}
      <section id="order" className={`${SECTION} relative overflow-hidden`} style={BLOCK_FULL}>
        
        <div className={`relative ${CONTAINER}`}>

          <Reveal as="h2" className={`${H2} mb-8`} style={{ color: BG }}>
            Pre-order<br />
            <em>Available</em>
          </Reveal>

          <Reveal as="p" delay={1} className="max-w-xl mb-14 leading-relaxed !font-sans font-light" style={{ color: `rgba(255,249,241,0.85)` }}>
            Reserve your favourite pastries ahead of time, so you can simply come by, pick them up and skip the queue.
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-0 mb-14 text-left">
            {ORDER_STEPS.map((step, i) => (
              <Reveal
                key={step.n}
                delay={i + 1}
                className={i === 0 ? "md:pr-10" : "md:px-10 md:border-l"}
                style={{ borderColor: `rgba(255,249,241,0.25)` }}
              >
                <div className="font-display text-3xl mb-3" style={{ color: `rgba(255,249,241,0.55)` }}>
                  {step.n}
                </div>
                <div className="text-xl font-sans font-medium mb-2" style={{ color: BG }}>
                  {step.title}
                </div>
                <p className="font-sans text-justify font-light leading-relaxed" style={{ color: `rgba(255,249,241,0.82)` }}>
                  {step.desc}
                </p>
              </Reveal>
            ))}
          </div>

          <Reveal as="p" className="text-sm leading-relaxed font-sans font-light mb-10" style={{ color: `rgba(255,249,241,0.75)` }}>
            Larger orders, events or special requests? Get in touch through WhatsApp or email. We’d love to help.
          </Reveal>

          <Reveal delay={1}>
          <button
            onClick={() => {
              navigate("/cart");
              setTimeout(() => window.scrollTo(0, 0), 0);
            }}
            className="inline-flex rounded items-center gap-3 border px-10 py-4 text-sm tracking-[0.2em] uppercase transition-all duration-300 font-sans"
            style={{ borderColor: `rgba(255,249,241,0.45)`, color: BG, backgroundColor: "transparent", cursor: "pointer", font: "inherit" }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.backgroundColor = BG;
              (e.currentTarget as HTMLElement).style.color = BRAND;
              (e.currentTarget as HTMLElement).style.borderColor = BG;
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.backgroundColor = "transparent";
              (e.currentTarget as HTMLElement).style.color = BG;
              (e.currentTarget as HTMLElement).style.borderColor = `rgba(255,249,241,0.45)`;
            }}
          >
            Place a Pre-order
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ opacity: 0.5 }}>
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
              <polyline points="15 3 21 3 21 9"></polyline>
              <line x1="10" y1="14" x2="21" y2="3"></line>
            </svg>
          </button>
          </Reveal>
        </div>
      </section>

      {/* ── Address ── */}
      <section id="address" className={SECTION} style={{ backgroundColor: BG, borderTop: `1px solid ${r(0.1)}` }}>
        <div className={CONTAINER}>
          <Reveal className="mb-12 md:mb-16">
            <p className={`${EYEBROW} !font-sans`} style={{ color: BRAND, opacity: 0.8 }}>Visit us</p>
            <h2 className={H2} style={{ color: BRAND }}>
              Coming To Our Bakery
            </h2>
          </Reveal>

          <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
            {/* Map */}
            <Reveal
              delay={1}
              className="rounded-2xl h-72 lg:h-auto lg:min-h-[520px] overflow-hidden border"
              style={{ borderColor: r(0.15), backgroundColor: r(0.06) }}
            >
              <iframe
                title="BLOND Bakery on Google Maps"
                src="https://maps.google.com/maps?q=BLOND+Bakery&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: "100%" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </Reveal>

            {/* Details card */}
            <Reveal delay={2} className="relative rounded-2xl p-7 md:p-11" style={{ ...BLOCK_CARD, color: BG }}>
              <Bow className="-top-6 right-8" />
              <h3 className="font-display text-2xl md:text-3xl mb-4">Opening hours</h3>
              <div className="mb-9">
                {[
                  { day: "Wednesday – Friday", hours: "7:30 am – 4:00 pm" },
                  { day: "Saturday – Sunday", hours: "7:00 am – 5:00 pm" },
                  { day: "Monday – Tuesday", hours: "Closed" },
                ].map(({ day, hours }) => (
                  <div
                    key={day}
                    className="flex flex-wrap justify-between gap-x-4 gap-y-1 py-4 border-b font-sans"
                    style={{ borderColor: "rgba(255,249,241,0.25)" }}
                  >
                    <span>{day}</span>
                    <span
                      className="whitespace-nowrap"
                      style={{ opacity: hours === "Closed" ? 0.6 : 1, fontStyle: hours === "Closed" ? "italic" : "normal" }}
                    >
                      {hours}
                    </span>
                  </div>
                ))}
              </div>

              <h3 className="font-display text-2xl md:text-3xl mb-4">Location</h3>
              <p className="font-sans font-light leading-relaxed mb-2" style={{ color: BG }}>
                Imam Bonjol no. 27, Bandung.
              </p>
              {specialHoursNotice() && (
                <p className="font-sans font-medium leading-relaxed mb-2" style={{ color: CHRISTMAS_ON ? GOLD_LIGHT : BG }}>
                  {specialHoursNotice()}
                </p>
              )}
              <p className="font-sans font-light leading-relaxed mb-8" style={{ color: "rgba(255,249,241,0.85)" }}>
                Check our Instagram for any temporary closures or special pop-up hours before you visit.
              </p>
              <a
                href="https://maps.app.goo.gl/tWgSh2jF9pGRYdAt5"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex rounded items-center gap-2 border px-6 py-3 text-sm tracking-[0.12em] uppercase transition-all duration-300 font-sans border-[#FFF9F1] text-[#FFF9F1] hover:bg-[#FFF9F1] hover:text-[#9E8465]"
              >
                <MapPin size={14} />
                Get Directions
                <ExternalLink size={12} style={{ opacity: 0.6 }} />
              </a>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section id="faq" className={`${SECTION} relative overflow-hidden`} style={{ backgroundColor: DEEP }}>

      {/* Croissant background */}
      <img
        src={croissantIcon}
        alt=""
        aria-hidden="true"
        className="absolute pointer-events-none select-none"
        style={{
          width: "550px",
          left: "-120px",
          bottom: "80px",
          opacity: 0.06,
          transform: "rotate(12deg)",
        }}
      />

        <div className={`relative ${CONTAINER}`}>
          <Reveal as="h2" className={`${H2} mb-12`} style={{ color: BRAND }}>FAQ</Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-start">
            {FAQS.map((faq, i) => (
              <Reveal
                key={i}
                delay={i % 2}
                className="rounded-2xl border transition-colors duration-300"
                style={{
                  borderColor: openFaq === i ? r(0.3) : r(0.14),
                  backgroundColor: openFaq === i ? "rgba(255,255,255,0.8)" : "rgba(255,255,255,0.55)",
                }}
              >
                <button
                  className="w-full flex items-center justify-between gap-5 px-6 py-5 text-left"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  aria-expanded={openFaq === i}
                >
                  <span className="font-display text-xl leading-snug" style={{ color: BRAND }}>
                    {faq.q}
                  </span>
                  <span
                    className="flex-shrink-0 w-8 h-8 rounded-full border flex items-center justify-center"
                    style={{ borderColor: r(0.3), color: BRAND }}
                  >
                    {openFaq === i ? <Minus size={14} /> : <Plus size={14} />}
                  </span>
                </button>

                {/* The row grows to fit the answer, so long answers are never cut off */}
                <div className="px-6">
                  <div
                    className="grid transition-all duration-300"
                    style={{ gridTemplateRows: openFaq === i ? "1fr" : "0fr" }}
                  >
                    <div className="overflow-hidden">
                      <div className={openFaq === i ? "pb-6" : ""}>
                        <p className="leading-relaxed text-justify font-sans font-light" style={{ color: r(0.88) }}>
                          {faq.a}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal as="p" className="mt-12 text-center font-sans font-light leading-relaxed" style={{ color: r(0.8) }}>
            Can’t find your answer? Email us at
            <br />
            <a
              href="mailto:blondbakeri@gmail.com"
              className="underline underline-offset-4 transition-opacity hover:opacity-60"
              style={{ color: BRAND }}
            >
              blondbakeri@gmail.com
            </a>
          </Reveal>
        </div>
      </section>

      {/* Inquiries */}
      <section
        id="inquiries"
        className={SECTION}
        style={{ backgroundColor: BG }}
      >
        <div className={`${CONTAINER} text-center`}>

          <Reveal
            className="mb-6 text-xs font-bold uppercase tracking-[0.3em] font-sans"
            style={{ color: r(0.45) }}
          >
            Inquiries
          </Reveal>

          <Reveal
            as="h2"
            delay={1}
            className={H2}
            style={{ color: BRAND }}
          >
            We'd love to<br className="hidden sm:block" /> hear from you.
          </Reveal>

          <Reveal
            as="p"
            delay={2}
            className="mx-auto mt-8 max-w-2xl text-base leading-relaxed sm:text-lg"
            style={{ color: r(0.7) }}
          >
            Thank you for your interest in Blond. 
            Whether you're looking for bulk orders, placing an order for an event, or  
            interested in collaborating, feel free to reach out.
          </Reveal>

          <Reveal
            as="a"
            delay={3}
            href="mailto:blondbakeri@gmail.com"
            className="mt-10 inline-block text-lg underline underline-offset-8 transition-opacity hover:opacity-60 sm:text-xl"
            style={{ color: BRAND }}
          >
            blondbakeri@gmail.com
          </Reveal>

        </div>
      </section>

      {/* ── Footer ── */}
        <footer style={BLOCK_FULL}>
          <div className={`${CONTAINER} py-14 md:py-16 text-center`}>

            {/* Logo */}
            <ImageWithFallback
              src={blondLogo}
              alt="BLOND"
              className="h-20 md:h-24 w-auto object-contain mx-auto mb-8"
              style={{ filter: "brightness(0) invert(1)" }}
            />

            {/* Quick links */}
            <div className="flex flex-wrap justify-center gap-x-8 gap-y-3 mb-10">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => scrollTo(link.id)}
                  className="text-sm uppercase tracking-[0.18em] font-sans transition-opacity hover:opacity-60"
                  style={{ color: "rgba(255,249,241,0.85)", cursor: "pointer", font: "inherit", letterSpacing: "0.18em" }}
                >
                  {link.label}
                </button>
              ))}
            </div>

            {/* Info */}
            <div
              className="grid grid-cols-1 md:grid-cols-3 gap-10 py-10 border-y"
              style={{ borderColor: "rgba(255,249,241,0.18)" }}
            >

              {/* Opening Hours */}
              <div className="flex flex-col items-center">
                <div
                  className="text-xs uppercase tracking-[0.2em] mb-4 font-sans"
                  style={{ color: "rgba(255,249,241,0.55)" }}
                >
                  Opening Hours
                </div>
                <div className="text-[15px] font-sans leading-relaxed" style={{ color: "rgba(255,249,241,0.9)" }}>
                  <div>Wed – Fri · 7:30 am – 4:00 pm</div>
                  <div>Sat – Sun · 7:00 am – 5:00 pm</div>
                </div>
              </div>

              {/* Address */}
              <div className="flex flex-col items-center">
                <div
                  className="text-xs uppercase tracking-[0.2em] mb-4 font-sans"
                  style={{ color: "rgba(255,249,241,0.55)" }}
                >
                  Address
                </div>
                <a
                  href="https://maps.google.com/?q=Imam+Bonjol+no.+27,+Bandung,+Indonesia"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2 text-left transition-opacity hover:opacity-60"
                >
                  <MapPin size={16} className="mt-1 shrink-0" style={{ color: BG }} />
                  <span className="text-[15px] font-sans leading-relaxed" style={{ color: "rgba(255,249,241,0.9)" }}>
                    Imam Bonjol no. 27
                    <br />
                    Bandung, Indonesia
                  </span>
                </a>
              </div>

              {/* Contact Us */}
              <div className="flex flex-col items-center">
                <div
                  className="text-xs uppercase tracking-[0.2em] mb-4 font-sans"
                  style={{ color: "rgba(255,249,241,0.55)" }}
                >
                  Contact Us
                </div>
                <div className="flex flex-col gap-2">
                  <a
                    href="tel:+6281802227775"
                    className="flex items-center justify-center gap-2 transition-opacity hover:opacity-60"
                    style={{ color: "rgba(255,249,241,0.9)" }}
                  >
                    <Phone size={15} className="shrink-0" />
                    <span className="text-[15px] font-sans">+62 818 0222 7775</span>
                  </a>
                  <a
                    href="mailto:blondbakeri@gmail.com"
                    className="flex items-center justify-center gap-2 transition-opacity hover:opacity-60"
                    style={{ color: "rgba(255,249,241,0.9)" }}
                  >
                    <Mail size={15} className="shrink-0" />
                    <span className="text-[15px] font-sans">blondbakeri@gmail.com</span>
                  </a>
                </div>
              </div>

            </div>

            {/* Socials + copyright */}
            <div className="flex flex-col items-center gap-4 mt-8">
              <a
                href="https://instagram.com/blondthebakery"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-opacity hover:opacity-60"
                style={{ color: BG }}
              >
                <Instagram size={17} />
                <span className="text-[15px] font-sans" style={{ color: "rgba(255,249,241,0.9)" }}>
                  @blondthebakery
                </span>
              </a>
              <p className="text-sm font-sans" style={{ color: "rgba(255,249,241,0.45)" }}>
                © {new Date().getFullYear()} Blond the Bakery. All rights reserved.
              </p>
            </div>

          </div>
        </footer>

      {/* ── Large photo view for the menu items ── */}
      {zoomId && MENU_ITEMS.some((m) => m.productId === zoomId) && (
        <PhotoLightbox
          item={MENU_ITEMS.find((m) => m.productId === zoomId)!}
          price={PRODUCTS.find((p) => p.id === zoomId)?.price ?? 0}
          quantity={cartItems.find((cartItem) => cartItem.productId === zoomId)?.quantity ?? 0}
          onClose={() => setZoomId(null)}
          onAdd={onAddItem}
          onIncrease={onIncreaseQuantity}
          onDecrease={onDecreaseQuantity}
        />
      )}

      {/* ── Shopping Bag Notification ── */}
      {cartItems.length > 0 && (
        <button
          onClick={() => {
            navigate("/cart");
          }}
          className="fixed bottom-6 right-6 z-50
                      flex items-center gap-3
                      px-5 py-3
                      shadow-lg
                      rounded-full
                      transition-all duration-300
                      hover:opacity-90
                      active:scale-95"
          style={{
            backgroundColor: BRAND,
            color: BG,
          }}
        >
          <ShoppingBag size={18} />

          <span className="text-xs sm:text-sm tracking-[0.12em] uppercase font-sans">
            Your Order
          </span>

          <span
            className="flex items-center justify-center
                      min-w-6 h-6 px-1
                      rounded-full text-xs font-sans"
            style={{
              backgroundColor: BG,
              color: BRAND,
            }}
          >
            {cartItems.reduce((total, item) => total + item.quantity, 0)}
          </span>
        </button>
      )}
    </div>
  );
}
