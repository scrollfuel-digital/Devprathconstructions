
import { useLayoutEffect } from "react";
import { updateSEO } from "../seo";

const SEO = ({ pathname }) => {
    // useLayoutEffect fires synchronously after DOM mutations,
    // before the browser paints — Puppeteer sees correct tags.
    useLayoutEffect(() => {
        updateSEO(pathname || window.location.pathname);
    }, [pathname]);

    return null;
};

export default SEO;
