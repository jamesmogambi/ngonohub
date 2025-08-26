import { cn } from "@/lib/utils";
import React from "react";
import TagItem from "./TagItem";

interface Props {
  className?: string;
  title?: string;
  tags: SearchTag[];
}
const Tags = ({
  tags,
  className,
  title = "Most Requested Porn Search Tags",
}: Props) => {
  console.log("Tags--------", tags);
  return (
    <div className={cn(className)}>
      <h2 className=" ">{title}</h2>

      {/* // loop over tags */}
      <div className="mt-5 flex flex-wrap justify-center lg:justify-start items-center gap-2">
        {tags.map((tag: any, i: any) => (
          <TagItem tag={tag} key={i} />
        ))}
      </div>
    </div>
  );
};

export default Tags;
