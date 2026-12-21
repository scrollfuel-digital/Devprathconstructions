
const BASE_URL = "https://www.devprathconstructions.com";

export const seoData = {
    "/": {
        title: "Real Estate Developer in Nagpur | Devprath Constructions",
        description: "Looking for 2 BHK flats in Nagpur? Explore Mangalmurti Residency by Devprath Constructions at Parsodi, Wardha Road. Discover your ideal home.",
        canonical: `${BASE_URL}/`,
        robots: "index, follow",
        h1: "Premium 2 BHK Flats in Nagpur – Mangalmurti Residency",
        h2: "Trusted Real Estate Developer in Nagpur",
        imageAlt: [
            "Premium 2 BHK Flats in Nagpur – Mangalmurti Residency",
            "Devprath Constructions Residential Project in Nagpur",
            "Real Estate Developer in Nagpur – Devprath Constructions"
        ]
    },
    "/about-us": {
        title: "About Us | Real Estate Developer in Nagpur – Devprath",
        description: "Learn about Devprath Constructions LLP, a Nagpur-based real estate developer established in 2018, committed to quality residential construction.",
        canonical: `${BASE_URL}/about-us/`,
        robots: "index, follow",
        h1: "About Devprath Constructions LLP – Real Estate Developer in Nagpur",
        h2: "Building Trust Through Quality Construction",
        imageAlt: [
            "Devprath Constructions LLP Nagpur",
            "Quality Residential Construction by Devprath Constructions"
        ]
    },
    "/project/mangalmurti-residency": {
        title: "Affordable 2 BHK Flats in Wardha Road, Nagpur | Mangalmurti Residency",
        description: "Explore premium 2 BHK flats at Mangalmurti Residency, Parsodi, Wardha Road, Nagpur by Devprath Constructions LLP. View project details and enquire today.",
        canonical: `${BASE_URL}/project/mangalmurti-residency/`,
        robots: "index, follow",
        h1: "Affordable 2 BHK Flats in Wardha Road, Nagpur",
        h2: "About Mangalmurti Residency",
        imageAlt: [
            "Mangalmurti Residency 2 BHK Flats in Nagpur",
            "Residential Project at Parsodi Wardha Road Nagpur"
        ]
    },
    "/blog": {
        title: "Real Estate Blogs in Nagpur | Devprath Constructions",
        description: "Read real estate blogs by Devprath Constructions. Explore guides on buying 2 BHK flats, residential properties, home ownership and real estate in Nagpur.",
        canonical: `${BASE_URL}/blog/`,
        robots: "index, follow",
        h1: "Real Estate Blogs and Property Guides in Nagpur",
        h2: "Latest Real Estate Blogs",
        imageAlt: [
            "Real Estate Blogs by Devprath Constructions",
            "Home Buying Guide in Nagpur",
            "Residential Property Tips in Nagpur"
        ]
    }
};

// Normalize pathname: strip trailing slash (except root) before lookup
export const getSEOData = (pathname) => {
    const clean = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
    return seoData[clean] ?? seoData["/"];
};

export default seoData;
