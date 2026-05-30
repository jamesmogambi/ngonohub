import {cn} from "@/lib/utils";
import React from "react";
import TagItem from "./TagItem";
import {SearchTerm} from "@/lib/search-service";

interface Props {
    className?: string;
    title?: string;
    tags: SearchTerm[];
}

const Tags = ({
                  tags,
                  className,
                  title = "Most Requested Porn Search Tags",
              }: Props) => {
    return (
        <div className={cn(className)}>
            <h2 className=" ">{title}</h2>

            {/* // loop over tags */}
            <div className="mt-5 flex flex-wrap justify-center lg:justify-start items-center gap-2">
                {tags?.map((tag, i) => (
                    <TagItem tag={tag} key={tag.id || i}/>
                ))}
            </div>
        </div>
    );
};

export default Tags;
