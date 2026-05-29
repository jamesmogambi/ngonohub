"use client";
import {
    capitalizeFirstLetter,
    cn,
    convertToHyphenated,
    formatSlugToTitle,
} from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import React, {useState} from "react";

// import ImageSkeleton from "./ImageSkeleton";

interface Prop {
    category: {
        thumbnail: string;
        name: string;
    },
    className?: string,
    key?: string
}

const CategoryItem = ({category, className, key}: Prop) => {
    const {name, thumbnail} = category;
    console.log("category thumbnail", thumbnail);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    function formatWord(text: string) {
        const wrd = text.replace(/\bvideos\b/gi, "").trim(); // Removes "videos" (case-insensitive) and trims extra spaces
        return formatSlugToTitle(wrd);
    }

    return (
        <Link
            href={`categories/${convertToHyphenated(
                name
            )}`}
            className={cn("w-full", className)}
        >
            <div className="relative w-full h-42.5  lg:h-37.5 ">
                {thumbnail ? (
                    <Image
                        src={`${thumbnail}`}
                        // src={`/images/test-thumbnail.jpg`}
                        alt="Category Thumbnail"
                        fill
                        // style={{ objectFit: "cover" }}
                        className=" object-cover backdrop-contrast-125 bg-purple-darker saturate-125"
                        priority
                    />
                ) : (
                    <div className="flex-1 bg-purple-darker flex  h-full w-full"></div>
                )}
            </div>

            <div className="text-[16px] text-white mt-2">{formatWord(name)}</div>
        </Link>
    );
};

export default CategoryItem;
