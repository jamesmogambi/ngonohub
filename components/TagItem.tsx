import { cn } from "@/lib/utils";
import Link from "next/link";
import React from "react";

interface Prop {
  className?: string;
  tag: SearchTag;
}

const TagItem = ({ tag, className }: Prop) => {
  return (
    <Link
      href={`/search?q=${tag.tag}&page=1`}
      className={cn(
        "p-2  text-light text-base capitalize  bg-purple-darker   px-4   hover:bg-primary",
        className
      )}
    >
      {tag.tag}
    </Link>
  );
};

export default TagItem;
