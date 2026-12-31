// Structured data for each page, built from the same data as the page itself.
import { config, contact } from "../js/config.js";
import { services, serviceHref } from "../data/services.js";
import { pages as all } from "./site/pages.mjs";

/* Indexable pages: used by the sitemap, the search checks and IndexNow. */
export const pages = all.filter((p) => !p.noindex);
const O = config.siteUrl, ref = (id) => ({ "@id": id }), orgId = `${O}/#organization`, siteId = `${O}/#website`;
export function graphFor(p) {
  const url = O + p.path, image = `${O}/assets/og/${p.og}.jpg`;
  const org = {
    "@type": "Organization", "@id": orgId, name: "ARC Labs", url: `${O}/`,
    logo: { "@type": "ImageObject", "@id": `${O}/#logo`, url: `${O}/assets/icons/icon-512.png`, contentUrl: `${O}/assets/icons/icon-512.png`, encodingFormat: "image/png", width: 512, height: 512, caption: "ARC Labs" },
    email: contact.email, telephone: contact.phoneE164,
    address: { "@type": "PostalAddress", addressLocality: "Bengaluru", addressRegion: "Karnataka", addressCountry: "IN" },
    ...(p.path === "/" ? { description: p.description, slogan: "Design. Build. Grow.", image, knowsAbout: services.map((s) => s.name) } : {}),
  };
  const site = { "@type": "WebSite", "@id": siteId, url: `${O}/`, name: "ARC Labs", publisher: ref(orgId), inLanguage: "en-IN" };
  const node = {
    "@type": p.collection || p.path === "/work/" ? "CollectionPage" : p.path === "/about/" ? "AboutPage" : p.path === "/contact/" ? "ContactPage" : "WebPage",
    "@id": `${url}#webpage`, url, name: p.title, description: p.description, isPartOf: ref(siteId), publisher: ref(orgId), inLanguage: "en-IN",
    primaryImageOfPage: { "@type": "ImageObject", url: image, width: 1200, height: 630 },
  };
  const nodes = [org, site, node];
  if (p.path === "/") node.mainEntity = ref(orgId);
  else if (!p.noindex) {
    const trail = [["Home", "/"], ...(p.parent ? [[p.parent === "/work/" ? "Work" : "Services", p.parent]] : []), [p.name, p.path]];
    node.breadcrumb = ref(`${url}#breadcrumb`);
    nodes.push({ "@type": "BreadcrumbList", "@id": `${url}#breadcrumb`, itemListElement: trail.map(([name, h], i) => ({ "@type": "ListItem", position: i + 1, name, item: O + h })) });
  }
  if (p.project) {
    node.mainEntity = ref(`${url}#work`);
    nodes.push({ "@type": "CreativeWork", "@id": `${url}#work`, name: p.project.full || p.project.name, description: p.description, url, creator: ref(orgId), genre: p.project.scope, image, ...(p.project.links.length ? { sameAs: p.project.links[0].url } : {}) });
  }
  const svc = (s) => ({ "@type": "Service", "@id": `${O}${serviceHref(s)}#service`, name: s.name, description: s.line, serviceType: s.name, url: O + serviceHref(s), provider: ref(orgId), areaServed: { "@type": "City", name: "Bengaluru" } });
  if (p.path === "/services/") nodes.push(...services.map(svc));
  const own = p.service || (p.serviceNode && services.find((s) => s.slug === p.serviceNode));
  if (own) { nodes.push(svc(own)); node.mainEntity = ref(`${url}#service`); }
  return { "@context": "https://schema.org", "@graph": nodes };
}
