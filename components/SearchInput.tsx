import { cn } from "@/lib/utils";
import { Search } from "lucide-react";
import React from "react";
import { Input } from "./ui/input";

interface Prop {
  className?: String;
}
const SearchInput = ({ className }: Prop) => {
  return (
    <div
      className={cn(
        "h-[48px] w-[350px] px-4 flex items-center gap-2 pr-0 my-auto bg-purple-darker",
        className
      )}
    >
      <Search className="h-5 w-5 text-primary" />
      <Input
        placeholder=""
        className="flex-1 outline-none border-none ring-0 focus-visible:ring-0 "
      />
    </div>
  );
};

export default SearchInput;
