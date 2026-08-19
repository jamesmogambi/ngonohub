"use client";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";
import { useCategoryStore } from "@/lib/stores/categoryStore";

interface Prop {
    className?: string;
    placeholder?: string;
}

const MySearchInput = ({ className, placeholder = "Search categories..." }: Prop) => {
    const path = usePathname();
    const { searchTerm, setSearchTerm } = useCategoryStore();

    return (
        <div
            className={cn(
                "h-[48px] w-[350px] px-4 flex items-center gap-2 pr-0 my-auto bg-purple-darker",
                className,
                path === "/categories" ? "block" : "hidden",
            )}
        >
            <Input
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder={placeholder}
                className="flex-1 outline-none border-none ring-0 focus-visible:ring-0 "
            />
        </div>
    );
};

export default MySearchInput;
