
import { getSEOData } from "./data/seoData";

const BASE_URL = "https://www.devprathconstructions.com";

function setMetaTag(attribute, key, content) {
    if (!content) return;

    let element = document.head.querySelector(
        `meta[${attribute}="${key}"]`
    );

    if (!element) {
        element = document.createElement("meta");
        element.setAttribute(attribute, key);
        document.head.appendChild(element);
    }

    element.setAttribute("content", content);
}

export function updateSEO(pathname = window.location.pathname) {
    const page = getSEOData(pathname);

    if (!page) return;

    // Page title
    document.title = page.title;

    // Basic SEO
    setMetaTag("name", "description", page.description);
    setMetaTag("name", "robots", page.robots);
    setMetaTag("name", "keywords", page.keywords);

    // Canonical URL
    let canonical = document.querySelector(
        'link[rel="canonical"]'
    );

    if (!canonical) {
        canonical = document.createElement("link");
        canonical.setAttribute("rel", "canonical");
        document.head.appendChild(canonical);
    }

    canonical.setAttribute("href", page.canonical);

    // Open Graph
    setMetaTag("property", "og:title", page.title);
    setMetaTag("property", "og:description", page.description);
    setMetaTag("property", "og:type", "website");
    setMetaTag("property", "og:url", page.canonical);
    setMetaTag("property", "og:site_name", "Devprath Constructions");

    // Twitter
    setMetaTag("name", "twitter:card", "summary_large_image");
    setMetaTag("name", "twitter:title", page.title);
    setMetaTag("name", "twitter:description", page.description);

    return page;
}
