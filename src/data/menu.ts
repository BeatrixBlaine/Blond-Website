// The menu, in one place. Prices live in products.ts (by productId).
export type MenuGroupKey = "sweet" | "savoury" | "cookies";

export interface MenuItem {
  productId: string;
  name: string;
  desc: string;
  group: MenuGroupKey;
}

export const MENU_GROUPS: { key: MenuGroupKey; title: string }[] = [
  { key: "sweet", title: "Sweet" },
  { key: "savoury", title: "Savoury" },
  { key: "cookies", title: "Cookies" },
];

export const MENU_ITEMS: MenuItem[] = [
  { productId: "c-01", group: "sweet", name: "Traditional Butter Croissant", desc: "" },
  { productId: "c-02", group: "sweet", name: "Pain Au Chocolat", desc: "Filled with 52% dark chocolate." },
  {
    productId: "c-03",
    group: "sweet",
    name: "Cinnamon Bun",
    desc: "Croissant pastry baked in a muffin tin, rolled in cinnamon sugar and filled with cream cheese.",
  },
  {
    productId: "c-04",
    group: "sweet",
    name: "Pistachio Almond Croissant",
    desc: "Twice-baked with pistachio and almond frangipane.",
  },
  {
    productId: "c-05",
    group: "sweet",
    name: "Pistachio Almond Chocolatine",
    desc: "Twice-baked dark chocolate, pistachio, and almond frangipane.",
  },
  {
    productId: "c-06",
    group: "sweet",
    name: "Almond Chocolatine",
    desc: "Twice baked with dark chocolate and almond frangipane, finished with toasted almond flakes.",
  },
  {
    productId: "c-07",
    group: "sweet",
    name: "Hazelnut Pain Suisse",
    desc: "Our signature pain Suisse, filled with homemade hazelnut chocolate, custard, and hazelnut paste.",
  },
  {
    productId: "c-08",
    group: "sweet",
    name: "Banana & Cheddar Pain Suisse",
    desc: "Filled with caramelized banana, custard, and cheddar cheese.",
  },
  {
    productId: "c-09",
    group: "sweet",
    name: "Apple & Cream Cheese",
    desc: "Cross-laminated pastry with slow-cooked apple compote and brown sugar.",
  },
  {
    productId: "c-10",
    group: "sweet",
    name: "Mix Berries Flan",
    desc: "Filled with berry compote, custard, and crème fromage.",
  },
  {
    productId: "c-11",
    group: "sweet",
    name: "Peanut Butter Pain Au Chocolat",
    desc: "Twice-baked with housemade salted peanut butter and dark chocolate.",
  },
  { productId: "c-12", group: "sweet", name: "Egg Tart", desc: "Silky baked custard in a flaky croissant pastry." },
  {
    productId: "c-13",
    group: "savoury",
    name: "Beef Special",
    desc: "Filled with beef bacon, béchamel, and parmesan cheese.",
  },
  {
    productId: "c-14",
    group: "savoury",
    name: "Beef Parmesan",
    desc: "Twice-baked with smoked beef and parmesan cheese.",
  },
  {
    productId: "c-16",
    group: "savoury",
    name: "Creamy Spinach",
    desc: "Filled with spinach, leek, and savoury cream.",
  },
  {
    productId: "c-15",
    group: "savoury",
    name: "Mushroom & Cheese Escargot",
    desc: "Slow-roasted mushrooms with garlic, parsley, and cheese.",
  },
  {
    productId: "c-17",
    group: "savoury",
    name: "Cheddar, Parmesan & Rosemary",
    desc: "Croissant pastry shaped into a circle, filled with cheddar and parmesan, finished with rosemary.",
  },
  {
    productId: "c-18",
    group: "savoury",
    name: "Tomato Confit, Basil & Cheese",
    desc: "Filled with slow-roasted tomato confit, fresh basil, and whipped honey mustard cream cheese.",
  },
  {
    productId: "ck-01",
    group: "cookies",
    name: "Original Chocolate Chips with Maldon Salt",
    desc: "Classic chocolate chip cookie finished with Maldon Sea Salt.",
  },
  { productId: "ck-02", group: "cookies", name: "Peanut Butter Cookies", desc: "Rich peanut butter cookie." },
];
