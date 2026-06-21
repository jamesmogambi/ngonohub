"use client";
import { cn } from "@/lib/utils";
import React, { useState } from "react";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { SlidersVertical } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";

interface Prop {
    className?: string;
    sortBy?: string;
}
const HeaderSection = ({ sortBy, className }: Prop) => {
    const router = useRouter();
    const searchParams = useSearchParams();

    const [isOpen, setOpen] = useState(false);

    // Function to update URL parameters
    const updateQueryParams = (key: string, value: string) => {
        const params = new URLSearchParams(searchParams);
        if (value) {
            params.set(key, value);
        } else {
            params.delete(key);
        }
        // Reset the page to 1
        params.set("page", "1");
        router.replace(`?${params.toString()}`, { scroll: false });

        // Close the dropdown programmatically
        setOpen(false);
    };

    // function to update  URL Parameters  for sort by duration
    const updateDurationQueryParams = (key: string, value: string) => {
        const params = new URLSearchParams(searchParams);
        if (value && value !== "not-selected") {
            params.set(key, value);
        } else {
            params.delete(key);
        }
        // Reset the page to 1
        params.set("page", "1");
        params.delete("sortBy");
        router.replace(`?${params.toString()}`, { scroll: false });

        // Close the dropdown programmatically
        setOpen(false);
    };
    const term: any = searchParams.get("sortBy");
    const duration: any = searchParams.get("duration");

    // Map sortBy values to human-readable titles
    const sortByTitles: Record<string, string> = {
        createdAt: "Newest Porn Videos",
        duration: "Longest Videos",
        comments: "Most Commented ",
        likes: "Most Popular Porn Videos",
        rating: "Top Rated Videos",
        "latest-updates": "Latest",
        "top-rated": "Top Rated",
        popularity: "Most Popular Porn Videos",
        longest: "Longest",
    };

    const durationByTitles: Record<string, string> = {
        "publication-date": "Newest Videos",
        duration: "Longest Videos",
        comments: "Most Commented ",
        popularity: "Most Popular",
        rating: "Top Rated Videos",
        "latest-updates": "Latest",
        "top-rated": "Top Rated",
        "most-popular": "Most Popular",
        longest: "Longest",
    };
    const title = sortByTitles[term || ""] || "All ";
    const durationTitle: any = durationByTitles[duration || ""] || "-Select-";

    return (
        <div className={cn("flex justify-between items-center ", className)}>
            <h1 className={"font-normal"}>{title}</h1>

            <DropdownMenu open={isOpen} onOpenChange={setOpen}>
                <DropdownMenuTrigger asChild>
                    <Button
                        className="bg-primary cursor-pointer hover:shadow-lg p-2 rounded-none hover:bg-primary "
                        variant="ghost"
                    >
                        <SlidersVertical className="text-white h-6 w-6" />
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                    collisionPadding={40}
                    className="w-72 space-y-5   p-5 outline-none border-none rounded-none bg-purple-darker"
                >
                    <div className="space-y-4">
                        <label className="text-light">Sort</label>
                        {/* Sort filter */}
                        <Select
                            onValueChange={(val) => updateQueryParams("sortBy", val)}
                            defaultValue={term || ""}
                            value={term || "-Select-"}
                        >
                            <SelectTrigger className="w-full text-light mt-2 bg-purple-dark outline-none rounded-none border-none">
                                <SelectValue
                                    placeholder={title || "-Select-"}
                                    // placeholder="-Select-"
                                    className="text-white placeholder-light"
                                />
                            </SelectTrigger>
                            <SelectContent className="bg-purple-darker outline-none border-0 text-white rounded-none">
                                <SelectItem
                                    value="latest-updates"
                                    className="text-white focus:bg-purple-darker focus:text-light hover:text-light"
                                >
                                    By publication date
                                </SelectItem>
                                <SelectItem
                                    value="longest"
                                    className="text-white focus:bg-purple-darker focus:text-light hover:text-light"
                                >
                                    By duration
                                </SelectItem>
                                <SelectItem
                                    value="comments"
                                    className="text-white focus:bg-purple-darker focus:text-light hover:text-light"
                                >
                                    By the number of comments
                                </SelectItem>
                                <SelectItem
                                    value="most-popular"
                                    className="text-white focus:bg-purple-darker focus:text-light hover:text-light"
                                >
                                    By popularity
                                </SelectItem>
                                <SelectItem
                                    value="top-rated"
                                    className="text-white focus:bg-purple-darker focus:text-light hover:text-light"
                                >
                                    By rating
                                </SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    {/* Duration filter */}
                    <div className="space-y-4">
                        <label className="text-light">By Duration</label>
                        <Select
                            value={duration || "-Select-"}
                            // defaultValue={duration || ""}
                            onValueChange={(val) => updateDurationQueryParams("duration", val)}
                        >
                            <SelectTrigger className="w-full text-light mt-2 bg-purple-dark outline-none rounded-none border-none">
                                <SelectValue
                                    // placeholder="-Select-"
                                    placeholder={"-Select-"}
                                    className="text-white placeholder-light"
                                />
                            </SelectTrigger>
                            <SelectContent className="bg-purple-darker outline-none border-0 text-white rounded-none">
                                <SelectItem
                                    value="less-10"
                                    className="text-white focus:bg-purple-darker focus:text-light hover:text-light"
                                >
                                    Less than 10 minutes
                                </SelectItem>
                                <SelectItem
                                    value="10-40"
                                    className="text-white focus:bg-purple-darker focus:text-light hover:text-light"
                                >
                                    10 - 40 minutes
                                </SelectItem>
                                <SelectItem
                                    value="more-40"
                                    className="text-white focus:bg-purple-darker focus:text-light hover:text-light"
                                >
                                    More than 40 minutes
                                </SelectItem>
                                <SelectItem
                                    value="not-selected"
                                    className="text-white focus:bg-purple-darker focus:text-light hover:text-light"
                                >
                                    Not selected
                                </SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </DropdownMenuContent>
            </DropdownMenu>
        </div>
    );
};

export default HeaderSection;
