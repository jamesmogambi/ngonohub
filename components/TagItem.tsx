import { cn } from "@/lib/utils";
import Link from "next/link";
import React from "react";

interface Prop {
  className?: string;
  tag: Tag;
}

const TagItem = ({ tag, className }: Prop) => {
  return (
    <Link
      href={`/search?page=1&searchchTerm=&${tag.name}`}
      className={cn(
        "p-2  text-light  hover:bg-primary   px-4   hover:bg-primary",
        className
      )}
    >
      {tag.name}
    </Link>
  );
};

export default TagItem;
