import { isOpenOn, hoursKind, specialHoursNotice } from "@/lib/schedule";
import { Fragment, useState, useEffect, useRef } from "react";
import { Plus, Minus, Trash2, ExternalLink, ShoppingBag, Check } from "lucide-react";
import { Product, PRODUCTS } from "@/data/products";
import { MENU_GROUPS, MENU_ITEMS, MenuItem } from "@/data/menu";
import { BRAND, BG, DEEP, CONTAINER, r } from "@/lib/theme";
import PageHeader from "@/app/components/PageHeader";
import { PHOTOS } from "@/data/menuPhotos";
import PhotoLightbox from "@/app/components/PhotoLightbox";
import { Reveal } from "@/app/components/Reveal";

const PACKAGING_PRICE = 10000; // paper bag or box, same price

interface MenuRowProps {
  item: MenuItem;
  price: number;
  quantity: number;
  added: boolean;
  onAdd: (productId: string) => void;
  onIncrease: (productId: string) => void;
  onDecrease: (productId: string) => void;
  onZoom: (productId: string) => void;
}

// one menu item as a row: photo, name, description, price and the Add button
function MenuRow({ item, price, quantity, added, onAdd, onIncrease, onDecrease, onZoom }: MenuRowProps) {
  const photo = PHOTOS[item.productId];

  return (
    <Reveal
      className="grid grid-cols-[84px_1fr_auto] items-center gap-x-4 gap-y-2 border-b py-4 sm:grid-cols-[84px_1fr_auto_auto]"
      style={{ borderColor: r(0.16) }}
    >
      {/* Photo: tap or click opens the large view; on a mouse, hovering shows a preview */}
      <div className="group relative col-start-1 row-span-2 row-start-1 self-start sm:row-span-1 sm:self-center">
        <button
          type="button"
          onClick={() => onZoom(item.productId)}
          aria-label={`View a larger photo of ${item.name}`}
          className="block h-[84px] w-[84px] cursor-zoom-in overflow-hidden rounded-xl transition-transform duration-300 group-hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E8465]"
          style={{ backgroundColor: r(0.08) }}
        >
          {photo && <img src={photo} alt="" loading="lazy" className="h-full w-full object-cover" />}
        </button>
        {photo && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-full top-1/2 z-30 ml-4 hidden w-64 -translate-y-1/2 rounded-2xl bg-white p-2 shadow-[0_24px_50px_-12px_rgba(60,40,20,0.45)] group-hover:block"
          >
            <img src={photo} alt="" className="aspect-square w-full rounded-xl object-cover" />
            <span className="block px-1.5 pb-1 pt-2 !font-sans text-sm font-medium" style={{ color: BRAND }}>
              {item.name}
            </span>
          </div>
        )}
      </div>

      <div className="col-start-2 row-start-1 min-w-0">
        <p className="!font-sans text-base font-medium leading-snug" style={{ color: BRAND }}>
          {item.name}
        </p>
        {item.desc && (
          <p className="mt-0.5 line-clamp-2 font-sans text-[13px] font-light leading-snug" style={{ color: r(0.78) }}>
            {item.desc}
          </p>
        )}
      </div>

      <span
        className="col-start-3 row-start-1 self-start whitespace-nowrap text-base font-medium sm:self-center"
        style={{ color: BRAND, fontFamily: '"Times New Roman", Times, serif' }}
      >
        {(price / 1000).toFixed(0)}k
      </span>

      <div className="col-span-2 col-start-2 row-start-2 justify-self-start sm:col-span-1 sm:col-start-4 sm:row-start-1 sm:justify-self-end">
        {quantity > 0 ? (
          <div className="flex items-center rounded-full border border-[#9E8465] text-[#9E8465]">
            <button
              onClick={() => onDecrease(item.productId)}
              className="flex h-8 w-9 items-center justify-center rounded-l-full transition-colors duration-300 hover:bg-[#9E8465] hover:text-[#FFF9F1]"
              aria-label={`Remove one ${item.name}`}
            >
              <Minus size={14} />
            </button>
            <span className="min-w-6 text-center font-sans text-sm">{quantity}</span>
            <button
              onClick={() => onIncrease(item.productId)}
              className="flex h-8 w-9 items-center justify-center rounded-r-full transition-colors duration-300 hover:bg-[#9E8465] hover:text-[#FFF9F1]"
              aria-label={`Add one more ${item.name}`}
            >
              <Plus size={14} />
            </button>
          </div>
        ) : (
          <button
            onClick={() => onAdd(item.productId)}
            className={`rounded-full border px-6 py-1.5 font-sans text-xs uppercase tracking-[0.15em] transition-all duration-300 ${
              added
                ? "border-[#9E8465] bg-[#9E8465] text-[#FFF9F1]"
                : "border-[#9E8465] text-[#9E8465] hover:bg-[#9E8465] hover:text-[#FFF9F1]"
            }`}
          >
            {added ? "✓" : "Add"}
          </button>
        )}
      </div>
    </Reveal>
  );
}

// numbered heading for each of the three steps
function StepHead({ n, title }: { n: string; title: string }) {
  return (
    <Reveal className="mb-6 flex items-baseline gap-4">
      <span className="font-display text-4xl md:text-5xl" style={{ color: r(0.4) }}>
        {n}
      </span>
      <h2 className="font-display text-3xl leading-tight md:text-5xl" style={{ color: BRAND }}>
        {title}
      </h2>
    </Reveal>
  );
}

export interface CartItem {
  productId: string;
  quantity: number;
}

interface CartProps {
  items: CartItem[];
  onAddItem: (productId: string) => void;
  onRemoveItem: (productId: string) => void;
  onIncreaseQuantity: (productId: string) => void;
  onDecreaseQuantity: (productId: string) => void;
}

export default function Cart({
  items,
  onAddItem,
  onRemoveItem,
  onIncreaseQuantity,
  onDecreaseQuantity,
}: CartProps) {
  // Get product details for each cart item
  const cartItems = items
    .map((item) => {
      const product = PRODUCTS.find((p: Product) => p.id === item.productId);
      return product ? { ...product, cartQuantity: item.quantity } : null;
    })
    .filter((item): item is Product & { cartQuantity: number } => item !== null);

  // Packaging: a box for bigger orders (rule depends on what is in the cart), otherwise a paper bag
  const croissantCount = cartItems
    .filter((item) => item.category === "croissants")
    .reduce((sum, item) => sum + item.cartQuantity, 0);
  const cookieCount = cartItems
    .filter((item) => item.category === "cookies")
    .reduce((sum, item) => sum + item.cartQuantity, 0);
  let usesBox = false;
  if (croissantCount > 0 && cookieCount === 0) {
    // only croissants
    usesBox = croissantCount > 3;
  } else if (cookieCount > 0 && croissantCount === 0) {
    // only cookies
    usesBox = cookieCount > 8;
  } else if (croissantCount > 0 && cookieCount > 0) {
    // both
    usesBox = croissantCount + cookieCount >= 5;
  }
  const packagingName = usesBox ? "Box" : "Paper Bag";

  // Calculate total
  // Calculate prices
  const subtotal =
  cartItems.reduce(
    (sum, item) => sum + item.price * item.cartQuantity,
    0
  ) + (cartItems.length > 0 ? PACKAGING_PRICE : 0);

  const tax = subtotal * 0.10;

  const total = subtotal + tax;
  
  // Calculate total quantity across all items
  const totalQuantity = cartItems.reduce((sum, item) => sum + item.cartQuantity, 0);
  
  // Form state
  const [customerName, setCustomerName] = useState("");
  const [orderDate, setOrderDate] = useState("");
  const [pickupTime, setPickupTime] = useState("");

  // Notification state
  const [showNotification, setShowNotification] = useState(true);
  const [isFadingOut, setIsFadingOut] = useState(false);

  // Adding Order state
  const [addedProductId, setAddedProductId] = useState<string | null>(null);
  const [zoomId, setZoomId] = useState<string | null>(null); // pastry shown in the large photo view

  const orderSectionRef = useRef<HTMLElement>(null); // step 2, where the floating bag button scrolls to
  const notificationTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isScrollingToOrderRef = useRef(false);

  // Get minimum date (tomorrow)
  const getMinDate = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);

    const year = tomorrow.getFullYear();
    const month = String(tomorrow.getMonth() + 1).padStart(2, "0");
    const day = String(tomorrow.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  };

  // Normally closed on Mondays and Tuesdays; one-off changes live in lib/schedule.ts
  const isBakeryOpen = () => {
  if (!orderDate) return true;
  return isOpenOn(orderDate);
};

  // Pickup Hour
  const getAvailablePickupTimes = () => {
  if (!orderDate) return [];

  const kind = hoursKind(orderDate);

  const times: string[] = [];

  // Wednesday - Friday (also the special opening days)
  if (kind === "weekday") {
    for (let hour = 7; hour <= 15; hour++) {
      if (hour === 7) {
        times.push("07:30");
      } else {
        times.push(`${String(hour).padStart(2, "0")}:00`);
      }
    }
  }

  // Saturday - Sunday
  if (kind === "weekend") {
    for (let hour = 7; hour <= 15; hour++) {
      times.push(`${String(hour).padStart(2, "0")}:00`);
    }
  }

  return times;
};

  // Scroll event listener for notification
  const hideNotification = () => {
  if (isFadingOut) return;

  setIsFadingOut(true);

  setTimeout(() => {
    setShowNotification(false);
    setIsFadingOut(false);
  }, 300);
};

  useEffect(() => {
    const handleScroll = () => {
      if (isScrollingToOrderRef.current) return;

      if (!orderSectionRef.current || totalQuantity === 0) return;

      const rect = orderSectionRef.current.getBoundingClientRect();

      const isOrderSectionVisible = rect.top < window.innerHeight;

      if (isOrderSectionVisible) {
        hideNotification();
      } else {
        setShowNotification(true);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [totalQuantity]);

  // Show notification when items are added
  useEffect(() => {
    if (totalQuantity > 0) {
      setShowNotification(true);
      
      // Clear existing timeout
      if (notificationTimeoutRef.current) {
        clearTimeout(notificationTimeoutRef.current);
      }
    }
  }, [totalQuantity]);

  const formatPrice = (price: number) => {
    return (price / 1000).toFixed(0) + "k";
  };

  const formatPriceForMessage = (price: number) => {
    return "Rp " + price.toLocaleString("id-ID");
  };

  const formatTotal = (total: number) => {
    const thousands = total / 1000;

    if (thousands >= 1000) {
      return (thousands / 1000).toFixed(1) + "M";
    }

    return `${Number(thousands.toFixed(1))}k`;
  };

  // Generate WhatsApp message with order details
  const generateWhatsAppMessage = () => {
    let message = "Hello BLOND! I'd like to place a pre-order:\n\n";
    
    if (customerName) {
      message += `Name: ${customerName}\n`;
    }
    if (orderDate) {
      message += `Pickup Date: ${orderDate}\n`;
    }

    if (pickupTime) {
        message += `Pickup Time: ${pickupTime}\n`;
    }
    
    if (customerName || orderDate) {
      message += "\nItems:\n";
    }
    
    cartItems.forEach((item) => {
      const subtotal = item.price * item.cartQuantity;
      message += `• (${item.cartQuantity}) ${item.name} — ${formatPriceForMessage(subtotal)}\n`;
    });

    message += `• (1) ${packagingName} — ${formatPriceForMessage(PACKAGING_PRICE)}\n`;
    
    message += `\nSubtotal: ${formatPriceForMessage(subtotal)}`;
    message += `\nTax (10%): ${formatPriceForMessage(tax)}`;
    message += `\nTotal: ${formatPriceForMessage(total)}\n\nThank you!`;
    return message;
  };

  const getWhatsAppLink = () => {
    return `https://wa.me/${import.meta.env.VITE_PHONE}?text=${encodeURIComponent(generateWhatsAppMessage())}`;
  };

  const handleOrder = () => {
  if (!customerName.trim()) {
    alert("Please enter your name.");
    return;
  }

  if (!orderDate) {
    alert("Please select a pickup date.");
    return;
  }

  if (orderDate < getMinDate()) {
    alert("Please select a pickup date starting from tomorrow.");
    return;
  }

  if (!isBakeryOpen()) {
    alert(
      "We're closed on that day. Please select another pickup date."
    );
    return;
  }

  if (!pickupTime) {
    alert("Please select a pickup time.");
    return;
  }


  window.open(getWhatsAppLink(), "_blank");
};

    // Add item animation
    const handleAddItem = (productId: string) => {
    onAddItem(productId);

    // Show "Added" animation for this product
    setAddedProductId(productId);

    // Return to normal after 800ms
    setTimeout(() => {
        setAddedProductId(null);
    }, 800);
    };

  // Pickup details form (name, date and hour)
  const pickupForm = (
      <div className="rounded-2xl border p-6 md:p-8" style={{ borderColor: r(0.14), backgroundColor: "rgba(255,255,255,0.55)" }}>
        <h3 className="font-display text-2xl mb-5" style={{ color: BRAND }}>Pickup details</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
          {/* Name Field */}
          <div className="sm:col-span-2 xl:col-span-1">
            <label className="block text-sm font-sans font-medium mb-2" style={{ color: BRAND }}>
              Your Name
            </label>
            <input
              type="text"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="Enter your name"
              className="block w-full min-w-0 h-12 px-4 border rounded-lg font-sans text-sm focus:outline-none transition-colors"
              style={{
                borderColor: r(0.2),
                backgroundColor: BG,
                color: BRAND,
              }}
              onFocus={(e) => (e.currentTarget.style.borderColor = BRAND)}
              onBlur={(e) => (e.currentTarget.style.borderColor = r(0.2))}
            />
          </div>

          {/* Date Field */}
          <div className="min-w-0">
            <label className="block text-sm font-sans font-medium mb-2" style={{ color: BRAND }}>
              Pickup Date
            </label>
            <input
              type="date"
              value={orderDate}
              onChange={(e) => {
                  setOrderDate(e.target.value);

                  // Reset pickup time when date changes
                  setPickupTime("");
                  }}
              min={getMinDate()}
              // iOS/iPadOS Safari gives date inputs their own intrinsic width and height,
              // which makes the box look oversized next to the other fields. Reset it.
              className="block w-full min-w-0 max-w-full h-12 px-4 border rounded-lg font-sans text-sm text-left focus:outline-none transition-colors appearance-none [&::-webkit-date-and-time-value]:text-left [&::-webkit-date-and-time-value]:min-h-0"
              style={{
                borderColor: r(0.2),
                backgroundColor: BG,
                color: BRAND,
                WebkitAppearance: "none",
              }}
              onFocus={(e) => (e.currentTarget.style.borderColor = BRAND)}
              onBlur={(e) => (e.currentTarget.style.borderColor = r(0.2))}
            />

            {orderDate && !isBakeryOpen() && (
                  <p
                  className="text-sm mt-2 font-sans"
                  style={{ color: "#b45309" }}
                  >
                  We're closed on this day. Please choose another date.
                  </p>
              )}
            {specialHoursNotice() && (
              <p className="mt-2 font-sans text-xs leading-relaxed" style={{ color: r(0.7) }}>
                {specialHoursNotice()}
              </p>
            )}
          </div>
          
          {/* Pickup Time Field */}
          <div className="min-w-0 sm:col-span-2 xl:col-span-1">
          <label
              className="block text-sm font-sans font-medium mb-2"
              style={{ color: BRAND }}
          >
              Pickup Hour
          </label>

          <select
              value={pickupTime}
              onChange={(e) => setPickupTime(e.target.value)}
              disabled={!orderDate || !isBakeryOpen()}
              className="block w-full min-w-0 h-12 px-4 border rounded-lg font-sans text-sm focus:outline-none transition-colors"
              style={{
              borderColor: r(0.2),
              backgroundColor: BG,
              color: BRAND,
              opacity: orderDate ? 1 : 0.5,
              }}
          >
              <option value="">
              {!orderDate
                  ? "Select date first"
                  : !isBakeryOpen()
                  ? "We're closed on this day"
                  : "Select pickup time"}
              </option>

              {getAvailablePickupTimes().map((time) => (
              <option key={time} value={time}>
                  {time}
              </option>
              ))}
          </select>
          </div>

        </div>
      </div>
  );

  // The three steps at the top of the page: done once there is something in the bag,
  // once the pickup details are filled in, and the last one is the review itself
  const goTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  const pickupDone = customerName.trim() !== "" && orderDate !== "" && pickupTime !== "" && isBakeryOpen();
  const steps = [
    { id: "step-choose", label: "Choose", done: cartItems.length > 0 },
    { id: "step-pickup", label: "Pickup", done: pickupDone },
    { id: "your-order", label: "Review", done: false },
  ];
  const activeStep = steps.findIndex((step) => !step.done);

  return (
    <div style={{ backgroundColor: BG, color: BRAND, minHeight: "100vh" }}>
      <PageHeader label="Pre-order" />

      {/* Step 1: choose */}
      <section id="step-choose" className="scroll-mt-24 pb-16 pt-28 md:pb-24 md:pt-36">
        <div className={CONTAINER}>
          <Reveal as="ol" className="mb-12 flex items-center gap-3 font-sans text-xs uppercase tracking-[0.1em] sm:gap-4 sm:text-[13px]">
            {steps.map((step, idx) => (
              <Fragment key={step.id}>
                {idx > 0 && <li aria-hidden="true" className="h-px max-w-[120px] flex-1" style={{ backgroundColor: r(0.25) }} />}
                <li>
                  <button
                    onClick={() => goTo(step.id)}
                    className="flex items-center gap-2 transition-opacity hover:opacity-70"
                    style={{ opacity: step.done || idx === activeStep ? 1 : 0.55 }}
                  >
                    <span
                      className="grid h-7 w-7 place-items-center rounded-full border text-xs"
                      style={
                        step.done || idx === activeStep
                          ? { backgroundColor: BRAND, color: BG, borderColor: BRAND }
                          : { borderColor: BRAND }
                      }
                    >
                      {step.done ? <Check size={14} /> : idx + 1}
                    </span>
                    {step.label}
                  </button>
                </li>
              </Fragment>
            ))}
          </Reveal>

          <StepHead n="01" title="Choose your pastries" />

          {MENU_GROUPS.map((group) => (
            <div key={group.key}>
              <Reveal className="mb-2 mt-10 flex items-center gap-4">
                <span className="font-sans text-xs uppercase tracking-[0.25em]" style={{ color: r(0.7) }}>
                  {group.title}
                </span>
                <span className="flex-1 border-t" style={{ borderColor: r(0.15) }} />
              </Reveal>
              <div className="grid grid-cols-1 md:grid-cols-2 md:gap-x-12">
                {MENU_ITEMS.filter((item) => item.group === group.key).map((item) => (
                  <MenuRow
                    key={item.productId}
                    item={item}
                    price={PRODUCTS.find((p: Product) => p.id === item.productId)?.price ?? 0}
                    quantity={items.find((cartItem) => cartItem.productId === item.productId)?.quantity ?? 0}
                    added={addedProductId === item.productId}
                    onAdd={handleAddItem}
                    onIncrease={onIncreaseQuantity}
                    onDecrease={onDecreaseQuantity}
                    onZoom={setZoomId}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Step 2: pickup details */}
      <section ref={orderSectionRef} id="step-pickup" className="scroll-mt-24 py-16 md:py-24" style={{ backgroundColor: DEEP }}>
        <div className={CONTAINER}>
          <StepHead n="02" title="When will you pick up?" />
          <Reveal delay={1}>{pickupForm}</Reveal>
        </div>
      </section>

      {/* Step 3: review and send */}
      <div id="your-order" className="scroll-mt-24 py-16 md:py-24">
        <div className={CONTAINER}>
          <StepHead n="03" title="Review and send" />

          {cartItems.length === 0 ? (
            <Reveal
              delay={1}
              className="rounded-2xl border px-6 py-14 text-center"
              style={{ borderColor: r(0.14), backgroundColor: "rgba(255,255,255,0.55)" }}
            >
              <p className="mb-6 font-sans text-lg" style={{ color: r(0.7) }}>
                Your bag is empty
              </p>
              <button
                onClick={() => goTo("step-choose")}
                className="inline-flex items-center gap-2 rounded px-8 py-3 font-sans text-sm uppercase tracking-[0.15em] transition-opacity hover:opacity-85"
                style={{ backgroundColor: BRAND, color: BG }}
              >
                Choose pastries
              </button>
            </Reveal>
          ) : (
            <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[7fr_5fr] lg:gap-14">
              {/* Left: items */}
              <div style={{ borderTop: `1px solid ${r(0.12)}` }}>
                {cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-4 border-b py-5"
                    style={{ borderColor: r(0.12) }}
                  >
                    {PHOTOS[item.id] ? (
                      <button
                        type="button"
                        onClick={() => setZoomId(item.id)}
                        aria-label={`View a larger photo of ${item.name}`}
                        className="h-20 w-20 flex-shrink-0 cursor-zoom-in overflow-hidden rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E8465]"
                      >
                        <img src={PHOTOS[item.id]} alt="" className="h-full w-full object-cover" />
                      </button>
                    ) : (
                      <div className="h-20 w-20 flex-shrink-0 rounded-xl" style={{ backgroundColor: r(0.08) }} />
                    )}

                    <div className="min-w-0 flex-1">
                      <p className="font-sans text-base font-medium leading-snug" style={{ color: BRAND }}>
                        {item.name}
                      </p>
                      <p className="mt-1 font-sans text-sm font-light" style={{ color: r(0.72) }}>
                        {formatPrice(item.price)} per item
                      </p>

                      <div className="mt-3 flex items-center gap-4">
                        {/* Quantity Controls */}
                        <div
                          className="inline-flex items-center gap-2 rounded-full border px-2 py-1"
                          style={{ borderColor: r(0.25) }}
                        >
                          <button
                            onClick={() => onDecreaseQuantity(item.id)}
                            className="p-1 transition-opacity hover:opacity-60"
                            style={{ color: BRAND }}
                            aria-label="Decrease quantity"
                          >
                            <Minus size={14} />
                          </button>

                          <span className="w-5 text-center font-sans text-sm font-medium" style={{ color: BRAND }}>
                            {item.cartQuantity}
                          </span>

                          <button
                            onClick={() => onIncreaseQuantity(item.id)}
                            className="p-1 transition-opacity hover:opacity-60"
                            style={{ color: BRAND }}
                            aria-label="Increase quantity"
                          >
                            <Plus size={14} />
                          </button>
                        </div>

                        {/* Remove Button */}
                        <button
                          onClick={() => onRemoveItem(item.id)}
                          className="p-1 transition-opacity hover:opacity-60"
                          style={{ color: r(0.45) }}
                          aria-label="Remove item"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>

                    <p className="self-start pt-1 font-sans text-base font-medium" style={{ color: BRAND }}>
                      {formatPrice(item.price * item.cartQuantity)}
                    </p>
                  </div>
                ))}

                {/* Packaging: paper bag or box */}
                <div className="flex items-center justify-between py-5">
                  <div>
                    <p className="font-sans text-base font-medium" style={{ color: BRAND }}>
                      {packagingName}
                    </p>
                    <p className="mt-1 font-sans text-sm font-light" style={{ color: r(0.72) }}>
                      10k
                    </p>
                  </div>

                  <span className="font-sans text-sm" style={{ color: r(0.55) }}>
                    Included
                  </span>
                </div>
              </div>

              {/* Right: summary */}
              <div
                className="rounded-2xl border p-6 md:p-8 lg:sticky lg:top-24"
                style={{ borderColor: r(0.14), backgroundColor: "rgba(255,255,255,0.55)" }}
              >
                <h3 className="mb-6 font-display text-2xl" style={{ color: BRAND }}>
                  Summary
                </h3>

                <div className="space-y-3">
                  {/* Subtotal */}
                  <div className="flex items-center justify-between">
                    <span className="font-sans text-base" style={{ color: r(0.75) }}>
                      Subtotal
                    </span>
                    <span className="font-sans text-lg" style={{ color: BRAND }}>
                      {formatTotal(subtotal)}
                    </span>
                  </div>

                  {/* Tax */}
                  <div className="flex items-center justify-between">
                    <span className="font-sans text-base" style={{ color: r(0.75) }}>
                      Tax (10%)
                    </span>
                    <span className="font-sans text-lg" style={{ color: BRAND }}>
                      {formatTotal(tax)}
                    </span>
                  </div>

                  {/* Total */}
                  <div className="flex items-baseline justify-between border-t pt-4" style={{ borderColor: r(0.15) }}>
                    <span className="font-sans text-lg font-medium" style={{ color: r(0.85) }}>
                      Total
                    </span>
                    <span className="font-display text-3xl" style={{ color: BRAND }}>
                      {formatTotal(total)}
                    </span>
                  </div>
                </div>

                <p className="my-6 font-sans text-sm font-light leading-relaxed text-justify" style={{ color: r(0.78) }}>
                  <span className="font-sans" style={{ fontWeight: 600, color: BRAND }}>A little note before you order ♡ : </span>
                  <br></br> 
A 10% tax is already included in the total. We kindly ask that pre-orders be placed at least one day in advance (H-1). All orders are subject to availability, and we'll send you a little confirmation message once your order is received.
Thank you for letting us be part of your day! 🥐
                </p>

                <button
                  onClick={handleOrder}
                  className="inline-flex w-full items-center justify-center gap-2 rounded px-8 py-4 font-sans text-sm uppercase tracking-[0.15em] transition-all duration-300"
                  style={{ backgroundColor: BRAND, color: BG }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.opacity = "0.85")}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.opacity = "1")}
                >
                  Send Order via WhatsApp
                  <ExternalLink size={14} style={{ opacity: 0.7 }} />
                </button>

                
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Floating Notification */}
      {cartItems.length > 0 && showNotification && (
        <div
          className="fixed bottom-6 right-6 z-40 cursor-pointer transition-all duration-300"
          style={{
            animation: isFadingOut
                ? "fadeOut 0.3s ease-out forwards"
                : "fadeIn 0.3s ease-in",
            }}
          onClick={() => {
            isScrollingToOrderRef.current = true;

            hideNotification();

            orderSectionRef.current?.scrollIntoView({
              behavior: "smooth",
            });

            setTimeout(() => {
              isScrollingToOrderRef.current = false;
            }, 1000);
          }}
          onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.transform = "scale(1.1)")}
          onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.transform = "scale(1)")}
        >
          <div
            className="flex items-center justify-center gap-2 px-4 py-3 rounded shadow-lg"
            style={{
              backgroundColor: BRAND,
              color: BG,
              boxShadow: `0 4px 12px ${r(0.3)}`,
            }}
          >
            <ShoppingBag size={20} />
            <span className="font-sans font-medium text-sm">{totalQuantity}</span>
          </div>
          <style>{`
            @keyframes fadeIn {
              from {
                opacity: 0;
                transform: translateY(10px);
              }
              to {
                opacity: 1;
                transform: translateY(0);
              }
            }
            @keyframes fadeOut {
              from {
                opacity: 1;
                transform: translateY(0);
              }
              to {
                opacity: 0;
                transform: translateY(10px);
              }
            }
          `}</style>
        </div>
      )}

      {/* Large photo view */}
      {zoomId && MENU_ITEMS.some((m) => m.productId === zoomId) && (
        <PhotoLightbox
          item={MENU_ITEMS.find((m) => m.productId === zoomId)!}
          price={PRODUCTS.find((p: Product) => p.id === zoomId)?.price ?? 0}
          quantity={items.find((cartItem) => cartItem.productId === zoomId)?.quantity ?? 0}
          onClose={() => setZoomId(null)}
          onAdd={handleAddItem}
          onIncrease={onIncreaseQuantity}
          onDecrease={onDecreaseQuantity}
        />
      )}
    </div>
  );
}
