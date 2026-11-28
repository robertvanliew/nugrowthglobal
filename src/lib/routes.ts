import { items } from "../data/items";

/** Indexable routes, used by sitemap.xml and llms.txt */
export const routes = [
  { path: "/", title: "Home" },
  { path: "/supplies", title: "Maintenance and facility supplies" },
  { path: "/supplies/hardware-fasteners", title: "Hardware and fasteners" },
  { path: "/supplies/safety-ppe", title: "Safety gear and PPE" },
  { path: "/supplies/workwear-uniforms", title: "Workwear and uniforms" },
  { path: "/supplies/janitorial-paper", title: "Janitorial and paper supplies" },
  ...items.map((i) => ({ path: `/supplies/${i.category}/${i.slug}`, title: i.name })),
  { path: "/government-buyers", title: "Government buyers: identifiers, codes, contact" },
  { path: "/about", title: "About" },
  { path: "/request-a-quote", title: "Request a quote" },
  { path: "/privacy", title: "Privacy" },
  { path: "/accessibility", title: "Accessibility" },
];
