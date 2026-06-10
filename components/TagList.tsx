import React from "react";
import { ScrollArea, ScrollBar } from "./ui/scroll-area";
import Link from "next/link";
import { cn, convertToHyphenated } from "@/lib/utils";
import { getPopularSearchTerms } from "@/server-actions/search.action";

interface Prop {
    className?: string;
}

const TagList = async ({ className }: Prop) => {
    const tags = await getPopularSearchTerms(20);
    return (
        <div className="pr-6  mx-auto w-full">
            <ScrollArea className={cn("  scroll-smooth w-auto ", className)}>
                <div className="flex shadow-lg mx-auto  items-center gap-2.5 w-full">
                    <Link
                        className="inline-flex shadow-lg hover:bg-primary hover:text-white text-light items-center gap-2 bg-purple-darker px-4 p-2"
                        href={`https://stripchat.com/`}
                        target="_blank" // Open in a new tab
                        rel="noopener noreferrer" // Security best practice
                    >
                        <span className="relative flex size-3">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-200 opacity-75"></span>
                            <span className="relative inline-flex size-3 rounded-full bg-green-300"></span>
                        </span>

                        <span className="uppercase text-nowrap text-[13px]">live sex</span>
                    </Link>

                    <Link
                        className="inline-flex text-nowrap font-medium text-primary hover:text-white  hover:bg-primary  items-center gap-2 bg-purple-darker px-4 p-2"
                        href="/categories"
                    >
                        View Categories
                    </Link>

                    {tags?.map((item, d) => (
                        <Link
                            href={`/search?q=${encodeURIComponent(item.term)}`}
                            key={item.id || item.term + `${d}`}
                            className="inline-flex hover:bg-primary text-nowrap font-normal text-light px-4 p-2 foo:bg-primary hover:text-white  items-center gap-2 bg-purple-darker "
                        >
                            {item.term}
                        </Link>
                    ))}
                </div>

                <ScrollBar orientation="horizontal" className="h-2 " />
            </ScrollArea>
        </div>
    );
};

export default TagList;
