import type { MenuGroup } from "./menu";

// Seasonal chalkboard menu — swap this block out each season.
// Prices and copy come from the café's winter seasonal specials menu.
export type SeasonalMenu = {
  season: string;
  headline: string;
  blurb: string;
  groups: MenuGroup[];
};

export const seasonalMenu: SeasonalMenu = {
  season: "Winter",
  headline: "Happy Holidays!",
  blurb:
    "Straight off our chalkboard — limited-time favorites that rotate with the seasons.",
  groups: [
    {
      name: "Holiday Plates",
      items: [
        {
          name: "Sarah's Keto",
          price: "$10.00",
          description: "Eggs, bacon, spinach, tomatoes, mozz, cheddar, and Signature sauce, pressed.",
        },
        {
          name: "Supreme Sunrise Nachos",
          price: "$12.50 / $8.00",
          description:
            "Full size or mini size. Tortilla chips, eggs, bacon, chorizo, cheddar, pico de gallo, sour cream, and chipotle sauce.",
        },
        {
          name: "Asiago Ave",
          price: "$9.00",
          description:
            "Bacon, egg, and cheese on an asiago bagel with jalapeño cream cheese and honey drizzle.",
        },
      ],
    },
    {
      name: "Holiday Sips",
      items: [
        {
          name: "Peppermint White Mocha Matcha",
          price: "$6.75",
          description: "Peppermint and white chocolate matcha with raspberry cold foam.",
        },
        {
          name: "Peanut Butter Cup Latte",
          price: "$7.50",
          description: "Peanut butter and chocolate latte.",
        },
        {
          name: "Peppermint Mocha Latte",
          price: "$7.00",
          description: "Peppermint and chocolate latte.",
        },
        {
          name: "Mocha Crush",
          price: "$7.00",
          description: "Chocolate-covered orange latte.",
        },
        {
          name: "Gingerbread Cookie Latte",
          price: "$6.50",
          description: "Gingerbread cookie latte. Also available as matcha.",
        },
        {
          name: "The Ari",
          price: "$6.50",
          description:
            "Pistachio, caramel, and white chocolate with sea salt white chocolate cold foam.",
        },
        {
          name: "The Lexi",
          price: "$7.50",
          description:
            "Honey, cinnamon, sea salt, and vanilla in oat milk with cinnamon cold foam.",
        },
        {
          name: "The Sean",
          price: "$6.50",
          description:
            "Vanilla, coconut, hazelnut, and sea salt espresso with caramel and white chocolate drizzle, topped with coconut and hazelnut cold foam.",
        },
        { name: "Hot Cocoa", price: "$5.25" },
        { name: "Biscoff Latte", price: "$7.50" },
      ],
    },
  ],
};
