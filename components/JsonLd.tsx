import React from "react";

function serializeJsonLd(data: unknown): string {
    return JSON.stringify(data)
        .replace(/</g, "\\u003c")
        .replace(/>/g, "\\u003e")
        .replace(/&/g, "\\u0026")
        .replace(/\u2028/g, "\\u2028")
        .replace(/\u2029/g, "\\u2029");
}

export interface JsonLdProps {
    data: Record<string, unknown> | unknown[];
    [key: string]: unknown;
}

/**
 * Renders a schema.org JSON-LD block. Safely escapes characters that could
 * break out of a <script> tag (XSS-safe). Use for Organization, WebSite,
 * BreadcrumbList, ItemList, FAQPage, Article, etc.
 */
export default function JsonLd({ data }: JsonLdProps) {
    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
        />
    );
}