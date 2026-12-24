import fs from "node:fs/promises";
import path from "node:path";
import seoData from "../src/data/seoData.js";

const distPath = path.resolve("dist");

const template = await fs.readFile(
    path.join(distPath, "index.html"),
    "utf-8"
);

// Escape special characters before inserting HTML attributes
function escapeHTML(value = "") {
    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/"/g, "&quot;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
}

// Add or update a tag inside the head
function upsertTag(html, regex, replacement) {
    if (regex.test(html)) {
        return html.replace(regex, replacement);
    }

    return html.replace("</head>", `${replacement}\n</head>`);
}

function injectHeadings(html, data) {
    if (!data.h1 && !data.h2) return html;
    const h1Tag = data.h1 ? `<h1 class="sr-only">${escapeHTML(data.h1)}</h1>` : "";
    const h2Tag = data.h2 ? `<h2 class="sr-only">${escapeHTML(data.h2)}</h2>` : "";
    return html.replace(
        /<div id="root"><\/div>/,
        `<div id="root"><div class="sr-only">${h1Tag}${h2Tag}</div></div>`
    );
}

function injectSEO(html, data) {
    let result = html;

    const title = escapeHTML(data.title);
    const description = escapeHTML(data.description);
    const canonical = escapeHTML(data.canonical);

    result = result.replace(
        /<title[^>]*>[\s\S]*?<\/title>/i,
        `<title>${title}</title>`
    );

    result = upsertTag(
        result,
        /<meta\s+name=["']description["'][^>]*>/i,
        `<meta name="description" content="${description}" />`
    );

    result = upsertTag(
        result,
        /<link\s+rel=["']canonical["'][^>]*>/i,
        `<link rel="canonical" href="${canonical}" />`
    );

    result = upsertTag(
        result,
        /<meta\s+name=["']robots["'][^>]*>/i,
        `<meta name="robots" content="${escapeHTML(data.robots || "index, follow")}" />`
    );

    result = upsertTag(
        result,
        /<meta\s+property=["']og:title["'][^>]*>/i,
        `<meta property="og:title" content="${title}" />`
    );

    result = upsertTag(
        result,
        /<meta\s+property=["']og:description["'][^>]*>/i,
        `<meta property="og:description" content="${description}" />`
    );

    result = upsertTag(
        result,
        /<meta\s+property=["']og:url["'][^>]*>/i,
        `<meta property="og:url" content="${canonical}" />`
    );

    result = upsertTag(
        result,
        /<meta\s+name=["']twitter:title["'][^>]*>/i,
        `<meta name="twitter:title" content="${title}" />`
    );

    result = upsertTag(
        result,
        /<meta\s+name=["']twitter:description["'][^>]*>/i,
        `<meta name="twitter:description" content="${description}" />`
    );

    return result;
}

// Generate HTML for every configured route
for (const [route, data] of Object.entries(seoData)) {
    const outDir =
        route === "/" ? "." : route.replace(/^\/+/, "");

    const outputDir = path.join(distPath, outDir);

    await fs.mkdir(outputDir, { recursive: true });

    let html = injectSEO(template, data);
    html = injectHeadings(html, data);

    await fs.writeFile(
        path.join(outputDir, "index.html"),
        html,
        "utf-8"
    );

    console.log(`✓ Generated: ${route}`);
    console.log(`  Title: ${data.title}`);
    console.log(`  Canonical: ${data.canonical}`);
}

console.log("\nSEO prerendering completed successfully.");
