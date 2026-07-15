// Single source of truth for every real photograph/logo used across the site.
// All files here are genuine Le Molière photographs — nothing AI-generated.
// Swapping an asset later is a one-line change in this file.

export type MediaAsset = {
  src: string;
  alt: string;
};

export const logos = {
  medallionMacarons: {
    src: "/images/logos/logo-medallion-macarons-dark.jpg",
    alt: "Le Molière logo with the Molière portrait medallion, on a dark background",
  },
  eiffelTricolor: {
    src: "/images/logos/logo-eiffel-tricolor-dark.jpg",
    alt: "Le Molière French Café & Bakery wordmark with tricolor stripe, Palm Beach Gardens",
  },
  menuBoard: {
    src: "/images/logos/logo-menu-board-dark.jpg",
    alt: "Le Molière French Café & Bakery menu board",
  },
} satisfies Record<string, MediaAsset>;

export const hero: MediaAsset[] = [
  {
    src: "/images/hero/food-truck-sunset.jpg",
    alt: "The Le Molière vintage French food truck at sunset under oak trees",
  },
];

export const interior: MediaAsset[] = [
  {
    src: "/images/interior/counter-wide.jpg",
    alt: "The Le Molière pastry counter with display cases and hanging lantern lights",
  },
  {
    src: "/images/interior/counter-trompe-loeil-display.jpg",
    alt: "A trompe-l'œil creation displayed on the bakery counter",
  },
];

export const patisserie: MediaAsset[] = [
  {
    src: "/images/patisserie/mixed-berry-tart.jpg",
    alt: "Round mixed berry tart with strawberries, blueberries, raspberries and blackberries",
  },
  {
    src: "/images/patisserie/mille-feuille-berries.jpg",
    alt: "Mille-feuille pastry topped with strawberries and blueberries",
  },
  {
    src: "/images/patisserie/berry-mousse-cake.jpg",
    alt: "Mixed berry mousse cake with a meringue base",
  },
  {
    src: "/images/patisserie/berry-cream-cake-window.jpg",
    alt: "Mixed berry cream cake near the storefront window",
  },
  {
    src: "/images/patisserie/galette-des-rois.jpg",
    alt: "Traditional French galette des rois topped with a paper crown",
  },
  {
    src: "/images/patisserie/coconut-choux-tray.jpg",
    alt: "Tray of golden coconut-crusted choux pastries",
  },
  {
    src: "/images/patisserie/display-case-chalk-signs.jpg",
    alt: "Pastry display case with hand-written chalk signs for lemon tart, fruit tart and chocolate royale",
  },
  {
    src: "/images/patisserie/lemon-herb-dessert-bite.jpg",
    alt: "A bite of a lemon and herb dessert, showing the mousse and compote inside",
  },
  {
    src: "/images/patisserie/smoked-salmon-millefeuille.jpg",
    alt: "Smoked salmon mille-feuille pastries wrapped in Le Molière paper",
  },
];

export const trompeLoeil: MediaAsset[] = [
  {
    src: "/images/trompe-loeil/golf-ball-cake-green.jpg",
    alt: "A trompe-l'œil cake shaped like a golf ball, staged on a putting green",
  },
  {
    src: "/images/trompe-loeil/lemon-pastry-hand.jpg",
    alt: "A trompe-l'œil pastry shaped exactly like a lemon",
  },
  {
    src: "/images/trompe-loeil/fruit-shaped-tray.jpg",
    alt: "A tray of trompe-l'œil pastries shaped like apples, cherries, pears and walnuts",
  },
  {
    src: "/images/trompe-loeil/coffee-cup-pastry-hand.jpg",
    alt: "A trompe-l'œil pastry shaped like a to-go coffee cup",
  },
  {
    src: "/images/trompe-loeil/coconut-sliced-open.jpg",
    alt: "A coconut-shaped trompe-l'œil pastry sliced open to reveal the filling",
  },
  {
    src: "/images/trompe-loeil/mango-shaping-process.jpg",
    alt: "A pastry chef shaping a mango trompe-l'œil creation",
  },
  {
    src: "/images/trompe-loeil/mango-flyer.jpg",
    alt: "A trompe-l'œil dessert styled to look exactly like a mango",
  },
  {
    src: "/images/trompe-loeil/passion-fruit-flyer.jpg",
    alt: "A trompe-l'œil dessert styled to look like a passion fruit",
  },
  {
    src: "/images/trompe-loeil/apple-flyer.jpg",
    alt: "A trompe-l'œil dessert styled to look like a green apple",
  },
  {
    src: "/images/trompe-loeil/peanut-flyer.jpg",
    alt: "A trompe-l'œil dessert styled to look like a peanut shell",
  },
  {
    src: "/images/trompe-loeil/vanilla-bean-flyer.jpg",
    alt: "A trompe-l'œil creation sculpted to look like a vanilla bean pod",
  },
  {
    src: "/images/trompe-loeil/coffee-cup-flyer.jpg",
    alt: "A trompe-l'œil mochaccino pastry shaped like a coffee cup",
  },
];

export const savory: MediaAsset[] = [
  {
    src: "/images/savory/croissant-sandwich-tart-berries.jpg",
    alt: "A ham and cheese croissant sandwich plated with a raspberry tart and fresh berries",
  },
  {
    src: "/images/savory/baguette-sandwich-chips.jpg",
    alt: "A sliced baguette sandwich plated with chips",
  },
  {
    src: "/images/savory/ham-cheese-baguette.jpg",
    alt: "A ham and cheese baguette sandwich with lettuce and tomato",
  },
  {
    src: "/images/savory/croissant-sandwich-window.jpg",
    alt: "A croissant ham and cheese sandwich plated with strawberries and blackberries",
  },
  {
    src: "/images/savory/croque-monsieur-tray.jpg",
    alt: "A tray of freshly baked croque monsieur sandwiches",
  },
  {
    src: "/images/savory/croissant-breakfast-sandwich.jpg",
    alt: "A croissant breakfast sandwich with egg, ham and cheese",
  },
  {
    src: "/images/savory/catering-sandwich-trays.jpg",
    alt: "Catering trays of sliced baguette sandwiches for an event",
  },
];

export const events: MediaAsset[] = [
  {
    src: "/images/events/holiday-log-cake.jpg",
    alt: "A glazed chocolate and berry holiday log cake",
  },
  {
    src: "/images/events/july4-red-velvet-flyer.jpg",
    alt: "Layered red velvet cake slices for a Fourth of July celebration",
  },
];

// No real product/bottle photography for Le Petit Marché has been supplied yet.
// Keep this empty until real photos are provided — never substitute AI imagery.
export const marche: MediaAsset[] = [];
