import { useEffect, useRef } from "react";
import { Plus, Minus, X } from "lucide-react";
import type { MenuItem } from "@/data/menu";
import { PHOTOS, LARGE_PHOTOS } from "@/data/menuPhotos";
import { BRAND, BG, r } from "@/lib/theme";

interface PhotoLightboxProps {
  item: MenuItem;
  price: number;
  quantity: number;
  onClose: () => void;
  onAdd: (productId: string) => void;
  onIncrease: (productId: string) => void;
  onDecrease: (productId: string) => void;
}

// large view of one pastry: big photo, full description, price and the Add button
export default function PhotoLightbox({ item, price, quantity, onClose, onAdd, onIncrease, onDecrease }: PhotoLightboxProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const actionRef = useRef<HTMLDivElement>(null);
  const firstRender = useRef(true);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCloseRef.current();
    };
    document.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden"; // the page behind does not scroll
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  // Add button and quantity buttons swap places, so keep keyboard focus inside the dialog
  const inBag = quantity > 0;
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    actionRef.current?.querySelector("button")?.focus();
  }, [inBag]);

  const photo = LARGE_PHOTOS[item.productId] ?? PHOTOS[item.productId];

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[rgba(40,28,16,0.72)] p-4 sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={item.name}
        className="relative grid max-h-[92dvh] w-full max-w-[880px] overflow-auto rounded-3xl md:grid-cols-[1.1fr_1fr]"
        style={{ backgroundColor: BG }}
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full transition-opacity hover:opacity-80"
          style={{ backgroundColor: "rgba(255,249,241,0.92)", color: BRAND }}
        >
          <X size={18} />
        </button>

        {photo && (
          <img src={photo} alt={item.name} className="aspect-square w-full object-cover md:aspect-auto md:h-full md:min-h-[460px]" />
        )}

        <div className="flex flex-col justify-center gap-3 p-6 md:p-10">
          <h3 className="font-display text-3xl leading-tight md:text-4xl" style={{ color: BRAND }}>
            {item.name}
          </h3>
          {item.desc && (
            <p className="text-lg leading-relaxed" style={{ color: r(0.85) }}>
              {item.desc}
            </p>
          )}
          <p className="text-lg font-medium" style={{ color: BRAND }}>
            {(price / 1000).toFixed(0)}k
          </p>

          <div className="mt-2" ref={actionRef}>
            {quantity > 0 ? (
              <div className="inline-flex items-center rounded-full border border-[#9E8465] text-[#9E8465]">
                <button
                  onClick={() => onDecrease(item.productId)}
                  className="flex h-10 w-11 items-center justify-center rounded-l-full transition-colors duration-300 hover:bg-[#9E8465] hover:text-[#FFF9F1]"
                  aria-label={`Remove one ${item.name}`}
                >
                  <Minus size={14} />
                </button>
                <span className="min-w-8 text-center font-sans text-sm">{quantity}</span>
                <button
                  onClick={() => onIncrease(item.productId)}
                  className="flex h-10 w-11 items-center justify-center rounded-r-full transition-colors duration-300 hover:bg-[#9E8465] hover:text-[#FFF9F1]"
                  aria-label={`Add one more ${item.name}`}
                >
                  <Plus size={14} />
                </button>
              </div>
            ) : (
              <button
                onClick={() => onAdd(item.productId)}
                className="rounded-full px-8 py-2.5 font-sans text-xs uppercase tracking-[0.15em] transition-opacity hover:opacity-85"
                style={{ backgroundColor: BRAND, color: BG }}
              >
                Add to bag
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
