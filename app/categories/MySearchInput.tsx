"use client";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";
import React from "react";

interface Prop {
    className?: string;
    placeholder?: string;
    handleChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}
const MySearchInput = ({ className, placeholder = "Search...", handleChange }: Prop) => {
    const path = usePathname();

    return (
        <div
            className={cn(
                "h-[48px] w-[350px] px-4 flex items-center gap-2 pr-0 my-auto bg-purple-darker",
                className,
                path === "/categories" ? "block" : "hidden",
            )}
        >
            <Input
                placeholder={placeholder}
                className="flex-1 outline-none border-none ring-0 focus-visible:ring-0 "
                onChange={handleChange}
            />
        </div>
    );
};

export default MySearchInput;
