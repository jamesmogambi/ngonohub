// components/ScrollToTop.jsx
"use client";

import { useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";

export default function ScrollToTop() {
    const pathname = usePathname();
    const searchParams = useSearchParams();

    useEffect(() => {
        const mainElement = document.getElementById("page-top");
        if (mainElement) {
            mainElement.scrollTo(0, 0);
        } else {
            window.scrollTo(0, 0);
        }
    }, [pathname, searchParams]);

    return null;
}
