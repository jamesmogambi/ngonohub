"use client";
import { cn } from "@/lib/utils";
import { Search } from "lucide-react";
import React, { useState } from "react";
import { Input } from "./ui/input";
import { useRouter } from "next/navigation";

interface Prop {
    className?: String;
}
const SearchInput = ({ className }: Prop) => {
    const [query, setQuery] = useState("");

    const router = useRouter();

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (!query) return;
        router.push(`/search?q=${encodeURIComponent(query)}&page=1`);
    };

    return (
        <form
            className={cn(
                "h-12 w-87.5 px-4 flex items-center gap-2 pr-0 my-auto bg-purple-darker",
                className,
            )}
            onSubmit={handleSearch}
        >
            <button className="cursor-pointer" type="submit">
                <Search className="h-5 w-5 text-primary" />
            </button>
            <Input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search ..."
                className="flex-1 outline-none border-none ring-0 focus-visible:ring-0 "
            />
        </form>
    );
};

export default SearchInput;
