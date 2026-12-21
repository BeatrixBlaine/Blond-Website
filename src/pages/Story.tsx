import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import PageHeader from "@/app/components/PageHeader";
import { STORY_PARTS } from "@/data/story";
import { BRAND, BG, CONTAINER, EYEBROW, r } from "@/lib/theme";
import { Reveal, RevealPhoto } from "@/app/components/Reveal";
import { NightSection } from "@/app/components/Christmas";
import { CHRISTMAS_ON, NIGHT_TEXT, BLOCK_FULL } from "@/lib/christmas";
import storefront from "@/imports/storefront10.jpeg";
import storyPhoto2 from "@/imports/storelogo.jpeg";
import storyPhoto3 from "@/imports/storeFrontDesk.jpeg";

// One photo per chapter of the story
const PHOTOS = [
  { src: storefront, alt: "The front door of Blond bakery" },
  { src: storyPhoto2, alt: "Pastries on the shelves at Blond" },
  { src: storyPhoto3, alt: "Blond bakery through the window" },
];

export default function Story() {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
    const previousTitle = document.title;
    document.title = "Our Story | Blond the Bakery";
    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <div style={{ backgroundColor: BG, color: BRAND, minHeight: "100vh" }}>
      <PageHeader label="Our story" night />

      {/* Title and the opening line of the story */}
      <NightSection className={`pt-32 md:pt-40 ${CHRISTMAS_ON ? "pb-14 md:pb-16" : "pb-6"}`}>
        <div className={CONTAINER}>
          <Reveal as="h1" className="font-display text-6xl md:text-8xl leading-none" style={{ color: CHRISTMAS_ON ? NIGHT_TEXT : BRAND }}>
            Our Story
          </Reveal>
          <Reveal as="p" delay={1} className="mt-6 max-w-2xl font-display italic text-2xl md:text-3xl leading-snug" style={{ color: CHRISTMAS_ON ? NIGHT_TEXT : BRAND }}>
            “{STORY_PARTS[0][0]}”
          </Reveal>
        </div>
      </NightSection>

      {/* The three chapters, photo and text side by side */}
      <section className={`pb-20 md:pb-28 ${CHRISTMAS_ON ? "pt-16 md:pt-20" : "pt-10 md:pt-16"}`}>
        <div className={`${CONTAINER} space-y-20 md:space-y-28`}>
          {STORY_PARTS.map((paragraphs, i) => {
            const photo = PHOTOS[i % PHOTOS.length];
            const flip = i % 2 === 1;
            // the opening line is already shown at the top of the page
            const body = i === 0 ? paragraphs.slice(1) : paragraphs;

            return (
              <div
                key={i}
                className={`grid grid-cols-1 items-center gap-10 lg:gap-20 ${
                  flip ? "lg:grid-cols-[6fr_5fr]" : "lg:grid-cols-[5fr_6fr]"
                }`}
              >
                <RevealPhoto
                  className={`overflow-hidden rounded-2xl aspect-[4/3] lg:aspect-[4/5] ${flip ? "lg:order-2" : ""}`}
                  style={{ backgroundColor: r(0.08) }}
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    className="h-full w-full object-cover"
                    style={{ filter: "saturate(0.9) brightness(1.03)" }}
                  />
                </RevealPhoto>

                <Reveal delay={1}>
                  <p className={EYEBROW} style={{ color: r(0.65) }}>
                    Chapter {i + 1}
                  </p>
                  <div
                    className="space-y-5 text-justify font-sans text-sm font-light leading-relaxed md:text-[15px] md:leading-[1.8]"
                    style={{ color: r(0.9) }}
                  >
                    {body.map((text, j) => (
                      <p key={j}>{text}</p>
                    ))}

                    {i === STORY_PARTS.length - 1 && (
                      <p
                        className="pt-3 text-base"
                        style={{ fontFamily: '"Times New Roman", Times, serif', color: BRAND }}
                      >
                        — Addina
                      </p>
                    )}
                  </div>
                </Reveal>
              </div>
            );
          })}
        </div>
      </section>

      {/* Next step */}
      <section style={BLOCK_FULL}>
        <div className={`${CONTAINER} flex flex-col gap-6 py-16 sm:flex-row sm:items-center sm:justify-between`}>
          <Reveal as="h2" className="font-display text-3xl md:text-4xl" style={{ color: BG }}>
            See what's baking.
          </Reveal>
          <Reveal
            as="button"
            delay={1}
            onClick={() => navigate("/menu")}
            className="self-start rounded border px-8 py-3 text-sm uppercase tracking-[0.15em] font-sans transition-opacity hover:opacity-80 sm:self-auto"
            style={{ borderColor: "rgba(255,249,241,0.6)", color: BG }}
          >
            See the menu
          </Reveal>
        </div>
      </section>
    </div>
  );
}
