import { services } from "../data/services";

/** Indexable routes, used by sitemap.xml and llms.txt */
export const routes = [
  { path: "/", title: "Home" },
  { path: "/services", title: "Courier logistics and facility support services" },
  ...services.map((s) => ({ path: `/services/${s.slug}`, title: s.name })),
  { path: "/government-buyers", title: "Government buyers: identifiers, codes, capability statement" },
  { path: "/about", title: "About" },
  { path: "/request-a-quote", title: "Request a quote" },
  { path: "/privacy", title: "Privacy" },
  { path: "/accessibility", title: "Accessibility" },
];
