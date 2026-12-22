/**
 * prerender.mjs
 * Injects per-page SEO tags directly into the built index.html.
 * No browser / Puppeteer — works on Vercel and any CI environment.
 */

import fs from "node:fs/promises";
import path from "node:path";

const distPath = path.resolve("dist");
const BASE_URL = "https://www.devprathconstructions.com";

const pages = [
    {
        outDir: ".",
        title: "Real Estate Developer in Nagpur | Devprath Constructions",
        description: "Looking for 2 BHK flats in Nagpur? Explore Mangalmurti Residency by Devprath Constructions at Parsodi, Wardha Road. Discover your ideal home.",
        canonical: `${BASE_URL}/`,
        h1: "Premium 2 BHK Flats in Nagpur – Mangalmurti Residency",
        h2: "Trusted Real Estate Developer in Nagpur",
    },
    {
        outDir: "about-us",
        title: "About Us | Real Estate Developer in Nagpur – Devprath",
        description: "Learn about Devprath Constructions LLP, a Nagpur-based real estate developer established in 2018, committed to quality residential construction.",
        canonical: `${BASE_URL}/about-us/`,
        h1: "About Devprath Constructions LLP – Real Estate Developer in Nagpur",
        h2: "Building Trust Through Quality Construction",
    },
    {
        outDir: "project/mangalmurti-residency",
        title: "Affordable 2 BHK Flats in Wardha Road, Nagpur | Mangalmurti Residency",
        description: "Explore premium 2 BHK flats at Mangalmurti Residency, Parsodi, Wardha Road, Nagpur by Devprath Constructions LLP. View project details and enquire today.",
        canonical: `${BASE_URL}/project/mangalmurti-residency/`,
        h1: "Affordable 2 BHK Flats in Wardha Road, Nagpur",
        h2: "About Mangalmurti Residency",
    },
    {
        outDir: "blog",
        title: "Real Estate Blogs in Nagpur | Devprath Constructions",
        description: "Read real estate blogs by Devprath Constructions. Explore guides on buying 2 BHK flats, residential properties, home ownership and real estate in Nagpur.",
        canonical: `${BASE_URL}/blog/`,
        h1: "Real Estate Blogs and Property Guides in Nagpur",
        h2: "Latest Real Estate Blogs",
    },
];

const template = await fs.readFile(path.join(distPath, "index.html"), "utf-8");

function injectSEO(html, { title, description, canonical, h1, h2 }) {

    const seoHeadings = `
        <div class="sr-only">
            <h1>${h1}</h1>
            <h2>${h2}</h2>
        </div>
    `;

    return html
        .replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`)

        .replace(
            /<meta name="description"[^>]*\/>/,
            `<meta name="description" content="${description}" />`
        )

        .replace(
            /<link rel="canonical"[^>]*\/>/,
            `<link rel="canonical" href="${canonical}" />`
        )

        .replace(
            /<meta property="og:title"[^>]*\/>/,
            `<meta property="og:title" content="${title}" />`
        )

        .replace(
            /<meta property="og:description"[^>]*\/>/,
            `<meta property="og:description" content="${description}" />`
        )

        .replace(
            /<meta property="og:url"[^>]*\/>/,
            `<meta property="og:url" content="${canonical}" />`
        )

        .replace(
            /<meta name="twitter:title"[^>]*\/>/,
            `<meta name="twitter:title" content="${title}" />`
        )

        .replace(
            /<meta name="twitter:description"[^>]*\/>/,
            `<meta name="twitter:description" content="${description}" />`
        )

        // Inject SEO headings inside the body
        .replace(
            /<div id="root">/,
            `<div id="root">${seoHeadings}`
        );
}

for (const page of pages) {
    const outputDir = path.join(distPath, page.outDir);
    await fs.mkdir(outputDir, { recursive: true });

    const html = injectSEO(template, page);
    await fs.writeFile(path.join(outputDir, "index.html"), html, "utf-8");

    console.log(`✓ ${page.outDir === "." ? "/" : "/" + page.outDir + "/"}`);
    console.log(`    title: ${page.title}`);
    console.log(`    canonical: ${page.canonical}`);
}

console.log("\nSEO prerendering completed.");
