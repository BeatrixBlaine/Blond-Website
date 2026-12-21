import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import PageHeader from "@/app/components/PageHeader";
import { PRODUCTS } from "@/data/products";
import { MENU_GROUPS, MENU_ITEMS, MenuItem } from "@/data/menu";
import { BRAND, BG, CONTAINER, EYEBROW, r } from "@/lib/theme";
import { Reveal } from "@/app/components/Reveal";
import { NightSection, Bow } from "@/app/components/Christmas";
import { CHRISTMAS_ON, NIGHT_TEXT, GOLD_LIGHT, BLOCK_CARD } from "@/lib/christmas";

function priceOf(productId: string) {
  const price = PRODUCTS.find((p) => p.id === productId)?.price ?? 0;
  return (price / 1000).toFixed(0) + "k";
}

// One line of the printed menu: name ........ price, with the description underneath
function MenuLine({ item }: { item: MenuItem }) {
  return (
    <div className="py-3">
      <div className="flex items-baseline gap-3 font-sans text-base font-medium md:text-[17px]" style={{ color: BRAND }}>
        <span>{item.name}</span>
        <span className="flex-1 -translate-y-1 border-b border-dotted" style={{ borderColor: r(0.5) }} />
        <span className="whitespace-nowrap" style={{ fontFamily: '"Times New Roman", Times, serif' }}>
          {priceOf(item.productId)}
        </span>
      </div>
      {item.desc && (
        <p className="mt-0.5 max-w-md font-sans text-sm font-light leading-snug" style={{ color: r(0.78) }}>
          {item.desc}
        </p>
      )}
    </div>
  );
}

function MenuGroup({ groupKey, title }: { groupKey: string; title: string }) {
  const items = MENU_ITEMS.filter((item) => item.group === groupKey);

  return (
    <div className="mb-12 last:mb-0">
      <div className="mb-3 flex items-center gap-4">
        <span className="text-xs uppercase tracking-[0.25em] font-sans" style={{ color: r(0.7) }}>
          {title}
        </span>
        <span className="flex-1 border-t" style={{ borderColor: r(0.15) }} />
        <span className="text-xs font-sans" style={{ color: r(0.55) }}>
          {items.length}
        </span>
      </div>
      {items.map((item) => (
        <MenuLine key={item.productId} item={item} />
      ))}
    </div>
  );
}

export default function Menu() {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
    const previousTitle = document.title;
    document.title = "Our Menu | Blond the Bakery";
    return () => {
      document.title = previousTitle;
    };
  }, []);

  const [sweet, ...rest] = MENU_GROUPS;

  return (
    <div style={{ backgroundColor: BG, color: BRAND, minHeight: "100vh" }}>
      <PageHeader label="Our menu" night />

      <NightSection className={`pt-32 md:pt-40 ${CHRISTMAS_ON ? "pb-14 md:pb-16" : ""}`}>
        <div className={CONTAINER}>
          <Reveal as="p" className={`${EYEBROW} !font-sans`} style={{ color: CHRISTMAS_ON ? GOLD_LIGHT : r(0.65) }}>
            This month
          </Reveal>
          <Reveal as="h1" delay={1} className="font-display text-6xl md:text-8xl leading-none" style={{ color: CHRISTMAS_ON ? NIGHT_TEXT : BRAND }}>
            Our Menu
          </Reveal>
          <Reveal as="p" delay={2} className="mt-6 max-w-xl font-sans font-light leading-relaxed" style={{ color: CHRISTMAS_ON ? NIGHT_TEXT : r(0.85) }}>
            Baked in small batches. Please order at least 1 day in advance.
          </Reveal>
        </div>
      </NightSection>

      <section className="pb-24 md:pb-32">
        <div className={CONTAINER}>
          <div className="mt-14 grid grid-cols-1 gap-x-20 gap-y-12 lg:grid-cols-2">
            <Reveal delay={3}>
              <MenuGroup groupKey={sweet.key} title={sweet.title} />
            </Reveal>

            <Reveal delay={4}>
              {rest.map((group) => (
                <MenuGroup key={group.key} groupKey={group.key} title={group.title} />
              ))}

              <div className="relative mt-12 rounded-2xl p-8" style={{ ...BLOCK_CARD, color: BG }}>
                <Bow className="-top-6 right-6" />
                
                <h2 className="mb-6 font-display text-2xl leading-snug">Save your favourites and pick them up fresh.</h2>
                <button
                  onClick={() => navigate("/cart")}
                  className="rounded border px-8 py-3 text-sm uppercase tracking-[0.15em] font-sans transition-opacity hover:opacity-80"
                  style={{ borderColor: "rgba(255,249,241,0.6)", color: BG }}
                >
                  Place a pre-order
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
