
import puppeteer from "puppeteer";
import { spawn } from "node:child_process";
import fs from "node:fs/promises";
import path from "node:path";

const BASE_URL = "http://127.0.0.1:4173";

// No trailing slashes — must match seoData.js keys exactly
const routes = [
    "/",
    "/about-us",
    "/project/mangalmurti-residency",
    "/blog"
];

const distPath = path.resolve("dist");

const server = spawn(
    "npx",
    ["vite", "preview", "--host", "127.0.0.1", "--port", "4173", "--strictPort"],
    {
        stdio: "inherit",
        shell: process.platform === "win32",
        detached: process.platform !== "win32"
    }
);

let browser;

async function waitForServer(url, timeout = 30000) {
    const start = Date.now();
    while (Date.now() - start < timeout) {
        try {
            const res = await fetch(url);
            if (res.ok) return;
        } catch {
            // not ready yet
        }
        await new Promise((r) => setTimeout(r, 500));
    }
    throw new Error("Vite preview server did not start.");
}

async function prerender() {
    try {
        await waitForServer(BASE_URL);

        browser = await puppeteer.launch({ headless: true });

        for (const route of routes) {
            console.log(`Prerendering: ${route}`);

            const page = await browser.newPage();

            await page.goto(`${BASE_URL}${route}`, {
                waitUntil: "networkidle0",
                timeout: 60000
            });

            // Give React's useEffect time to update SEO tags after render
            await new Promise((r) => setTimeout(r, 1500));

            // Verify the correct SEO was applied before saving
            const canonical = await page.$eval(
                'link[rel="canonical"]',
                (el) => el.getAttribute("href")
            ).catch(() => "");

            const title = await page.title();

            console.log(`  title: ${title}`);
            console.log(`  canonical: ${canonical}`);

            const html = await page.content();
            await page.close();

            // Pretty-print the HTML so view-source is readable
            const formatted = html
                .replace(/></g, ">\n<")
                .replace(/<head>/i, "<head>\n")
                .replace(/<\/head>/i, "\n</head>")
                .replace(/<body/i, "\n<body")
                .replace(/<\/body>/i, "\n</body>");

            const outputDir =
                route === "/"
                    ? distPath
                    : path.join(distPath, route.slice(1));

            await fs.mkdir(outputDir, { recursive: true });

            await fs.writeFile(
                path.join(outputDir, "index.html"),
                formatted,
                "utf-8"
            );

            console.log(`  ✓ Generated: ${path.join(outputDir, "index.html")}`);
        }

        console.log("\nSEO prerendering completed successfully.");
    } catch (error) {
        console.error("Prerendering failed:", error);
        process.exitCode = 1;
    } finally {
        if (browser) await browser.close();

        try {
            if (process.platform === "win32") {
                spawn("taskkill", ["/pid", String(server.pid), "/f", "/t"], { shell: true });
            } else {
                process.kill(-server.pid, "SIGKILL");
            }
        } catch {
            server.kill("SIGKILL");
        }

        await new Promise((r) => setTimeout(r, 500));
        process.exit(process.exitCode ?? 0);
    }
}

prerender();
