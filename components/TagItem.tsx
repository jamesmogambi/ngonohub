import { cn } from "@/lib/utils";
import Link from "next/link";
import React from "react";
import { SearchTerm } from "@/lib/search-service";

interface Prop {
    className?: string;
    tag: SearchTerm;
}

const TagItem = ({ tag, className }: Prop) => {
    return (
        <Link
            href={`/search?q=${encodeURIComponent(tag.term)}&page=1`}
            className={cn(
                "p-2  text-light text-base capitalize  bg-purple-darker   px-4   hover:bg-primary",
                className,
            )}
        >
            {tag.term}
        </Link>
    );
};

export default TagItem;
