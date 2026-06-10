// import { getTopSearchTags } from "@/actions/search";
import TagList from "@/components/TagList";
import Tags from "@/components/Tags";
import { Metadata } from "next";
import Link from "next/link";
import React from "react";

export const metadata: Metadata = {
    title: "Information",
};
const layout = async ({ children }: { children: React.ReactNode }) => {
    //   const tags: any = await getTopSearchTags();

    return (
        <div className="pb-6 ">
            {children}
            {/* <Tags className="mt-10" tags={tags} /> */}
        </div>
    );
};

export default layout;
